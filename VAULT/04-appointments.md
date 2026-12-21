# 04 — Appointment Coordinator

**Outcome:** Coordinate appointments using actual connected-calendar availability.

**Flow:** Collect requested window and timezone → check calendar → offer only returned slots → obtain confirmation → create event → send confirmation/reminders → update CRM.

**Guardrails:** Never invent availability. Confirm timezone, duration, attendees and consent. Prevent duplicate events; support reschedule/cancel.

**KPIs:** request-to-book rate, no-show rate, scheduling errors.

**QA:** available/unavailable slot, timezone boundary, duplicate request, calendar outage, cancellation.