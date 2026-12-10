import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, isSpam, rateLimited, handleEnquiry, composeEmail, parseBody, originAllowed } from '../../lib/enquiry.mjs';

const good = { name: 'Asha Rao', email: 'asha@example.com', message: 'Relay testing for 132 kV bay', service: 'protection-relay-testing' };
const NOW = 1_800_000_000_000;

test('validate accepts a good enquiry and normalises unknown services', () => {
  assert.deepEqual(validate(good).errors, {});
  assert.equal(validate({ ...good, service: 'made-up' }).data.service, 'other');
});
test('validate reports field errors', () => {
  const { errors } = validate({ name: 'A', email: 'nope', phone: 'abc', message: 'short' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name', 'phone']);
});
test('validate strips control characters and header-style newlines from single-line fields', () => {
  const { data } = validate({ ...good, name: 'Asha\r\nBcc: x@y.com\u0007' });
  assert.ok(!/[\r\n\u0007]/.test(data.name));
});
test('isSpam: honeypot and too-fast submissions', () => {
  assert.equal(isSpam({ website: 'x' }, NOW), true);
  assert.equal(isSpam({ t: String(NOW - 500) }, NOW), true);
  assert.equal(isSpam({ t: String(NOW - 60_000) }, NOW), false);
});
test('rateLimited allows 5 per window per IP', () => {
  const r = [...Array(6)].map((_, i) => rateLimited('10.0.0.9', NOW + i));
  assert.deepEqual(r, [false, false, false, false, false, true]);
  assert.equal(rateLimited('10.0.0.9', NOW + 11 * 60 * 1000), false);
});
test('handleEnquiry sends to the company email with reply-to set', async () => {
  let sent;
  const r = await handleEnquiry(good, { ip: 'a', now: NOW, env: { RESEND_API_KEY: 'k', ENQUIRY_FROM: 'SPS <e@spsserviceshyd.in>' }, send: async (p) => { sent = p; } });
  assert.equal(r.status, 200);
  assert.deepEqual(sent.to, ['spsserviceshyd@gmail.com']);
  assert.equal(sent.replyTo, 'asha@example.com');
  assert.match(sent.subject, /Protection Relay Testing/);
});
test('handleEnquiry: not configured -> 503, provider failure -> 502, invalid -> 422', async () => {
  assert.equal((await handleEnquiry(good, { ip: 'b', now: NOW, env: {}, send: async () => {} })).status, 503);
  assert.equal((await handleEnquiry(good, { ip: 'c', now: NOW, env: { RESEND_API_KEY: 'k', ENQUIRY_FROM: 'f' }, send: async () => { throw new Error('x'); } })).status, 502);
  assert.equal((await handleEnquiry({ name: '' }, { ip: 'd', now: NOW, env: {}, send: async () => {} })).status, 422);
});
test('composeEmail escapes HTML', () => {
  assert.ok(!composeEmail({ ...validate({ ...good, message: '<script>alert(1)</script> please' }).data }).html.includes('<script>'));
});
test('parseBody and originAllowed', () => {
  assert.equal(parseBody('{bad', 'application/json'), null);
  assert.equal(parseBody('name=A%20B', 'application/x-www-form-urlencoded').name, 'A B');
  assert.equal(originAllowed('https://spsserviceshyd.in', 'x'), true);
  assert.equal(originAllowed('https://evil.example', 'spsserviceshyd.in'), false);
  assert.equal(originAllowed(undefined, 'x'), true);
});
