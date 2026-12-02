'use client';

import { useEffect } from 'react';
import { trackCall } from '@/lib/track';

// Global listener: any click on a tel: link anywhere on the site fires a
// GA4 call_click event with the page it happened on. No-op without GA4.
export function TrackCalls() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="tel:"]');
      if (a) trackCall(window.location.pathname);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
