'use client';

import { useEffect, useState } from 'react';
import { useIsMobile } from './useIsMobile';

const YELLOW = '#FFD400';

// Mobile-only sticky bottom action bar: Call + Quote.
export function StickyBar() {
  const isMobile = useIsMobile();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!isMobile) return null;

  return (
    <div style={{
      position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 6000,
      transform: visible ? 'translateY(0)' : 'translateY(110%)',
      transition: 'transform 0.3s ease',
      background: 'rgba(12,12,12,0.94)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      borderTop: '1px solid rgba(255,212,0,0.35)',
      padding: '10px 14px calc(10px + env(safe-area-inset-bottom))',
      display: 'flex', gap: '10px',
    }}>
      <a href="tel:+18002602626" className="btn-ripple" style={{
        flex: 1.25, textAlign: 'center', textDecoration: 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
        fontFamily: "var(--font-oswald), sans-serif", fontWeight: 700, fontSize: '0.98rem',
        letterSpacing: '0.04em', textTransform: 'uppercase',
        background: YELLOW, color: '#111', borderRadius: '11px', padding: '14px 6px',
        boxShadow: '0 6px 20px rgba(255,212,0,0.4)', whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums',
      }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        1-800-260-2626
      </a>
      <a href="#quote" className="btn-ripple" style={{
        flex: 1, textAlign: 'center', textDecoration: 'none',
        fontFamily: "var(--font-oswald), sans-serif", fontWeight: 700, fontSize: '0.9rem',
        letterSpacing: '0.07em', textTransform: 'uppercase',
        background: 'transparent', color: '#fff', borderRadius: '11px', padding: '14px 8px',
        border: '1.5px solid rgba(255,255,255,0.4)',
      }}>
        Book Now
      </a>
    </div>
  );
}
