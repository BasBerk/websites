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

**Hello!** I'm **Bas Berkhout** -  a Senior Cloud Engineer and Co-founder of IPMHub.io, focusing on cloud architecture and infrastructure automation.\
Besides spending too much time behind a screen, I'm a father of three kids and love (off)road cycling, especially with my kids.\
I still remember my first real love for IT when configuring my first networks and routers based on Slackware - yeah, I'm old!\
These days, I'm more focused on developing solutions that allow DevOps and Platform teams to scale their services.

# Technical background 

```yaml
specializations:
  cloud_architecture:
    - Azure Infrastructure Design
    - Kubernetes Orchestration
    - Managed Services Implementation
  methodologies:
    - Infrastructure as Code
    - Agile Development
    - DevOps Practices
  automation:
    - Deployment Pipelines
    - Configuration Management
    - Process Optimization
  languages:
    - PowerShell and Bash
    - Terraform and Bicep
    - Python
```

# Professional focus

As a Senior Engineer, I specialize in:

1. Cloud Architecture Design: Building scalable and resilient cloud infrastructures using Azure and Kubernetes
2. Process Automation: Implementing CI/CD pipelines and infrastructure as code solutions
3. Platform Engineering: Developing managed services and cloud-native applications

# IPMHub.io

I'm the founder of IPMHub.io - a platform package manager designed for Infrastructure as Code workflows. In this role my main focus is the work on the frontend and Backend.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'lineColor': '#ffffff' }}}%%
graph LR
    A[Organization] -->|Develops| B[Platform Solution]
    B -->|Shares via| C[IPMHub.io]
    C -->|Enables| D[Centralized Distribution]
    D -->|Benefits| E[Other Teams]
```    

### IPMHub.io enables organizations to:

* Centralize platform solution development
* Share complete infrastructure templates
* Standardize deployment practices
* Reduce implementation overhead

# Certifications 
As you can see, I did a deep dive into Azure and the Microsoft ecosystem over the last two decades.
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

# Purpose of This Blog

This technical blog serves as a knowledge repository:

```py
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class BlogContent:
    """Represents the technical content structure of the blog."""
    
    topics: List[str] = [
        "Cloud Architecture",
        "Kubernetes Deployments",
        "Infrastructure as Code",
        "Azure Solutions",
        "DevOps Practices"
    ]
    
    def get_technical_guides(self) -> List[str]:
        """Returns available technical guides by topic."""
        return [
            f"{topic}: Implementation Guide"
            for topic in self.topics
        ]
    
    def suggest_content(self, user_expertise: str) -> List[str]:
        """Suggests content based on user expertise level."""
        content_map = {
            "beginner": ["Basic Concepts", "Getting Started"],
            "intermediate": ["Best Practices", "Architecture Patterns"],
            "advanced": ["Performance Optimization", "Advanced Deployment"]
        }
        return content_map.get(user_expertise.lower(), ["General Overview"])

# Initialize blog content
blog = BlogContent()
```


I welcome technical discussions and questions. Let's collaborate on solving complex infrastructure challenges together.