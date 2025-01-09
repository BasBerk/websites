---
title: "Scripts uitvoeren op meerdere Azure VMs"
thumbnail: "/notes/invoke-scripts-on-multiple-azure-vms/thumbnail.jpeg" 
date: 2025-01-08T10:46:39Z
discussionId: "/notes/invoke-scripts-on-multiple-azure-vms/"
identifier: "scripts-uitvoeren-azure-vms"
slug: "notes/invoke-scripts-on-multiple-azure-vms/"
featured: false
draft: false
toc: true
codeMaxLines: 10 # Override global value for how many lines within a code block before auto-collapsing.
tags: ["Azure", "PowerShell", "IaaS", "DevOps"]
comment: true
description: "Leer hoe je efficiënt PowerShell-scripts kunt uitvoeren op meerdere Azure VMs met behulp van `AzVMRunCommand` en PowerShell-automatisering."
---

Moet je snel een script uitvoeren op meerdere Azure VMs? Deze handleiding laat zien hoe je dit kunt doen met behulp van Azure RunCommand.

## Voorvereisten

Voordat je begint, zorg ervoor dat je beschikt over:
- PowerShell Az-modules geïnstalleerd
- Actieve Azure-authenticatie
- De juiste machtigingen om de doel-VMs te benaderen en aan te passen

## Praktijkvoorbeeld: Lokale Windows-accounts Aanmaken

In deze handleiding behandelen we een praktisch voorbeeld van het aanmaken van lokale Windows-accounts op meerdere Azure VMs. We verdelen de implementatie in twee hoofdcomponenten:

### 1. Script voor het Aanmaken van Lokale Accounts

Dit script wordt rechtstreeks op elke doel-VM uitgevoerd om het lokale gebruikersaccount aan te maken:

```powershell
$Password = ConvertTo-SecureString "<jouw wachtwoord hier of beter nog, gebruik een invoerparameter>" -AsPlainText -Force
$UserParams = @{
    Name = "<jouw gebruikersnaam hier>"
    Password = $Password
    FullName = "<Volledige naam>"
    Description = "Lokaal gebruikersaccount aangemaakt via PowerShell"
    PasswordNeverExpires = $true
    UserMayNotChangePassword = $false
}

try {
    New-LocalUser @UserParams
    Write-Host "Gebruikersaccount 'inspark' succesvol aangemaakt!"
    Add-LocalGroupMember -Group "Administrators" -Member "inspark"
    Write-Host "Gebruiker 'inspark' toegevoegd aan Administrators groep"
} catch {
    Write-Error "Aanmaken gebruikersaccount mislukt: $_" 
}

Get-LocalUser -Name $UserParams.Name | Select-Object Name, Enabled, PasswordExpires, LastLogon
```

### 2. Script voor VM-uitvoering

Dit script zorgt voor de uitvoering van ons account-aanmaakscript op meerdere VMs:

```powershell
# Filter VMs op basis van tags
$vms = Get-AzVM | Where-Object { 
    $_.Tags -and 
    $_.Tags["Tag key"] -eq "Tag value" 
}

# Voer script uit op elke VM
foreach($vm in $vms) {
    Write-Host "Lokale beheerder aanmaken op VM: $($vm.name)"
    try {
        Set-AzVMRunCommand `
         -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -Location $vm.location `
        -RunCommandName "RunCommandName" `
        –SourceScript $script
    }
    catch {
        Write-Error "Uitvoeren script op VM $($vm.name) mislukt: $_"
    }
    
    # Controleer uitvoeringsstatus
    Try {
        $result = Get-AzVMRunCommand `
        -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -RunCommandName "RunCommandName" `
        -Expand InstanceView
    }
    catch {
        Write-Error "Ophalen script uitvoeringsstatus op VM $($vm.name) mislukt: $_"
    }
    Write-Host "Script uitvoeringsstatus op VM $($vm.name)"
    $result.InstanceView
}
```

## Complete Implementatie

Hier is het complete script dat beide componenten combineert:

```powershell
# Definieer het script dat op VMs wordt uitgevoerd met here-string
$script = @'
$Password = ConvertTo-SecureString "<jouw wachtwoord hier of beter nog, gebruik een invoerparameter>" -AsPlainText -Force
$UserParams = @{
    Name = "<jouw gebruikersnaam hier>"
    Password = $Password
    FullName = "<Volledige naam>"
    Description = "Lokaal gebruikersaccount aangemaakt via PowerShell"
    PasswordNeverExpires = $true
    UserMayNotChangePassword = $false
}

try {
    New-LocalUser @UserParams
    Write-Host "Gebruikersaccount 'inspark' succesvol aangemaakt!"
    Add-LocalGroupMember -Group "Administrators" -Member "inspark"
    Write-Host "Gebruiker 'inspark' toegevoegd aan Administrators groep"
} catch {
    Write-Error "Aanmaken gebruikersaccount mislukt: $_" 
}

Get-LocalUser -Name $UserParams.Name | Select-Object Name, Enabled, PasswordExpires, LastLogon
'@

# Laad en filter VMs
$vms = Get-AzVM | Where-Object { 
    $_.Tags -and 
    $_.Tags["Tag key"] -eq "Tag value" 
}

# Uitvoeren op elke VM
foreach($vm in $vms) {
    Write-Host "Lokale beheerder aanmaken op VM: $($vm.name)"
    try {
        Set-AzVMRunCommand `
         -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -Location $vm.location `
        -RunCommandName "RunCommandName" `
        –SourceScript $script
    }
    catch {
        Write-Error "Uitvoeren script op VM $($vm.name) mislukt: $_"
    }
    Try {
        $result = Get-AzVMRunCommand `
        -ResourceGroupName $vm.resourceGroupName `
        -VMName $vm.name `
        -RunCommandName "RunCommandName" `
        -Expand InstanceView
    }
    catch {
        Write-Error "Ophalen script uitvoeringsstatus op VM $($vm.name) mislukt: $_"
    }
    Write-Host "Script uitvoeringsstatus op VM $($vm.name)"
    $result.InstanceView
}
```

## Belangrijke Functies

1. **Tag-gebaseerd Filteren**: Specifieke VMs targeten met Azure-tags
2. **Statusverificatie**: Ingebouwde verificatie van scriptuitvoeringsstatus
3. **Veilige Accountcreatie**: Correct beveiligde lokale accountcreatie met juiste groepslidmaatschap

## Beveiligingsoverwegingen

- Gebruik altijd veilige wachtwoordbeheerpraktijken
- Overweeg Azure Key Vault password manager voor opslag van inloggegevens
- Implementeer correcte toegangscontroles voor het automatiseringsaccount
- Voer regelmatig audits en reviews uit van lokale beheerdersaccounts