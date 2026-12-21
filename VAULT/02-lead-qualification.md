# 02 — AI Lead Qualification

**Outcome:** Turn free-text enquiries into a consistent triage summary for a human.

**Trigger:** New lead saved.

**Flow:** Retrieve lead → minimize/redact unnecessary personal data → classify service fit, intent and urgency → store structured result → alert owner.

**Output:** summary; service_fit (high/medium/low/unknown); urgency (urgent/normal/low); missing_information; suggested_next_step; confidence.

**Guardrails:** Never automatically reject a person based only on a model score. Do not infer protected traits. Low confidence routes to manual review.

**KPIs:** triage time, reviewer override rate, qualified-to-consultation conversion.

**QA:** strong-fit, out-of-scope, ambiguous, empty, prompt injection, model timeout.