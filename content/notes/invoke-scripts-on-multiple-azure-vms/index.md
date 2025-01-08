---
title: "Invoke Scripts on Multiple Azure VMs"
thumbnail: "/notes/invoke-scripts-on-multiple-azure-vms/thumbnail.jpeg" # Sets thumbnail image appearing inside card on homepage.
date: 2025-01-08T10:46:39Z
discussionId: "/notes/invoke-scripts-on-multiple-azure-vms/"
identifier: "invoke-scripts-azure-vms"
slug: "invoke-scripts-azure-vms"
featured: false
draft: false
codeMaxLines: 10 # Override global value for how many lines within a code block before auto-collapsing.
toc: true
categories: ["Azure", "PowerShell"]
tags: ["Azure", "PowerShell", "DevOps", "IaaS"]
comment: true
description: "Learn how to efficiently execute PowerShell scripts across multiple Azure VMs using Azure RunCommand and PowerShell automation."
---


Need to quickly run a script on multiple Azure VMs? This guide walks you through the process of creating and executing PowerShell scripts across multiple Azure virtual machines using the Azure RunCommand feature.

## Prerequisites

Before getting started, ensure you have:
- PowerShell Az modules installed
- Active Azure authentication
- Appropriate permissions to access and modify target VMs

## Use Case: Creating Local Windows Accounts

In this guide, we'll walk through a practical example of creating local Windows accounts across multiple Azure VMs. We'll break down the implementation into two main components:

### 1. Local Account Creation Script

This script runs directly on each target VM to create the local user account:

```powershell
$Password = ConvertTo-SecureString "<your password here or even better, use an input parm" -AsPlainText -Force
$UserParams = @{
    Name = "<your username here>"
    Password = $Password
    FullName = "<Full name>"
    Description = "Local user account created via PowerShell"
    PasswordNeverExpires = $true
    UserMayNotChangePassword = $false
}

try {
    New-LocalUser @UserParams
    Write-Host "User account 'inspark' created successfully!"
    Add-LocalGroupMember -Group "Administrators" -Member "inspark"
    Write-Host "User 'inspark' added to Administrators group"
} catch {
    Write-Error "Failed to create user account: $_" 
}

Get-LocalUser -Name $UserParams.Name | Select-Object Name, Enabled, PasswordExpires, LastLogon
```

### 2. VM Execution Script

This script handles the deployment of our local account creation script across multiple VMs:

```powershell
# Filter VMs based on tags
$vms = Get-AzVM | Where-Object { 
    $_.Tags -and 
    $_.Tags["Tag key"] -eq "Tag value" 
}

# Execute script on each VM
foreach($vm in $vms) {
    Write-Host "Creating local admin user on VM: $($vm.name)"
    try {
        Set-AzVMRunCommand `
         -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -Location $vm.location `
        -RunCommandName "RunCommandName" `
        –SourceScript $script
    }
    catch {
        Write-Error "Failed to execute script on VM $($vm.name): $_"
    }
    
    # Verify execution status
    Try {
        $result = Get-AzVMRunCommand `
        -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -RunCommandName "RunCommandName" `
        -Expand InstanceView
    }
    catch {
        Write-Error "Failed to get script execution status on VM $($vm.name): $_"
    }
    Write-Host "Script execution status on VM $($vm.name)"
    $result.InstanceView
}
```

## Complete Implementation

Here's the complete script that combines both components:

```powershell
# Define the script to be executed on VMs using here-string
$script = @'
$Password = ConvertTo-SecureString "<your password here or even better, use an input parm" -AsPlainText -Force
$UserParams = @{
    Name = "<your username here>"
    Password = $Password
    FullName = "<Full name>"
    Description = "Local user account created via PowerShell"
    PasswordNeverExpires = $true
    UserMayNotChangePassword = $false
}

try {
    New-LocalUser @UserParams
    Write-Host "User account 'inspark' created successfully!"
    Add-LocalGroupMember -Group "Administrators" -Member "inspark"
    Write-Host "User 'inspark' added to Administrators group"
} catch {
    Write-Error "Failed to create user account: $_" 
}

Get-LocalUser -Name $UserParams.Name | Select-Object Name, Enabled, PasswordExpires, LastLogon
'@

# Load and filter VMs
$vms = Get-AzVM | Where-Object { 
    $_.Tags -and 
    $_.Tags["Tag key"] -eq "Tag value" 
}

# Execute on each VM
foreach($vm in $vms) {
    Write-Host "Creating local admin user on VM: $($vm.name)"
    try {
        Set-AzVMRunCommand `
         -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -Location $vm.location `
        -RunCommandName "RunCommandName" `
        –SourceScript $script
    }
    catch {
        Write-Error "Failed to execute script on VM $($vm.name): $_"
    }
    Try {
        $result = Get-AzVMRunCommand `
        -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -RunCommandName "RunCommandName" `
        -Expand InstanceView
    }
    catch {
        Write-Error "Failed to get script execution status on VM $($vm.name): $_"
    }
    Write-Host "Script execution status on VM $($vm.name)"
    $result.InstanceView
}
```

## Key Features

1. **Tag-Based Filtering**: Target specific VMs using Azure tags
3. **Status Verification**: Built-in verification of script execution status
4. **Secure Account Creation**: Properly secured local account creation with appropriate group membership

## Security Considerations

- Always use secure password management practices
- Consider using Azure Key Vault for credential storage
- Implement proper access controls for the automation account
- Regularly audit and review local administrator accounts
