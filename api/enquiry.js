// Vercel Function: POST /api/enquiry
// JSON requests (from the enhanced form) get JSON back; plain form posts (no JS)
// are redirected to /contact/thank-you/ or /contact/error/.
import { Resend } from 'resend';
import { metric } from '@vercel/functions';
import { handleEnquiry, parseBody, originAllowed } from '../lib/enquiry.mjs';

let resend;
async function send(payload) {
  resend ??= new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send(payload);
  if (error) throw new Error(`${error.name || 'resend_error'}: ${error.message || ''}`);
}

export async function POST(request) {
  const startedAt = performance.now();
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const host = request.headers.get('host') || '';
  if (!originAllowed(request.headers.get('origin'), host)) {
    metric('enquiry.submissions', 1, { outcome: 'forbidden_origin' });
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }
  const text = await request.text();
  if (text.length > 20000) return Response.json({ ok: false, error: 'too_large' }, { status: 413 });
  const raw = parseBody(text, request.headers.get('content-type') || '');
  if (!raw) return Response.json({ ok: false, error: 'bad_request' }, { status: 400 });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const result = await handleEnquiry(raw, { ip, send });
  metric('enquiry.submissions', 1, { outcome: result.outcome });
  if (result.outcome === 'sent' || result.outcome === 'delivery_failed') metric('enquiry.delivery_ms', performance.now() - startedAt, { outcome: result.outcome });

  if (wantsJson) return Response.json(result.body, { status: result.status, headers: { 'Cache-Control': 'no-store' } });
  const to = result.body.ok ? '/contact/thank-you/' : '/contact/error/';
  return new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store' } });
}

export function GET() {
  return Response.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
