---
title: "Link Azure Deployment Stacks: Doorbreken ARM-size en beheer afhankelijkheden"
thumbnail: "/posts/azure-deployment-stacks-arm-limits/thumbnail.jpeg"
date: 2025-08-05T00:00:00Z
toc: true
featured: true
comment: true
identifier: "azure-deployment-stacks"
slug: "posts/azure-deployment-stacks-arm-limits/"
categories: ["Azure", "Infrastructure"]
tags: ["Bicep", "ARM Templates", "Deployment Stacks", "Azure"]
description: "Leer hoe Azure Deployment Stacks de 4MB ARM template groottebeperking oplossen terwijl complete mode deployments behouden blijven. Splits grote infrastructuur deployments over meerdere stacks met gedeelde outputs."
---
_Deze blog is door een LLM vertaald vanuit het engels._

## Het Probleem: ARM Template Groottebeperkingen Bereiken

Twee jaar geleden bouwden we een Bicep deployment systeem dat automatisch alerts creëert op basis van ontdekte resources in onze Azure tenant. De architectuur was clean: een enkele `main.bicep` file orchestreerde meerdere modules, deployede snel, en werkte prima voor kleinere klanten.

Maar toen we opschaalden naar grotere klanten, liepen we tegen een harde muur: de 4MB ARM template groottebeperking. Ondanks het gebruik van modules om onze Bicep code georganiseerd te houden, werden de gecompileerde ARM templates enorm groot door de overhead die Bicep modules creëren in de uiteindelijke ARM JSON.

## Het Complete Mode Dilemma

Onze deployment strategie is gebaseerd op `complete` mode deployments om ervoor te zorgen dat resource groups exact in sync blijven met onze code. Dit creëert een catch-22 wanneer je grote deployments moet splitsen:

- **Enkele grote deployment**: Raakt de 4MB limiet
- **Meerdere losse deployments**: Laatste deployment wint in complete mode, verwijdert resources van eerdere deployments
- **Incremental mode**: Verliest de garantie dat je resource group overeenkomt met je code

We hadden een manier nodig om onze deployment op te splitsen in meerdere files terwijl we complete mode gedrag behielden over de hele resource group.

## Azure Deployment Stacks: De Oplossing

Azure Deployment Stacks lossen dit exacte probleem op. Ze laten je:

1. **Meerdere templates deployen naar dezelfde resource group** terwijl je complete mode semantiek behoudt
2. **Outputs delen tussen stacks** zonder complexe parameter passing
3. **Dependencies beheren** tussen verschillende delen van je infrastructuur

## Implementatie: Main Stack met Gedeelde Resources

Onze main stack deployt gedeelde infrastructuur zoals action groups die andere stacks moeten refereren:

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

## Outputs Refereren in Sub-Stacks

De echte kracht komt van het direct refereren van outputs uit andere deployment stacks:

```bicep
// Refereer naar de main deployment stack om outputs te krijgen
resource mainStack 'Microsoft.Resources/deploymentStacks@2024-03-01' existing = {
  name: mainStackName
}

// Haal outputs op van main stack
var mainStackOutput = mainStack.properties.outputs
var actionGroupId = mainStackOutput.actionGroupId.value

// Refereer naar bestaande Action Group met output van main stack
resource existingActionGroup 'Microsoft.Insights/actionGroups@2023-01-01' existing = {
  name: last(split(actionGroupId, '/'))
  scope: resourceGroup(split(actionGroupId, '/')[2], split(actionGroupId, '/')[4])
}
```

## Belangrijkste Voordelen

**Groottebeperking Oplossing**: Splits grote deployments over meerdere stacks terwijl je onder de 4MB limiet per stack blijft.

**Complete Mode Behouden**: Elke stack kan complete mode gebruiken, maar ze werken samen om de hele resource group te beheren.

**Directe Output Referentie**: Geen behoefte om outputs door te geven via parameters of externe storage - refereer ze direct vanuit andere stacks.

**Dependency Management**: Deploy stacks in volgorde, waarbij latere stacks automatisch bijgewerkte outputs krijgen van eerdere stacks.

## Geleerde Lessen

Deployment stacks veranderen fundamenteel hoe je grote Azure deployments architectureert. In plaats van vechten tegen ARM template groottebeperkingen, kun je je infrastructuur ontwerpen in logische chunks die naadloos samenwerken.

De mogelijkheid om outputs direct te refereren tussen stacks elimineert de complexiteit van parameter chains en maakt dependencies expliciet en beheersbaar.

---

*Volgende post: Ik ga behandelen hoe we Bicep User Defined Types (UDTs) gebruiken om deze output-naar-input mapping nog cleaner te maken en betere IDE ondersteuning te bieden.*