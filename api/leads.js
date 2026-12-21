import { put } from '@vercel/blob';
import { randomUUID, createHash } from 'node:crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Origin not allowed.' });
    } catch {
      return res.status(403).json({ error: 'Invalid origin.' });
    }
  }

  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { return res.status(400).json({ error: 'Invalid submission.' }); }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'Invalid submission.' });
  if (typeof data.website === 'string' && data.website.trim()) return res.status(200).json({ ok: true });

  const clean = (value, max) => typeof value === 'string'
    ? value.trim().replace(/[\\u0000-\\u001f\\u007f]/g, '').slice(0, max)
    : '';
  const name = clean(data.name, 80);
  const email = clean(data.email, 254).toLowerCase();
  const company = clean(data.company, 120);
  const service = clean(data.service, 80);
  const message = clean(data.message, 3000);

  if (name.length < 2 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || !service || message.length < 10) {
    return res.status(400).json({ error: 'Please check the required fields.' });
  }
  if (data.consent !== 'on' && data.consent !== true) return res.status(400).json({ error: 'Please confirm consent.' });
  if (Buffer.byteLength(JSON.stringify(data), 'utf8') > 12000) return res.status(413).json({ error: 'Submission too large.' });

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return res.status(503).json({ error: 'Secure enquiry storage is not configured. Please email vgsingh09@gmail.com.' });

  const forwardedFor = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const lead = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    name, email, company, service, message,
    consent: true,
    source: 'nexora-ai-website',
    ipDigest: forwardedFor ? createHash('sha256').update(forwardedFor + token.slice(0, 12)).digest('hex') : null,
    status: 'new'
  };

  try {
    // Save first: a downstream n8n outage must never discard a website enquiry.
    await put(`private-leads/${lead.receivedAt.slice(0, 10)}/${lead.id}.json`, JSON.stringify(lead), {
      access: 'private',
      addRandomSuffix: false,
      contentType: 'application/json',
      token
    });
  } catch {
    return res.status(500).json({ error: 'We could not securely save this enquiry. Please retry or email vgsingh09@gmail.com.' });
  }

  let automation = 'not_configured';
  const webhookUrl = process.env.NEXORA_N8N_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhook = new URL(webhookUrl);
      if (webhook.protocol !== 'https:') throw new Error('Webhook must use HTTPS');
      const response = await fetch(webhook.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(4500)
      });
      automation = response.ok ? 'forwarded' : 'pending';
    } catch {
      automation = 'pending';
    }
  }

  return res.status(201).json({ ok: true, id: lead.id, automation });
}
