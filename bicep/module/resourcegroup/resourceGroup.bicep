targetScope='subscription'

param resourceGroupName string
@description('The location for the resource group and the default location for the resources')
param resourceGroupLocation string = 'WestEurope'

resource newRG 'Microsoft.Resources/resourceGroups@2021-01-01' = {
  name: resourceGroupName
  location: resourceGroupLocation
}
output rgName string = newRG.name
