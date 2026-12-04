'use client';

import { useState } from 'react';
import { Reveal } from './Reveal';
import { useIsMobile } from './useIsMobile';
import { SITE } from '@/lib/site';

const YELLOW = '#FFD400';

const BADGES = [
  { icon: '★', text: '5-Star Rated' },
  { icon: '✓', text: 'Licensed & Insured' },
  { icon: '✓', text: 'Satisfaction Guaranteed' },
  { icon: '✓', text: 'Same-Week Service' },
];

// North & Central New Jersey ZIP ranges MOMO serves (07xxx, 085-089xx).
const SERVED_ZIP = /^0(?:7\d{3}|8[5-9]\d{2})$/;

function ZipChecker({ isMobile }: { isMobile: boolean }) {
  const [zip, setZip] = useState('');
  const [state, setState] = useState<'idle' | 'yes' | 'maybe'>('idle');

  const check = () => {
    if (SERVED_ZIP.test(zip.trim())) {
      setState('yes');
    } else {
      setState('maybe');
    }
  };

  return (
    <div>
      <div style={{
        display: 'flex', gap: '8px', maxWidth: '380px',
        background: '#fff', borderRadius: '12px', padding: '6px',
        border: '1.5px solid #e2e2dc', boxShadow: '0 8px 28px rgba(0,0,0,0.08)',
      }}>
        <input
          inputMode="numeric"
          maxLength={5}
          placeholder="Enter ZIP code"
          aria-label="Enter your ZIP code to check service availability"
          value={zip}
          onChange={(e) => { setZip(e.target.value.replace(/\D/g, '')); setState('idle'); }}
          onKeyDown={(e) => { if (e.key === 'Enter') check(); }}
          style={{
            flex: 1, minWidth: 0, border: 'none', outline: 'none',
            fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', fontWeight: 600,
            color: '#111', padding: '10px 12px', background: 'transparent', letterSpacing: '0.06em',
          }}
        />
        <button
          onClick={check}
          className="btn-ripple"
          style={{
            fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
            letterSpacing: '0.08em', textTransform: 'uppercase',
            background: '#111', color: YELLOW, border: 'none', cursor: 'pointer',
            padding: '12px 18px', borderRadius: '9px', whiteSpace: 'nowrap',
          }}
        >
          Check Area
        </button>
      </div>
      {state === 'yes' && (
        <p style={{ margin: '10px 2px 0', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.85rem', fontWeight: 700, color: '#1e6b2e' }}>
          ✓ Great news, we serve your area! <a href="#quote" style={{ color: '#1e6b2e', textDecoration: 'underline' }}>Book below</a> or call {SITE.phoneDisplay}.
        </p>
      )}
      {state === 'maybe' && (
        <p style={{ margin: '10px 2px 0', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.85rem', fontWeight: 600, color: '#555' }}>
          We may still reach you, call <a href={SITE.phoneHref} style={{ color: '#8f7300', fontWeight: 800 }}>{SITE.phoneDisplay}</a> and we&apos;ll check.
        </p>
      )}
    </div>
  );
}

export function Hero() {
  const isMobile = useIsMobile(1024);

  return (
    <section style={{ position: 'relative', background: '#fff', overflow: 'hidden' }}>
      {/* Full-bleed calming photo */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/hero-family.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: isMobile ? '72% center' : 'center right',
      }} />
      {/* Legibility wash, soft white fading to reveal the family on the right */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: isMobile
          ? 'linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.86) 46%, rgba(255,255,255,0.25) 100%)'
          : 'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 34%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 78%)',
      }} />
      {/* Bottom fade: the photo melts into the warm tone the results section
          starts with, instead of a hard cut to white. */}
      <div aria-hidden="true" style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        height: isMobile ? '130px' : '150px', pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(251,248,241,0) 0%, rgba(251,248,241,0.55) 55%, #FBF8F1 100%)',
      }} />

      <div style={{
        position: 'relative', maxWidth: '1200px', margin: '0 auto',
        padding: isMobile ? '44px 20px 210px' : '96px 24px 110px',
      }}>
        <div style={{ maxWidth: isMobile ? '100%' : '540px' }}>
          <Reveal>
            <a href="#deal" aria-label="$179 whole-home duct cleaning deal, see details" style={{
              display: 'inline-flex', alignItems: 'center', gap: '14px',
              background: '#111', borderRadius: '16px', textDecoration: 'none',
              padding: '12px 20px 12px 16px', marginBottom: '18px',
              border: '2px solid #FFD400',
              boxShadow: '0 12px 32px rgba(0,0,0,0.28)',
            }}>
              <span style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700,
                fontSize: isMobile ? '1.7rem' : '2rem', lineHeight: 1, color: YELLOW,
              }}>
                $179
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: isMobile ? '0.74rem' : '0.82rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', lineHeight: 1.2 }}>
                  Whole-Home Duct Cleaning
                </span>
                <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: isMobile ? '0.68rem' : '0.72rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.3 }}>
                  Every duct, photo proof. See the deal <span aria-hidden="true" style={{ color: YELLOW }}>→</span>
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 style={{
              fontFamily: 'var(--font-fraunces), serif', fontWeight: 900,
              fontSize: isMobile ? 'clamp(2.3rem, 10vw, 3rem)' : 'clamp(3rem, 4.6vw, 4.1rem)',
              lineHeight: 1.05, color: '#0e0e0e', margin: '0 0 16px',
            }}>
              The MOMO Standard<span style={{ color: YELLOW }}>.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p style={{
              fontFamily: 'var(--font-inter), sans-serif', fontSize: isMobile ? '0.85rem' : '0.92rem',
              color: '#111', lineHeight: 1.7, maxWidth: '470px', margin: '0 0 10px', fontWeight: 700,
            }}>
              Air Ducts • HVAC • Furnaces • Dryer Vents • Repairs • Installations
            </p>
            <p style={{
              fontFamily: 'var(--font-inter), sans-serif', fontSize: isMobile ? '0.97rem' : '1.05rem',
              color: '#3d3d3a', lineHeight: 1.75, maxWidth: '470px', margin: '0 0 22px', fontWeight: 500,
            }}>
              Professional cleaning, repairs, replacements, and installations backed by licensed
              technicians, commercial grade equipment, and exceptional customer service.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <a href="#quote" className="btn-ripple" style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1rem',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: YELLOW, color: '#111', textDecoration: 'none',
                padding: '16px 30px', borderRadius: '12px',
                boxShadow: '0 10px 30px rgba(255,212,0,0.5)',
                flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
              }}>
                Schedule Now
              </a>
              <a href={SITE.phoneHref} className="btn-ripple" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '11px',
                background: '#111', textDecoration: 'none',
                padding: '11px 26px 11px 14px', borderRadius: '12px',
                flex: isMobile ? '1 1 100%' : 'none',
                boxShadow: '0 10px 30px rgba(0,0,0,0.22)',
              }}>
                <span aria-hidden="true" style={{
                  width: '34px', height: '34px', borderRadius: '50%', background: YELLOW,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1 }}>
                  <span style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 600, fontSize: '0.58rem',
                    letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)', marginBottom: '3px',
                  }}>
                    Call Now
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.14rem',
                    letterSpacing: '0.06em', color: YELLOW, fontVariantNumeric: 'tabular-nums',
                  }}>
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ZipChecker isMobile={isMobile} />
          </Reveal>

          <Reveal delay={0.3}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '22px' }}>
              {BADGES.map((b) => (
                <div key={b.text} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(6px)',
                  border: '1px solid #e8e8e0',
                  borderRadius: '999px', padding: '7px 14px',
                }}>
                  <span style={{
                    width: '18px', height: '18px', borderRadius: '50%', background: YELLOW,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.62rem', color: '#111', fontWeight: 900,
                  }} aria-hidden="true">{b.icon}</span>
                  <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.7rem', color: '#333', letterSpacing: '0.03em' }}>
                    {b.text}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
