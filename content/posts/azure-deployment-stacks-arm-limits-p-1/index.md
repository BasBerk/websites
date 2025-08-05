---
title: "Linking Azure Deployment Stacks: Overcoming ARM Size Limits and Managing Dependencies"
thumbnail: "/posts/azure-deployment-stacks-arm-limits-p-1/thumbnail.jpeg"
date: 2025-08-05T00:00:00Z
toc: true
featured: true
comment: true
identifier: "azure-deployment-stacks"
slug: "posts/azure-deployment-stacks-arm-limits-p-1/"
categories: ["Azure", "Infrastructure"]
tags: ["Bicep", "ARM Templates", "Deployment Stacks", "Azure"]
description: "Learn how Azure Deployment Stacks solve the 4MB ARM template size limit while maintaining complete mode deployments. Split large infrastructure deployments across multiple stacks with shared outputs."
---

## The Problem: Hitting ARM Template Size Limits

Two years ago, we built a Bicep deployment system that automatically creates alerts based on discovered resources in our Azure tenant. The architecture was clean: a single `main.bicep` file orchestrated multiple modules, deployed fast, and worked great for smaller clients.

But as we scaled to larger clients, we hit a hard wall: the 4MB ARM template size limit. Despite using modules to keep our Bicep code organized, the compiled ARM templates grew massive due to the overhead that Bicep modules create in the final ARM JSON.

## The Complete Mode Dilemma

Our deployment strategy relies on `complete` mode deployments to ensure resource groups stay exactly in sync with our code. This creates a catch-22 when you need to split large deployments:

- **Single large deployment**: Hits the 4MB limit
- **Multiple separate deployments**: Last deployment wins in complete mode, removing resources from earlier deployments
- **Incremental mode**: Loses the guarantee that your resource group matches your code

We needed a way to split our deployment into multiple files while maintaining complete mode behavior across the entire resource group.

## Enter Azure Deployment Stacks

Azure Deployment Stacks solve this exact problem. They let you:

1. **Deploy multiple templates to the same resource group** while maintaining complete mode semantics
2. **Share outputs between stacks** without complex parameter passing
3. **Manage dependencies** between different parts of your infrastructure

## Implementation: Main Stack with Shared Resources

Our main stack deploys shared infrastructure like action groups that other stacks need to reference:

```bicep
// Main Stack - Action Group
@description('Environment name')
param environment string = 'test'

@description('Location for resources')
param location string = resourceGroup().location

@description('Action group name')
param actionGroupName string = 'ag-${environment}-alerts'

@description('Email address for notifications')
param emailAddress string

resource actionGroup 'Microsoft.Insights/actionGroups@2023-01-01' = {
  name: actionGroupName
  location: 'Global'
  properties: {
    groupShortName: 'alerts'
    enabled: true
    emailReceivers: [
      {
        name: 'emailReceiver'
        emailAddress: emailAddress
        useCommonAlertSchema: true
      }
    ]
  }
}

@description('Action Group Resource ID')
output actionGroupId string = actionGroup.id

@description('Action Group Name')
output actionGroupName string = actionGroup.name
```

## Referencing Outputs in Sub-Stacks

The real power comes from referencing outputs directly from other deployment stacks:

```bicep
// Reference the main deployment stack to get outputs
resource mainStack 'Microsoft.Resources/deploymentStacks@2024-03-01' existing = {
  name: mainStackName
}

// Get outputs from main stack
var mainStackOutput = mainStack.properties.outputs
var actionGroupId = mainStackOutput.actionGroupId.value

// Reference existing Action Group using output from main stack
resource existingActionGroup 'Microsoft.Insights/actionGroups@2023-01-01' existing = {
  name: last(split(actionGroupId, '/'))
  scope: resourceGroup(split(actionGroupId, '/')[2], split(actionGroupId, '/')[4])
}
```

## Key Benefits

**Size Limit Solution**: Split large deployments across multiple stacks while staying under the 4MB limit per stack.

**Complete Mode Preserved**: Each stack can use complete mode, but they work together to manage the entire resource group.

**Direct Output Reference**: No need to pass outputs through parameters or external storage - reference them directly from other stacks.

**Dependency Management**: Deploy stacks in sequence, with later stacks automatically getting updated outputs from earlier ones.

## Lessons Learned

Deployment stacks fundamentally change how you architect large Azure deployments. Instead of fighting ARM template size limits, you can design your infrastructure in logical chunks that work together seamlessly.

The ability to reference outputs directly between stacks eliminates the complexity of parameter chains and makes dependencies explicit and manageable.

---

*Next post: I'll cover how we use Bicep User Defined Types (UDTs) to make this output-to-input mapping even cleaner and provide better IDE support.*