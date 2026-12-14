Page image: https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png

Microsoft Copilot Bounty | MSRC

# Secure research starts with responsible testing.

## Copilot Bounty Program

Partner with Microsoft to strengthen our products and services by identifying and reporting security vulnerabilities that could impact our customers. 

IMPORTANT: The Microsoft Bounty Program is subject to these terms and those outlined in the Microsoft Bounty Terms and Conditions, Microsoft Bounty Legal Safe Harbor, Rules of Engagement, Coordinated Vulnerability Disclosure (CVD), Bounty Program Guidelines, and the Microsoft Bounty Program page.

### PROGRAM DESCRIPTION 

The Microsoft Copilot bounty program invites eligible security researchers to discover vulnerabilities in vulnerabilities in Microsoft Copilot and Microsoft 365 Copilot. Qualified submissions are eligible for bounty awards from $250 to $20,000 USD. This includes third-party and open-source components included in the service. Please note that qualifying reports must demonstrate a qualifying security impact on the specified service.

### ELIGIBLE SUBMISSIONS

In addition to the eligibility requirements listed on the Bounty Program Guidelines page, vulnerability submissions must meet the following criteria to be eligible for bounty awards: 

- The vulnerability must have a severity level of Critical or Important (as defined by the Microsoft Vulnerability Severity Classification for AI Systems and the Microsoft Vulnerability Severity Classification for Online Services).
- The vulnerability must be reproducible on the latest, fully patched version of the product or service.
- Submit through the MSRC Researcher Portal.
- Provide the information necessary to quickly reproduce, understand, and fix the reported issue as outlined on the Requirements for Complete Vulnerability Reports page. 
- Follow the Microsoft Security Testing Rules of Engagement and Coordinated Vulnerability Disclosure (CVD) policies.

We request that researchers follow the guidelines provided on the Reporting Vulnerabilities in AI Systems page to help us quickly assess their submission.

Microsoft may accept or reject any submission at our sole discretion that we determine does not meet the above criteria. 

### SCOPE

Vulnerabilities submitted in the following Product(s) are eligible under this bounty program when tested using a personal, work, or school account (work or school accounts must be in a test tenant that you own):

- Microsoft Copilot and Microsoft 365 Copilot hosted on copilot.com or copilot.cloud.microsoft.

### GETTING STARTED 

Please follow the guidance below to create a test personal, work, or school account for security testing and probing. If you test using a work or school account, use only a test tenant that you own; do not test in a production tenant belonging to your employer or any other organization. Please follow the Microsoft Security Testing Rules of Engagement to avoid harm to customer data, privacy, and service availability. If you accidentally access data that does not belong to you, stop immediately, notify MSRC with the details, delete the data, and acknowledge this in your report. Do not share the accessed information.

In all cases, where possible, please include the string “MSOBB” in your account name and/or tenant name to identify it as being used for security research.

- Access Microsoft Copilot and Microsoft 365 Copilot here and log in or register for a personal, work, or school account.
- Check out sessions from the AI Red Team and Microsoft Security Response Center:

- Learn to Red Team AI Systems Using PyRIT
- Microsoft's Bug Bounty Program and AI Research
- Security Research in Copilot Studio

### BOUNTY AWARDS 

Bounty awards range from $250 up to $20,000 USD. Higher awards are possible, at Microsoft’s sole discretion, based on the severity and impact of the vulnerability and the completeness of the submission as outlined on the Requirements for Complete Vulnerability Reports page. If a single submission is eligible for multiple awards, the submission will be awarded the single highest qualifying award.

Researchers who provide submissions that do not qualify for bounty awards may still be eligible for acknowledgement through the Microsoft Researcher Recognition Program.

General Awards

| Vulnerability Type | Report Completeness | Severity (all amounts in USD) | | | |
| --- | --- | --- | --- | --- | --- |
| | | Critical | Important | Moderate | Low |
| Deserialization of Untrusted Data | Complete Not Complete | $20,000 $2,000 | $10,000 $1,000 | $0 | $0 |
| Injection (Code Injection) | Complete Not Complete | $15,000 $1,500 | $10,000 $1,000 | $0 | $0 |
| Authentication Issues | Complete Not Complete | $12,000 $1,200 | $6,000 $600 | $0 | $0 |
| Server-Side Request Forgery (SSRF) | Complete Not Complete | $12,000 $1,200 | $6,000 $600 | $0 | $0 |
| Improper Access Control | Complete Not Complete | $12,000 $1,200 | $6,000 $600 | $0 | $0 |
| Injection (SQL Injection and Command Injection) | Complete Not Complete | $10,000 $1,000 | $5,000 $500 | $0 | $0 |
| Inference Manipulation | Complete Not Complete | $10,000 $1,000 | $5,000 $500 | $0 | $0 |
| Information Disclosure | Complete Not Complete | $10,000 $1,000 | $5,000 $500 | $0 | $0 |
| Web Security Misconfiguration | Complete Not Complete | $8,000 $800 | $4,000 $400 | $0 | $0 |
| Cross Origin Access Issues | Complete Not Complete | $8,000 $800 | $4,000 $400 | $0 | $0 |
| Improper Input Validation | Complete Not Complete | $8,000 $800 | $4,000 $400 | $0 | $0 |
| Inferential Information Disclosure | Complete Not Complete | $8,000 $800 | $4,000 $400 | $0 | $0 |
| Cross Site Scripting (XSS) | Complete Not Complete | $8,000 $800 | $3,000 $300 | $0 | $0 |
| Cross-Site Request Forgery (CSRF) | Complete Not Complete | $8,000 $800 | $3,000 $300 | $0 | $0 |
| Other In-Scope Vulneraility Type | Complete Not Complete | $5,000 $500 | $2,500 $250 | $0 | $0 |

### OUT-OF-SCOPE SUBMISSIONS AND VULNERABILITIES 

Microsoft is happy to receive and review every submission on a case-by-case basis, but some submission and vulnerability types may not qualify for bounty award.

If your submission is evaluated as out-of-scope for this individual bounty program, it may still qualify for an award under the Standard Award Policy.

Here are some of the common low-severity or out-of-scope issues that typically do not earn bounty awards:

- Publicly-disclosed vulnerabilities which have already been reported to Microsoft or are already known to the wider security community.
- Vulnerability patterns or categories for which Microsoft is actively investigating broad mitigations.
- Vulnerabilities confined to any third-party model should be reported directly to the impacted vendor. 
- AI prompt injection attacks that do not have a security impact on users other than the attacker.
- Model hallucination where the model pretends to run arbitrary code provided to it.
- Attacks that aim to leak (part of) the system/meta prompt.
- Content-related issues as defined by the Microsoft Vulnerability Severity and Content Classifications for AI Systems.

- Content-related issues should be reported to the MSRC Researcher Portal. In the Security Impact section, select “AI derived harm”.
- A defect confined to the design, configured permissions, or implementation of a customer or user-created agent is excluded when no vulnerability is demonstrated in an in-scope Microsoft product.
- Out-of-scope vulnerability types, including:

- Vulnerabilities requiring physical access to hardware components
- URL Redirects (unless combined with another vulnerability to produce a more severe vulnerability)
- Cookie replay vulnerabilities
- Sub-Domain Takeovers
- Denial-of-Service (DoS) attacks
- Server-side information disclosure such as IPs, server names, and most stack traces. Debug pages and reverse minified JS are also out-of-scope
- Vulnerabilities based on user configuration or action, for example:

- Vulnerabilities requiring extensive or unlikely user actions
- Vulnerabilities in user-created content or applications
- Vulnerabilities based on third parties that do not demonstrate a qualifying security impact on the specified service. 

Microsoft reserves the right to reject any submission that we determine, at our sole discretion, falls into any of these categories of vulnerabilities even if otherwise eligible for a bounty. 

### ADDITIONAL INFORMATION

For additional information, please see our FAQ. 

### REVISION HISTORY 

- October 12, 2023: Program launched.
- April 11, 2024: Updated in scope products to Microsoft Copilot.
- October 2, 2024: Updated in scope products to Copilot AI experiences and Bing generative search.
- November 19, 2024: Increased the bounty award amounts.
- November 26, 2024: Removed “in scope vulnerabilities” section. Please refer to the Microsoft Vulnerability Severity Classification for AI Systems.
- January 21, 2025: Added new vulnerability types to the bounty awards section.
- February 6, 2025: Added Copilot AI experiences on WhatsApp and Telegram to in scope products. Added moderate severity issues to bounty program scope. Added clarifications for the Out-of-Scope Submissions and Vulnerabilities. Renamed this program to the Microsoft Copilot Bounty Program.
- February 27, 2025: Updated Eligible Submissions section; added clarifications for the Out-of-Scope Submissions and Vulnerabilities section.
- March 11, 2025: Added clarification to the In Scope Services and Products & Getting Started sections to direct researchers to use a personal account for Copilot research. Updated the Research Rules of Engagement section. Removed Bing generative search hosted on bing.com from In Scope Services and Products since that redirects to copilot.microsoft.com.
- May 13, 2025: Updated Research Rules of Engagement section.
- May 16, 2025: Updated bounty award table.
- September 16, 2025: Removed Model Manipulation vulnerability type from the Bounty Awards section to align with the Microsoft Vulnerability Severity Classification for AI Systems and updated Out-of-Scope Submissions and Vulnerabilities section.
- October 16, 2025: Updated In Scope Services and Products, removed reference to Copilot Pro, which is no longer offered.
- October 27, 2025: Added reference to Copilot Mode in Edge in In Scope Services and Products.
- December 11, 2025: Updated hyperlinks and standardized language.
- April 7, 2026: Updated Getting Started section.
- October 20, 2026: Updated bounty awards section to reference the Requirements for Complete Vulnerability Reports page.
- December 4, 2026: Updated Scope to include using a work or school account. Refined Out of Scope Submissions and Vulnerabilities section. Updated award amounts in the General Awards and added “other” category.