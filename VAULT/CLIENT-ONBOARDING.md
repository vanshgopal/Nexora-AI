# Client Onboarding & QA Checklist

## Discovery
- [ ] Business owner, workflow owner and escalation contact identified
- [ ] Current process and baseline documented
- [ ] Success metric and reporting period agreed
- [ ] Data types, jurisdiction, retention and consent reviewed
- [ ] Human approval and exception paths agreed

## Access and security
- [ ] Client-owned accounts preferred
- [ ] Least-privilege access granted
- [ ] Secrets stored in platform environment/secret manager
- [ ] Test and production separated
- [ ] Webhook authentication, origin checks and rate limits configured
- [ ] Retention/deletion owner and schedule documented

## Build and test
- [ ] Happy path passes
- [ ] Invalid/missing inputs rejected safely
- [ ] Duplicate/replayed events handled
- [ ] Timeout, outage and retry behavior tested
- [ ] Human handoff tested
- [ ] Logs avoid secrets and unnecessary personal data
- [ ] Client approves outbound templates

## Handover
- [ ] Workflow diagram and configuration inventory supplied
- [ ] Credentials remain client-controlled
- [ ] Runbook, training and support window agreed
- [ ] Rollback and incident contact documented
- [ ] Baseline and first review date recorded

## Go-live
- [ ] Client approves production activation
- [ ] Privacy notice and terms reviewed
- [ ] Monitoring and alert recipient verified
- [ ] End-to-end production test recorded
- [ ] Known limitations documented