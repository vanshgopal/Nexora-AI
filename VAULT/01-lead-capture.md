# 01 — Lead Capture & Routing

**Outcome:** Every valid enquiry is validated, durably recorded and routed to the correct owner.

**Trigger:** Website form, landing-page form or authenticated webhook.

**Inputs:** name, email, service interest, message, source, consent/notice acknowledgement if applicable, honeypot.

**Flow:** Validate method and schema → reject spam/invalid data → persist lead → forward to CRM/n8n → notify owner → return acknowledgement.

**Failure policy:** A storage failure returns a clear error. A downstream automation or notification failure must not erase a saved lead; mark forwarding pending and retry.

**Owner action:** Review new lead, assign owner, set next action and update status.

**KPIs:** valid submissions, first-response time, duplicate rate, routing failure rate.

**QA:** valid submission; missing name; malformed email; oversized message; honeypot filled; storage unavailable; n8n unavailable; duplicate/replayed request.

**Client setup:** form fields, destination CRM/sheet, notification recipients, retention period, allowed origins, consent text and escalation owner.