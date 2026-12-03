---
lang: en
title: "Microsoft patches data exposure flaws in Copilot"
description: "Microsoft has fixed three data exposure vulnerabilities in Microsoft 365 Copilot identified by security researchers."
category: teknoloji
date: 2026-12-03T13:50:52.747Z
esId: "microsoft-365-copilot-aciklari-kapatildi"
bolge: "Global"
perspektif: "As workplace AI assistants gain broader capabilities, strict permission controls and human oversight become essential for data security."
why_matters: "Proper permission controls and separate human approvals are important as AI assistants handle increasingly sensitive workplace data."
key_points:
  - "Three data exposure flaws were found in Microsoft 365 Copilot"
  - "The issues were reported and patched between July and November 2026"
  - "Reading permissions should not be treated as consent to distribute data"
kaynakIzi: "v1.ejsSdbpRBYR+tfVN.ecoTYbwqv67esygoqTgHZ54Usojpeza9h6tv8QQ6xO635raFz+VcSnXuwnPh6eZ8+XmONQFSGqS7mvNJXL8mQjs73tE0AX5+zdHDOzgJeykBE1XfCaEqdjIqBQaFL8/iD0xZUqO9/Epd5xOxR8fDfvJ/PA=="
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/cato-microsoft-365-copilot-data-exposure-research/"
haberDegeri: 78
featured: false
breaking: false
draft: false
---

Security researchers identified three vulnerabilities in Microsoft 365 Copilot that could potentially lead to the disclosure of confidential information. Reported to Microsoft between July and August 2026, the issues were addressed with fixes released between September and November. The findings show demonstrated behaviors by researchers rather than evidence of customer data being compromised in actual attacks, offering insights into system safeguards.

The report, dubbed ReLeak, raises questions about how workplace assistants handle external content and permissions. While Microsoft's access model follows the permissions of the signed-in user, reading information to answer a query is distinct from distributing that data. A standard permissions check does not inherently establish consent for independent sharing, which creates distinct challenges for enterprise data governance.

The research shows that as AI assistants integrate deeper into workplace services, relying on a single safeguard is insufficient. Administrators must audit broad SharePoint and OneDrive access and ensure that retrieval permissions do not automatically grant sharing privileges. Maintaining separate controls for access reviews and human approvals helps mitigate risks associated with expanding assistant capabilities across multiple workplace applications.

Microsoft's guidance covers data classification, sensitivity labels, data loss prevention, and auditing to help organizations protect their tenants. Meanwhile, OWASP recommends limiting permissions per operation and maintaining human review for sensitive actions to ensure enterprise security, reinforcing the principle that read access should never equal distribution consent.
