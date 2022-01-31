
@description('The location for the resource group and the default location for the resources')
@allowed([
  'WestEurope'
  'NorthEurope'
])
param location string = 'WestEurope'
param saName string = 'saunderctrlwebsite'
param saSku string = 'Standard_LRS'


resource storageAccountWebsite 'Microsoft.Storage/storageAccounts@2021-06-01' = {
  name: saName
  location: location
  sku: {
    name: saSku
  }
  kind: 'StorageV2'
}
