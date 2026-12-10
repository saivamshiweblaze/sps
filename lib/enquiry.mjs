// Enquiry handling shared by the Vercel Function (api/enquiry.js) and the local
// preview server (src/serve.mjs). Validates input, filters spam, rate-limits per IP
// and delivers the enquiry by email through Resend.
//
// Environment (see docs/deployment.md):
//   RESEND_API_KEY   provisioned by the Resend integration on Vercel (required to send)
//   ENQUIRY_FROM     verified sender, e.g. "SPS Website <enquiries@spsserviceshyd.in>"
//   ENQUIRY_TO       recipient; defaults to the primary company email
//   ENQUIRY_DRY_RUN  "1" = validate and log only (local testing); never set in production
import { published } from '../src/data/services.mjs';
import { contact } from '../src/data/site.mjs';

const SERVICES = new Map([...published.map((s) => [s.slug, s.name]), ['other', 'Other / not sure'], ['', 'Not specified']]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;
const MIN_FILL_MS = 3000;

const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v) => v.replace(/\s+/g, ' ');

export function validate(raw) {
  const d = {
    name: oneLine(clean(raw.name, 120)),
    company: oneLine(clean(raw.company, 160)),
    email: oneLine(clean(raw.email, 160)),
    phone: oneLine(clean(raw.phone, 20)),
    service: oneLine(clean(raw.service, 80)),
    site: oneLine(clean(raw.site, 160)),
    message: clean(raw.message, 4000),
  };
  const errors = {};
  if (d.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(d.email)) errors.email = 'Please enter a valid email address, for example name@company.com.';
  if (d.phone && !PHONE_RE.test(d.phone)) errors.phone = 'Please enter a valid phone number, or leave it blank.';
  if (d.message.length < 10) errors.message = 'Please describe your requirement (at least 10 characters).';
  if (!SERVICES.has(d.service)) d.service = 'other';
  return { data: d, errors };
}

/** Spam heuristics: honeypot filled, or submitted faster than a person can type. */
export function isSpam(raw, now = Date.now()) {
  if (clean(raw.website, 200)) return true;
  const t = Number(raw.t);
  if (Number.isFinite(t) && t > 0 && now - t < MIN_FILL_MS) return true;
  return false;
}

// Per-instance sliding window. Fluid Compute reuses instances, so this catches bursts;
// a Vercel Firewall rate-limit rule on /api/enquiry is the durable layer (docs/deployment.md).
const hits = new Map();
export function rateLimited(ip, now = Date.now(), limit = 5, windowMs = 10 * 60 * 1000) {
  if (!ip) return false;
  const list = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function composeEmail(d) {
  const serviceName = SERVICES.get(d.service) || 'Other / not sure';
  const rows = [
    ['Name', d.name],
    ['Company', d.company || '—'],
    ['Email', d.email],
    ['Phone', d.phone || '—'],
    ['Service', serviceName],
    ['Site location', d.site || '—'],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nRequirement:\n${d.message}\n\n— Sent from the enquiry form on spsserviceshyd.in`;
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#5f6761;vertical-align:top">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;margin-top:16px">${esc(d.message)}</p><p style="font-family:Arial,sans-serif;font-size:12px;color:#5f6761">Sent from the enquiry form on spsserviceshyd.in. Reply to this email to answer ${esc(d.name)} directly.</p>`;
  return { subject: `Website enquiry: ${serviceName} — ${d.name}`.slice(0, 180), text, html };
}

/**
 * Handle one submission. Returns { status, body } where body is a JSON-able object.
 * deps.send(payload) delivers the email (injected so the logic is testable).
 */
export async function handleEnquiry(raw, { ip = '', env = process.env, send, now = Date.now() } = {}) {
  if (isSpam(raw, now)) return { status: 200, body: { ok: true }, outcome: 'spam' }; // silent drop
  if (rateLimited(ip, now)) return { status: 429, body: { ok: false, error: 'rate_limited' }, outcome: 'rate_limited' };
  const { data, errors } = validate(raw);
  if (Object.keys(errors).length) return { status: 422, body: { ok: false, errors }, outcome: 'invalid' };

  const mail = composeEmail(data);
  const to = env.ENQUIRY_TO || contact.email.display;
  if (env.ENQUIRY_DRY_RUN === '1') {
    console.log('[enquiry dry-run]', JSON.stringify({ to, subject: mail.subject }));
    return { status: 200, body: { ok: true, dryRun: true }, outcome: 'dry_run' };
  }
  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM) {
    console.error('[enquiry] not configured: RESEND_API_KEY and ENQUIRY_FROM are required');
    return { status: 503, body: { ok: false, error: 'not_configured' }, outcome: 'not_configured' };
  }
  try {
    await send({ from: env.ENQUIRY_FROM, to: [to], replyTo: data.email, subject: mail.subject, text: mail.text, html: mail.html });
    return { status: 200, body: { ok: true }, outcome: 'sent' };
  } catch (err) {
    console.error('[enquiry] delivery failed', err?.message || err);
    return { status: 502, body: { ok: false, error: 'delivery_failed' }, outcome: 'delivery_failed' };
  }
}

/** Parse a JSON or urlencoded body into a plain object. */
export function parseBody(text, contentType = '') {
  if (contentType.includes('application/json')) {
    try { const o = JSON.parse(text || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return null; }
  }
  return Object.fromEntries(new URLSearchParams(text || ''));
}

/** Allow same-site posts only (plus local preview). Missing Origin (old browsers) is allowed. */
export function originAllowed(origin, host) {
  if (!origin) return true;
  try {
    const o = new URL(origin);
    return o.host === host || ['spsserviceshyd.in', 'www.spsserviceshyd.in'].includes(o.host) || o.hostname === 'localhost' || o.host.endsWith('.vercel.app');
  } catch { return false; }
}
