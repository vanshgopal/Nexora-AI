# Nexora AI

Website and private enquiry intake API.

## Stack
- Static HTML, CSS and JavaScript
- Vercel serverless function at /api/leads
- Vercel Blob private storage

## Local development
Install dependencies with npm install, then run npx vercel dev.

## Required configuration
Set BLOB_READ_WRITE_TOKEN in Vercel Production, Preview and Development environments using the private Blob store's read/write token. Never commit the token.

## Enquiry handling
The contact form validates required fields and posts to /api/leads. The API checks same-origin requests, includes a honeypot, validates and limits fields, and writes each enquiry as a JSON object in private Blob storage. There is no public endpoint to list or download enquiries. Review them only through authenticated Vercel storage tooling.

Email alerts are not enabled yet. Add an approved transactional email provider before relying on notifications. The form only confirms success after the private storage write succeeds.

## Before launch
- Confirm the business contact email.
- Review privacy and terms for the real legal entity and jurisdictions.
- Add durable rate limiting / anti-abuse protection if traffic warrants it.
- Set a retention and backup process; verify Blob billing and usage limits.


## Automation Vault
The reusable playbooks, prompts, onboarding checklist and Nexora n8n connection plan are in [VAULT/README.md](VAULT/README.md).

## Website-to-n8n forwarding
The website API saves the enquiry to private Vercel Blob first. It can then forward to the dedicated Nexora n8n workflow when `NEXORA_N8N_WEBHOOK_URL` is configured. A failed n8n request does not discard the saved lead.