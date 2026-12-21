# Nexora Website ↔ n8n Connection Checklist

## Target design
Website form → Vercel lead API → durable private lead record → Nexora n8n production webhook → Gemini triage → Google Sheets tab `Nexora Leads` → Gmail notification → acknowledgement.

The private lead record is the source of truth. n8n forwarding must not be allowed to erase or lose the stored enquiry.

## n8n duplicate configuration
- [ ] Rename duplicate to `Nexora AI – Website Lead Management`
- [ ] Change only its webhook path to `nexora-leads`
- [ ] Keep Northstar workflow and its `northstar-leads` path unchanged
- [ ] Configure a separate Google Sheets spreadsheet/tab for Nexora
- [ ] Verify Gemini node uses the intended model and has a timeout/error path
- [ ] Configure Gmail notification recipient and subject
- [ ] Activate workflow and copy its production webhook URL
- [ ] Confirm local n8n and Cloudflare tunnel availability; temporary tunnel URLs change after restart

## Website/Vercel configuration
- [ ] Set `BLOB_READ_WRITE_TOKEN` in the Nexora Vercel project
- [ ] Set `NEXORA_N8N_WEBHOOK_URL` to the verified production webhook URL
- [ ] Set exact `ALLOWED_ORIGIN` for the production website
- [ ] Redeploy after environment changes
- [ ] Verify private record is saved before downstream forwarding

## End-to-end tests
- [ ] Submit a synthetic valid enquiry from the public website
- [ ] Confirm success acknowledgement only after durable storage
- [ ] Confirm private record exists
- [ ] Confirm n8n execution succeeds
- [ ] Confirm row appears in Nexora sheet, not Northstar sheet
- [ ] Confirm Gmail notification arrives
- [ ] Simulate n8n unavailable; confirm lead remains stored
- [ ] Check duplicate submissions and invalid payloads

## Current state
The duplicate workflow was reported as created by the user. Its webhook path, destination sheet, activation, public webhook URL and full website-to-workflow test have not yet been independently verified. This checklist intentionally does not claim those steps are done.