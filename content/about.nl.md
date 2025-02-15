---
title: "About me"
slug: "/about/"
discussionId: "/about/"
date: 2024-10-10
comment: false
---

<img id="my-photo" alt="Bas Berkhout" src="/images/bas.jpeg">
<style>
#my-photo {
    width: 16rem;
    margin:0;
    padding: 0;
    margin: 1rem 1rem 0.5rem 0;
    border-radius: 50%;
    clear: both;
}
@media screen and (min-width: 400px) {
    #my-photo {
        float: right;
    }
}
</style>

**Hallo!** Ik ben **Bas Berkhout** - een Senior Cloud Engineer en medeoprichter van IPMHub.io, met focus op cloud architectuur en infrastructuur automatisering.\
Naast dat ik te veel tijd achter een scherm doorbreng, ben ik vader van drie kinderen en zit ik graag op de racefiets of MTB, vooral met mijn kinderen.\
Ik herinner me nog goed, mijn eerste echte liefde voor IT onstond toen ik mijn eerste netwerken en routers configureerde op basis van Slackware - ja, ik ben oud!\
Tegenwoordig richt ik me meer op het ontwikkelen van oplossingen die DevOps- en Platform-teams helpen hun diensten te schalen.

# Technische achtergrond

```yaml
specialisaties:
  cloud_architectuur:
    - Azure Infrastructuur Ontwerp
    - Kubernetes Orchestratie
    - Beheerde Diensten Implementatie
  methodologieën:
    - Infrastructure as Code
    - Agile Development
    - DevOps Practices
  automatisering:
    - Deployment Pipelines
    - Configuratiebeheer
    - Procesoptimalisatie
  talen:
    - PowerShell and Bash
    - Terraform and Bicep
    - Python
```

# Professionele focus

Als Senior Engineer ben ik gespecialiseerd in:

1. Cloud Architectuur Ontwerp: Bouwen van schaalbare cloud infrastructuren met Azure en Kubernetes
2. Procesautomatisering: Implementeren van CI/CD pipelines en infrastructure as code oplossingen
3. Platform Engineering: Ontwikkelen van beheerde diensten en cloud-native applicaties

# IPMHub.io

Ik ben de oprichter van IPMHub.io - een platform package manager ontworpen voor Infrastructure as Code workflows. In deze rol ligt mijn hoofdfocus op het werk aan de frontend en portal.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'lineColor': '#ffffff' }}}%%
graph LR
    A[Organisatie] -->|Ontwikkelt| B[Platform Oplossing]
    B -->|Deelt via| C[IPMHub.io]
    C -->|Maakt mogelijk| D[Gecentraliseerde Distributie]
    D -->|Ten voordele van| E[Andere Teams]
```    

### IPMHub.io stelt organisaties in staat om:

* Platform-oplossingen te centraliseren
* Complete infrastructuur templates te delen
* Deployment practices te standaardiseren
* Implementatie-overhead te verminderen

# Certifiseringen 
Zoals je kunt zien, heb ik me de afgelopen 20 jaar verdiept in Azure en het Microsoft ecosysteem. 
```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'primaryColor': '#0078D4',
    'primaryTextColor': '#ffffff',
    'lineColor': '#ffffff',
    'fontSize': '16px',
    'fontFamily': 'arial',
    'labelBackground': '#2A2A2A',
    'subGraphBackground': '#2A2A2A'
  }
}}%%

flowchart TB
    subgraph Foundations[<strong style='color: white'>Foundation Skills</strong>]
        PSM["PSM I
        Agile/Scrum Foundation"]
        CKA["CKA
        Kubernetes Operations"]
    end

    subgraph Azure[<strong style='color: white'>Azure Certified Professional</strong>]
        subgraph Core[<strong style='color: white'>Core Certifications</strong>]
            AZ104["AZ-104
            Administrator Associate"]
            AZ700["AZ-700
            Network Engineer"]
            AZ500["AZ-500
            Security Engineer"]
            AZ204["AZ-204
            Developer Associate"]
        end
        
        subgraph Advanced[<strong style='color: white'>Advanced Certifications</strong>]
            AZ305["AZ-305
            Solutions Architect
            Expert"]
            AZ400["AZ-400
            DevOps Engineer
            Expert"]
        end
    end

    %% Relationships and Dependencies
    PSM --> AZ400
    CKA --> AZ400
    AZ104 --> AZ305
    AZ104 --> AZ400
    AZ500 --> AZ305
    AZ700 --> AZ305
    AZ204 --> AZ400
    AZ204 --> AZ305
    
    %% Styling
    classDef scrumOrg fill:#1E73BE,stroke:#333,stroke-width:2px,color:#fff
    classDef linuxFoundation fill:#009E60,stroke:#333,stroke-width:2px,color:#fff
    classDef azureCore fill:#0078D4,stroke:#333,stroke-width:2px,color:#fff
    classDef azureAdvanced fill:#00188F,stroke:#333,stroke-width:2px,color:#fff
    
    class PSM scrumOrg
    class CKA linuxFoundation
    class AZ104,AZ700,AZ500 azureCore
    class AZ204,AZ305,AZ400 azureAdvanced
```


# Doel van deze Blog

Deze technische blog dient als kennisrepository voor:

```py
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class BlogContent:
    """Representeert de technische contentstructuur van de blog."""
    
    topics: List[str] = [
        "Cloud Architectuur",
        "Kubernetes Deployments",
        "Infrastructure as Code",
        "Azure Oplossingen",
        "DevOps Practices"
    ]
    
    def get_technical_guides(self) -> List[str]:
        """Geeft beschikbare technische handleidingen per onderwerp."""
        return [
            f"{topic}: Implementatie Handleiding"
            for topic in self.topics
        ]
    
    def suggest_content(self, user_expertise: str) -> List[str]:
        """Suggereert content op basis van het expertiseniveau van de gebruiker."""
        content_map = {
            "beginner": ["Basisbegrippen", "Aan de slag"],
            "intermediate": ["Best Practices", "Architectuurpatronen"],
            "advanced": ["Prestatie-optimalisatie", "Geavanceerde Deployment"]
        }
        return content_map.get(user_expertise.lower(), ["Algemeen Overzicht"])

# Initialiseer blog content
blog = BlogContent()
```

Ik verwelkom elke technische discussie en vragen en laten we samen complexe infrastructuur-uitdagingen oplossen.