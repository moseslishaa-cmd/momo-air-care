import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';

// Lead delivery, in order of preference:
// 1. Resend (RESEND_API_KEY env): first-class email straight from our server.
//    NOTE: with the sandbox sender (onboarding@resend.dev) Resend only delivers
//    to the email the Resend account was created with, so sign up with the
//    NOTIFY address below.
// 2. FormSubmit (legacy): put behind Cloudflare bot protection in Dec 2026, so
//    it usually fails now; kept as a bounded-timeout attempt + client fallback.
const NOTIFY_EMAIL = process.env.LEAD_NOTIFY_EMAIL || 'momoaircare@gmail.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';

function leadHtml(payload: Record<string, string>): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rows = Object.entries(payload)
    .filter(([k]) => !k.startsWith('_'))
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #eee;font-weight:bold;text-transform:capitalize">${esc(k.replace(/_/g, ' '))}</td><td style="padding:6px 12px;border:1px solid #eee">${esc(v)}</td></tr>`,
    )
    .join('');
  return `<h2 style="font-family:Arial,sans-serif">New MOMO Air Care lead</h2><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows}</table>`;
}

async function sendViaResend(payload: Record<string, string>): Promise<boolean> {
  if (!RESEND_API_KEY) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: '(MOMO) NEW JOB ! <newjob@momoaircare.com>',
        to: [NOTIFY_EMAIL],
        subject: payload._subject || 'New MOMO Air Care Lead',
        html: leadHtml(payload),
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Confirmation email to the customer, sent right after their booking request.
// Best-effort: a failure here never affects the booking itself.
async function sendCustomerConfirmation(payload: Record<string, string>): Promise<void> {
  if (!RESEND_API_KEY || !payload.email) return;
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const firstName = esc((payload.name || '').split(' ')[0] || 'there');
  const rows = [
    ['Service', payload.service],
    ['Day', payload.preferred_date],
    ['Time', payload.time_window],
    ['Address', [payload.address, payload.city, payload.zip].filter(Boolean).join(', ')],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 14px;color:#777;font-size:13px;white-space:nowrap">${k}</td><td style="padding:8px 14px;color:#111;font-size:14px;font-weight:bold">${esc(v as string)}</td></tr>`,
    )
    .join('');
  const html = `
<div style="margin:0;padding:0;background:#f6f6f3">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f6f3;padding:24px 0">
<tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif">
  <tr><td style="background:#FFD400;padding:26px 32px;text-align:center">
    <div style="font-size:26px;font-weight:900;color:#111;letter-spacing:0.5px">Thank You for Choosing Us, ${firstName}!</div>
    <div style="font-size:14px;color:#111;margin-top:6px">Your booking request just landed safely in our hands.</div>
  </td></tr>
  <tr><td style="padding:28px 32px 10px">
    <p style="margin:0 0 14px;font-size:15px;color:#333;line-height:1.7">
      We know you have options, and you picked us. That means a lot!
      Here is what we received:
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAFAF7;border:1px solid #eeeeea;border-radius:12px">${rows}</table>
    <p style="margin:18px 0 0;font-size:15px;color:#333;line-height:1.7"><b>What happens next?</b></p>
    <p style="margin:8px 0 0;font-size:14px;color:#555;line-height:1.8">
      1. Our team gives you a quick call to confirm your visit.<br>
      2. A friendly, background-checked technician arrives on time.<br>
      3. You breathe easier. Literally.
    </p>
    <p style="margin:18px 0 0;font-size:14px;color:#555;line-height:1.7">
      Need anything in the meantime? Just reply to this email or give us a ring. A real human answers.
    </p>
  </td></tr>
  <tr><td style="padding:24px 32px 28px;border-top:1px solid #f0f0ed;text-align:center">
    <img src="https://momoaircare.com/logo-nav.png" width="150" alt="MOMO Air Care" style="display:inline-block;border:0;max-width:150px;height:auto">
    <div style="margin-top:12px;font-size:15px">
      <a href="tel:+18002602626" style="color:#111;font-weight:bold;text-decoration:none">+1 (800) 260-2626</a>
    </div>
    <div style="margin-top:4px;font-size:13px">
      <a href="mailto:info@momoaircare.com" style="color:#8f7300;text-decoration:none">info@momoaircare.com</a>
    </div>
    <div style="margin-top:4px;font-size:12px;color:#999">MOMO Air Care · Proudly serving North &amp; Central New Jersey</div>
  </td></tr>
</table>
</td></tr>
</table>
</div>`;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'MOMO Air Care <info@momoaircare.com>',
        to: [payload.email],
        reply_to: ['info@momoaircare.com'],
        subject: 'Thank you for choosing MOMO Air Care! We got your request',
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    // never let the thank-you email break the booking
  }
}

// --- Simple in-memory rate limiter (per serverless instance, best-effort) ---
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (arr.length >= MAX_PER_WINDOW) {
    hits.set(ip, arr);
    return true;
  }
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

const clean = (v: unknown, max = 300): string =>
  typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : '';

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please call us instead.' },
        { status: 429 },
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot — real users never fill this hidden field.
    if (clean(body.company)) {
      // Pretend success so bots learn nothing.
      return NextResponse.json({ ok: true });
    }

    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: 'Please enter your name.' }, { status: 400 });
    }
    if (phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ ok: false, error: 'Please enter a valid phone number.' }, { status: 400 });
    }
    const email = clean(body.email, 160);
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }
    // A booking must always carry an address, a day, and a time window.
    if (clean(body.address, 160).length < 5) {
      return NextResponse.json({ ok: false, error: 'Please enter your service address.' }, { status: 400 });
    }
    if (clean(body.preferred_date, 60).length < 3) {
      return NextResponse.json({ ok: false, error: 'Please pick a preferred day.' }, { status: 400 });
    }
    if (clean(body.time_window, 40).length < 3) {
      return NextResponse.json({ ok: false, error: 'Please pick a time window.' }, { status: 400 });
    }

    const sourcePage = clean(body.page, 120) || 'site';
    const payload: Record<string, string> = {
      _subject: 'NEW JOB',
      _template: 'table',
      name,
      phone,
      page: sourcePage,
    };

    const optional: Array<[string, number]> = [
      ['email', 160], ['address', 200], ['city', 80], ['zip', 20],
      ['service', 200], ['property_type', 60],
      ['preferred_date', 40], ['time_window', 40],
      ['vents', 20], ['returns', 20], ['furnace_location', 80], ['property_size', 40],
      ['dryer_location', 80], ['exterior_vent_location', 80], ['vent_length', 40], ['dryer_problem', 200],
      ['message', 1500], ['page', 120],
    ];
    for (const [key, max] of optional) {
      const v = clean(body[key], max);
      if (v) payload[key] = v;
    }

    // Durable capture FIRST: store the lead in our own Vercel Blob storage so a
    // broken email provider can never lose a customer. The /leads page lists these.
    let stored = false;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        await put(`leads/${id}.json`, JSON.stringify({ ...payload, received_at: new Date().toISOString() }), {
          access: 'public',
          contentType: 'application/json',
          addRandomSuffix: true,
        });
        stored = true;
      } catch (err) {
        console.error('[quote] blob store failed', err);
      }
    }

    // Email delivery is best-effort on top of storage.
    // Preferred path: Resend (works from datacenter IPs, no bot challenges).
    if (await sendViaResend(payload)) {
      console.log('[quote] lead delivered via resend', { city: payload.city || '-', service: payload.service || '-' });
      await sendCustomerConfirmation(payload);
      return NextResponse.json({ ok: true });
    }

    // Legacy path: FormSubmit, bounded so the request can never hang.
    let success = false;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: 'https://momoaircare.com',
          Referer: 'https://momoaircare.com/',
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      });
      const json = await res.json().catch(() => null);
      success = !!json && (json.success === true || json.success === 'true');
    } catch {
      success = false;
    }

    if (stored && !success) {
      // The lead is safely captured in our own storage; that IS a successful
      // booking request even when every email provider is down.
      console.log('[quote] lead stored (email pending transport)', { city: payload.city || '-', service: payload.service || '-' });
      await sendCustomerConfirmation(payload);
      return NextResponse.json({ ok: true });
    }

    if (!success) {
      console.error('[quote] upstream delivery failed (no resend key, formsubmit blocked/timeout)');
      // Validation passed but upstream delivery failed (e.g. datacenter IP blocked).
      // Tell the client it may deliver directly from the browser instead.
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          payload,
          error: 'Something went wrong. Please call us at 1-800-260-2626.',
        },
        { status: 502 },
      );
    }

    console.log('[quote] lead delivered', { city: payload.city || '-', service: payload.service || '-' });
    await sendCustomerConfirmation(payload);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[quote] error', err);
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please call us at 1-800-260-2626.' },
      { status: 500 },
    );
  }
}
