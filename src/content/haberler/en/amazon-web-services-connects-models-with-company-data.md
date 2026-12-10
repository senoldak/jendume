---
lang: en
title: "Amazon Web Services connects models with company data"
description: "Amazon Web Services enables machine learning models to be stored in the same catalogue as company data, allowing coding agents to search them using plain language."
category: teknoloji
date: 2026-12-10T21:50:56.718Z
esId: "amazon-web-services-modelleri-sirket-verileriyle-bulusturuyor"
bolge: "Global"
perspektif: "This development allows AI coding assistants to access company data accurately and securely, significantly streamlining the software development lifecycle."
why_matters: "Integrating AI models with enterprise data catalogs empowers coding agents with necessary business context, ensuring safer and more efficient deployments."
key_points:
  - "Bayer Crop Science cut wasted computing by 70 percent"
  - "Saved over 700 developer hours for every 10 models deployed"
  - "Coding assistants search data using Model Context Protocol"
rakamlar:
  - etiket: "Computing cut"
    deger: "70%"
  - etiket: "Developer hours saved"
    deger: "700 hours"
kaynakIzi: "v1.z9GMQnkICfNl2j4r.hRyWu82jx7ClkyUiXAq/N6t+gUGYp95u9+oYRnblDlTcMKJyOHzT1BDDd6Z9VGZ3528oPg4uyeteEyy4vCq+snjLbgH0Es7Ffhh8enXCaWoQke8PL0y9/Ecz76WoQYs2xi+VdQakIXN2CELetWS3bANw9g5lCpp/mrBR1d3UMCyG"
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/aws-sagemaker-ai-glue-data-catalog-aws-context-agents"
haberDegeri: 53
featured: false
breaking: false
draft: false
---

Amazon Web Services has launched a new system that unifies machine learning models and training data within a single catalog. According to the company, Amazon SageMaker AI models, feature groups, and evaluators are now registered in the AWS Glue Data Catalog. This integration allows administrators to track the exact lineage of a model from source data to deployment.

The system enables companies to keep their machine learning models alongside the data used to build them. Reviewers can trace models back to source tables or check dependencies before making changes. Audit teams can query these records using SQL in the open Apache Iceberg format. Furthermore, coding assistants such as Claude Code and Kiro can search the catalog in plain language through the Model Context Protocol, using business terms instead of file names while respecting user permissions.

Practical implementations show substantial efficiency gains. Bayer Crop Science reported that moving its models into the catalog cut wasted computing by 70 percent and saved more than 700 developer hours for every 10 models deployed. Engineers at the company noted that this system successfully replaces manual data preparation and reduces technical debt.

In addition, SageMaker AI Studio can display assets from rival platforms such as Databricks Unity Catalog and Snowflake Horizon Catalog. AWS also open-sourced its UAEF agent evaluation tool and introduced Greenlight to block agent actions that violate company rules. These updates form part of a broader effort to provide businesses with granular control over autonomous AI agents.
