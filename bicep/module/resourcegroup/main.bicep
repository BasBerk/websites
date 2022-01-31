targetScope = 'subscription'

@description('The location for the resource group and the default location for the resources')
@allowed([
  'WestEurope'
  'NorthEurope'
])
param location string = 'WestEurope'

param application string

var rgName = 'rg-${application}-${location}'

resource rg 'Microsoft.Resources/resourceGroups@2021-04-01' = {
  name: rgName
  location: location

  properties: {}
  
}
output rg resource = rg
