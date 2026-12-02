// Lead delivery used by the homepage booking wizard.
// Path: try /api/quote (validation + rate limiting on the server). FormSubmit
// rejects Vercel datacenter IPs, so on fallback the browser posts the
// server-validated payload directly, see AI_HANDOFF.md "Lead Delivery".
import { trackLead } from '@/lib/track';

export async function submitLead(
  payload: Record<string, unknown>,
): Promise<{ ok: boolean; error?: string }> {
  const done = () => {
    trackLead(String(payload.page || 'unknown'));
    return { ok: true as const };
  };
  try {
    const res = await fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.ok) return done();
    if (json?.fallback && json?.payload) {
      const direct = await fetch('https://formsubmit.co/ajax/moses.lishaa@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(json.payload),
        signal: AbortSignal.timeout(8000),
      });
      const dj = await direct.json().catch(() => null);
      if (dj && (dj.success === true || dj.success === 'true')) return done();
      return { ok: false };
    }
    return { ok: false, error: typeof json?.error === 'string' ? json.error : undefined };
  } catch {
    return { ok: false };
  }
}
