# Nexora AI Automation Vault

A reusable, human-supervised library of AI-enabled business workflows. These are implementation blueprints and delivery templates; a module is not considered production-ready until it is configured in a client's accounts, tested end-to-end and signed off.

## Product principles
- Human review for consequential customer communication and business decisions.
- Persist important records before non-critical AI enrichment or notifications.
- Collect only information needed for the stated business purpose.
- Prefer client-owned accounts and least-privilege credentials.
- Never log secrets or unnecessary personal data.
- Test with synthetic data before production.

## Catalogue

| # | System | Deliverable |
|---|---|---|
| 01 | Lead Capture & Routing | Form/webhook, validation, durable storage, owner alert |
| 02 | AI Lead Qualification | Structured summary, fit/urgency suggestion, human review |
| 03 | Customer Support Assistant | Grounded drafts, knowledge retrieval, escalation |
| 04 | Appointment Coordinator | Real calendar availability, booking, reminders |
| 05 | Email Assistant | Inbox triage, summaries, reviewed drafts |
| 06 | Sales Follow-up | CRM tasks, approved drafts, suppression handling |
| 07 | Social Content Engine | Approved-source drafts and publishing calendar |
| 08 | Business Reporting | Reconciled metrics and weekly management report |
| 09 | Workflow Operations | Integrations, retries, idempotency and monitoring |
| 10 | Voice Assistant | FAQ, callback capture and human handoff |

## Delivery lifecycle
1. Discover current process, owner, baseline and constraints.
2. Design trigger, inputs, outputs, exceptions and approvals.
3. Build in client-owned accounts with least-privilege access.
4. Test happy paths, invalid inputs, duplicates, outages and privacy.
5. Handover diagram, runbook, owner training and rollback.
6. Improve against agreed measures.

## Commercial packaging
- **Starter:** one workflow and one integration path.
- **Growth:** connected workflows, CRM synchronization and reporting.
- **Custom:** multi-team/multi-system orchestration with agreed support.

Quote after discovery. Do not promise guaranteed revenue, leads or rankings.

## Current Nexora pilot
Nexora website lead intake should save a record durably before forwarding to the dedicated n8n workflow. The duplicate workflow has been created, but its production webhook path, destination sheet and end-to-end connection still need verification. The original Northstar workflow must remain unchanged.

## Playbooks
See the numbered module files, [Prompt Library](PROMPT-LIBRARY.md), [Client Onboarding & QA](CLIENT-ONBOARDING.md), and [Workflow Connection Checklist](NEXORA-WORKFLOW-CONNECTION.md).