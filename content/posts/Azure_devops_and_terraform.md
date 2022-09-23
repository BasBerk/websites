---
title: "Azure_devops_and_terraform"
date: 2022-01-28T15:42:51+01:00
draft: false
---

Azure devops Terraform 


Terraform DevOps getting started.    This Guide will demonstrate a basic setup for executing Terraform code from Azure DevOps. 

In this document we use the Terraform extension created and maintained by Charles Zipp ([https://marketplace.visualstudio.com/items?itemName=charleszipp.azure-pipelines-tasks-terraform](https://marketplace.visualstudio.com/items?itemName=charleszipp.azure-pipelines-tasks-terraform)). 

The basic comments. 

-   Build pipeline for tracking the changes   
-   Release pipeline for applying the Terraform code.     
-   Backend configuration. (AzureRM) 
-   Service Connections (authenticate with Azure)
-   Development Tips (validate, plan or even apply on your local system) 

# Service connections

Service connections are used to authenticate against third party platforms. In this document, I only describe the connections to Azure.
In the context of this document, we can have one or two connections.
The first connection is used to make a connection to the Azure subscription holding the State file. This Service principle in this Service connection needs to have sufficient rights on the storage account holding the State file.

The second connection is used to deploy the resources defined in the Terraform files. Of course, the Service Principle configured in this Service connection should have sufficient rights for the deployment.


# Build pipeline 

In the build pipeline we will do the following actions. 

-   Install Terraform     
-   Make a connection to Terraform cloud.     
-   Terraform init to initialize the backend     
-   Terraform validate     
-   Terraform plan.     
-   Create an artifact to store the current code. 

    

### Install Terraform 

Before we can use Terraform on the agent node we need to install is. Can simply be done using the following task:
```
- task: TerraformInstaller@0

inputs:

terraformVersion: "1.0.9"
```

![[Pasted image 20220124111500.png]]

You can specify the version you want to use or choose to always use the latest versions.
Please make sure that you use the same versions between the build and release pipelines.

### Make a connection with Terraform cloud.
If your state files are still managed within Terraform cloud or not, at this moment we still need to validate against Terraform for loading the Terraform modules from the private registry.
How to validate with Terraform cloud can be found here: [link](https://www.terraform.io/cli/config/config-file)
Because the DevOps agent that I use runs on Linux, we need to create a terraformrc file, including a private token. Which can be created [here ](https://app.terraform.io/app/settings/tokens)
Because this token provides you with access to your account in Terraform cloud without MFA you should handle with care.
To use the token in the pipelines, you need to create a pipeline [variable](https://docs.microsoft.com/en-us/azure/devops/pipelines/process/variables?view=azure-devops&tabs=yaml%2Cbatch) or a [variable group](https://docs.microsoft.com/en-us/azure/devops/pipelines/library/variable-groups?view=azure-devops&tabs=yaml), and choose to make it secret. 
In my case I created a variable group and the name for this particular variable is tfToken.
Use this little snippet of code to authenticate with Terraform cloud.
```
    - task: CmdLine@2
      displayName: Set auth token tfe
      inputs:
        script: |
          echo 'credentials "app.terraform.io" {' >> ~/.terraformrc
          echo "token = \"$(tfToken)\"" >> ~/.terraformrc
          echo '}' >> ~/.terraformrc
          cat ~/.terraformrc
```

### Terraform init
[Terraform init ](https://www.terraform.io/cli/commands/init) make a connection to the Azure Storage account or whatever place where you store the state file. It also downloaded the providers and modules that are defined in your code. 


```
    - task: TerraformCLI@0
      displayName: Terraform init
      inputs:
        command: 'init'
        workingDirectory: './terraform'
        commandOptions: '-upgrade'
        backendType: 'azurerm'
        backendServiceArm: 'az-$(azEnvironment)'
        backendAzureRmResourceGroupName: 'rg-iss-$(azEnvironment)-tf-statefiles'
        backendAzureRmStorageAccountName: 'saiss$(azEnvironment)tfstates'
        backendAzureRmContainerName: 'aks-ftp'
        backendAzureRmKey: 'aks-ftp-$(azEnvironment).tfstate'
        allowTelemetryCollection: false
```

An explanation of the input fields:

Command =  The Terraform command that will be executed, in this case init.
**workingDirectory** =  the folder in your project where the Terraform files are stored.
**commandOptions** = Most Terraform commands allow extra option. In this case we added `-upgrade`. Upgrade all previously-selected plugins to the newest version that complies with the configuration's version constraints. This will cause Terraform to ignore any selections recorded in the dependency lock file, and to take the newest available version matching the configured version constraints
**backendType** =  Specifies the back-end type which stores the state file. In our case 'azurerm'
**backendServiceArm** =  the Service connection we what to use. This Service connection needs to have access to the state file. (tip: it allowed to use a variable, as I did in the example. This allowed me to have identical pipeline yamls for different environments.
)
**backendAzureRmResourceGroupName** The resourece group of the Storage account 
**backendAzureRmStorageAccountName** The name of the storage account
**backendAzureRmContainerName** (optional) The name of the blob container which holds the State file.
**backendAzureRmKey** The name of the statefile
**allowTelemetryCollection** = Bool for sending telemetry to the creator of the Terraform extension.
Of course
### Terraform validate. 

(optional) You can validate the Terraform configuration before running planning it. Not really needed, but possible. 
```
    - task: TerraformCLI@0
      displayName: Terraform validate
      inputs:
       command: 'validate'
       workingDirectory: './terraform'
       allowTelemetryCollection: false
```

<!-- Damn I don't like writing this stuff. But ocisly. -->
### Terraform plan
This step is quite important. This allows you to get feedback on what your Terraform script will actually do.
```

    - task: TerraformCLI@0
      displayName: Terraform plan
      inputs:
        command: 'plan'
        workingDirectory: './terraform'
        environmentServiceName: 'az-$(azEnvironment)'
        commandOptions: '-var-file="./$(azEnvironment).tfvars'
        publishPlanResults: 'planResult'
        allowTelemetryCollection: false

```
As you can see, the most if the arguments speak for them self.
But... int he commandOption I specified a \*.tfvars file. This file hold the values for some Terraform variables in this project. I used a pipeline variable to make sure I select the right tfvar file during planning.
Relatively new is the `publishPlanResults` parameter. The name to give the published plan. If provided, the plan will be published and made available on the Terraform Plan view/tab.
This has the benefits you because you don't have to open the pipeline run and scroll all the way though the generated feedback.

### Create an artifact to store the code.
There are multi-ways to deploy your code using DevOps. I like to use a pipeline artifact.
At the end of the pipeline, when all previous steps were successfully completed, the pipelines creates an artifact.
This artifact is linked to this specific build and will be used in the release pipeline. To be clear, a pipeline artifact is basically an archive file containing the code of the git repository, which we use to start the pipeline to begin with. By using an artifact we are 100% sure that we use the same Terraform files in the release pipeline as we did during planning.

We have two steps, one copy the items into an artifact, two publish the artifact.

```
    - task: CopyFiles@2
      displayName: "Copy files to artifact"
      inputs:
        SourceFolder: './'
        Contents: | 
          **
          !.git/**/*
          !terraform/.terraform/**/*
          !old/**/*
          !docker/**/*
        TargetFolder: '$(Build.ArtifactStagingDirectory)'
    
```

Most of the parameters are self-explanatory.
In the example above, I'm only interested in the Terraform files. So with the content filter I e following folders that are not related the Terraform. Docker, old and git.
**Important,** I also excluded the .terraform folder. This hidden folder is created during the init process and it's not recommended to ship this folder to other clients, in this case the release pipelines.
Also, always exclude git, this only slows down the build and deployment progress. 

```
    - task: PublishBuildArtifacts@1
      displayName: "Publish artifact"
      inputs:
        PathtoPublish: '$(Build.ArtifactStagingDirectory)'
        ArtifactName: 'ftp'
        publishLocation: 'Container'
```
This publishes the artifact in the pipe line and give it a name. In the release pipeline we will refer to the name set here.


# Release pipeline
With the release pipeline we actual deploy the code to the Azure environment.

In short we run the following tasks after the pipeline is triggered and the Artifact is extracted.

* Authenticate with Terraform cloud, same reason and script as in the build pipeline.
* Install Terraform, same reason as in the build pipeline.
* Terraform init, same reason as in the build pipeline
* Terraform apply

In contrast tot he build pipeline we need to configure all the task setting in de gui, but all the task parameter of a task stay the same.
Meaning we only need to discuss the following differences.

* Use / extract the artifact
* Workdirectory
* Terraform Apply

### Usage of the artifact
In the build pipeline we created an artifact and we published it, meaning it's attached to the build pipeline.
In the release pipeline we can use it with the following steps.

* create a new pipeline
* Add the artifact [Link](https://docs.microsoft.com/en-us/azure/devops/pipelines/release/?view=azure-devops) from the source "build"
*  select the right project and build pipeline
* For now choose "Latest" for the default version.
![[Pasted image 20220126093417.png]]

### working directory
In the build pipeline we set the working directory to the directory specified in the GIT directory.
In the release pipeline we need to specify the location in the artifact.
This can be done by using a default variable called `$(System.DefaultWorkingDirectory)`
followed with the Source alias.
From that path select the location of the Terraform files. This can also be done using the browse button at the end of the field.

### Terraform init 
After selecting the right working directory, set the following
In the Command Options set `-no-color` to enhance the readability of the pipeline output.

Backend Type to AzureRM
and for the Azure backend configuration settings use the same values as in the build pipeline.

### Terraform apply
Create another task now for the Terraform apply.

Set up the working directory, probably the same as in the init task.
For the command options

`-no-color` to enhance the readability of the pipeline output.
`-var-file={path}/file.tfvars` if you make use of a tfvars file, set it up here.
On the providers section, select the right service connection, this should be the connection that points to the Azure subscription in which the resources should be created. This is most likely the same as in Terraform Plan, that you have configured on the Build pipeline.
By default terraform is setup to -auto-approve.


