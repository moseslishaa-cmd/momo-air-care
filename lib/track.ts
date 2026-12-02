// Lightweight GA4 event helpers. Safe no-ops until NEXT_PUBLIC_GA4_ID is set
// (window.gtag then exists via the loader in app/layout.tsx).

type GtagFn = (...args: unknown[]) => void;

function gtag(): GtagFn | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { gtag?: GtagFn };
  return typeof w.gtag === 'function' ? w.gtag : null;
}

/** A quote/booking form was successfully submitted. */
export function trackLead(page: string) {
  gtag()?.('event', 'generate_lead', { lead_source_page: page });
}

/** A tel: link was clicked. */
export function trackCall(location: string) {
  gtag()?.('event', 'call_click', { click_location: location });
}
