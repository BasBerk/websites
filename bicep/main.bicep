targetScope='subscription'


param resourceGroupName string = 'rg-websites'
param resourceGroupLocation string = 'WestEurope'


resource newRG 'Microsoft.Resources/resourceGroups@2021-01-01' = {
  name: resourceGroupName
  location: resourceGroupLocation
}

module saWebsite 'module/resourcegroup/storageAccount.bicep' = {
  name: 'StorageAccount'
  params:{
    location: resourceGroupLocation
  }
  scope: newRG
}
