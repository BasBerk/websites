

module resourcegroup 'module/resourcegroup/main.bicep' = {
  name: 'rgName'
  params:{
    location: location
    application: 'websitetest'
    scope: subscription()
  }
}

param saName string = 'saunderctrlwebsite'
param location string  = 'WestEurope'
param saSku string = 'Standard_LRS'

resource storageAccountWebsite 'Microsoft.Storage/storageAccounts@2021-06-01' = {
  name: saName
  location: rgSa.location
  sku: saSku
  kind: 'StorageV2'
  scope: resourcegroup(resourcegroup)

}
