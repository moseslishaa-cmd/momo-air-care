'use client';

import { Reveal } from './Reveal';
import { useIsMobile } from './useIsMobile';
import { SITE, YELLOW } from '@/lib/site';
import { DEAL179 } from '@/lib/deal179';

const TRUST = ['Licensed & Insured', 'Photo proof of every duct', 'Same-week appointments'];

// The $179 deal "ad": a black billboard card sitting right under the homepage
// hero. Replaces the former /179 landing page per the owner's request.
export function Deal179Banner() {
  const isMobile = useIsMobile(1024);

  return (
    <section id="deal" style={{ background: '#fff', padding: isMobile ? '26px 16px 6px' : '36px 24px 8px' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Reveal>
          <div style={{
            position: 'relative', background: '#111', borderRadius: '24px',
            border: '2px solid #FFD400', overflow: 'hidden',
            boxShadow: '0 18px 44px rgba(0,0,0,0.22)',
          }}>
            <div style={{
              padding: isMobile ? '28px 22px 0' : '42px 46px',
              maxWidth: isMobile ? '100%' : 'calc(100% - 360px)',
            }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', background: YELLOW, borderRadius: '999px', padding: '6px 14px', marginBottom: '14px' }}>
                <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#111' }}>
                  {DEAL179.heroEyebrow}
                </span>
              </div>

              <h2 style={{
                fontFamily: 'var(--font-fraunces), serif', fontWeight: 900,
                fontSize: isMobile ? 'clamp(1.6rem, 7.4vw, 2.1rem)' : 'clamp(2rem, 3.4vw, 2.7rem)',
                lineHeight: 1.12, color: '#fff', margin: '0 0 12px',
              }}>
                {DEAL179.heroH1a}{' '}
                <span style={{ color: YELLOW, whiteSpace: 'nowrap' }}>{DEAL179.heroH1b}</span>
              </h2>

              <p style={{
                fontFamily: 'var(--font-inter), sans-serif', fontSize: isMobile ? '0.88rem' : '0.95rem',
                color: '#c9c9c4', lineHeight: 1.7, maxWidth: '560px', margin: '0 0 20px',
              }}>
                {DEAL179.heroSub}
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: isMobile ? '18px' : '20px' }}>
                <a href="#quote" className="btn-ripple" style={{
                  fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  background: YELLOW, color: '#111', textDecoration: 'none',
                  padding: '14px 26px', borderRadius: '11px',
                  boxShadow: '0 8px 24px rgba(255,212,0,0.35)',
                  flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                }}>
                  Book Now
                </a>
                <a href={SITE.phoneHref} className="btn-ripple" style={{
                  fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  background: 'transparent', color: '#fff', textDecoration: 'none',
                  padding: '14px 26px', borderRadius: '11px', border: '1.5px solid rgba(255,255,255,0.4)',
                  flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                }}>
                  Call {SITE.phoneDisplay}
                </a>
              </div>

              {/* Bottom row: trust chips, with MOMO cheering at the card's edge on phones */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', flex: 1, paddingBottom: isMobile ? '22px' : 0 }}>
                  {TRUST.map((t) => (
                    <span key={t} style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      border: '1px solid rgba(255,255,255,0.22)', borderRadius: '999px', padding: '6px 12px',
                    }}>
                      <span style={{
                        width: '15px', height: '15px', borderRadius: '50%', background: YELLOW, flexShrink: 0,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.52rem', color: '#111', fontWeight: 900,
                      }} aria-hidden="true">✓</span>
                      <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.66rem', color: '#e7e7e2', letterSpacing: '0.03em' }}>{t}</span>
                    </span>
                  ))}
                </div>
                {isMobile && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/momo-duct.webp"
                    alt="MOMO the giraffe mascot cleaning an air duct with a rotary brush"
                    width={156}
                    height={110}
                    loading="lazy"
                    style={{
                      width: '156px', maxWidth: '46%', height: 'auto', flexShrink: 0,
                      display: 'block', marginRight: '-8px',
                      filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.4))',
                    }}
                  />
                )}
              </div>
            </div>

            {/* Desktop: MOMO brushes out a duct at the right edge of the billboard */}
            {!isMobile && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src="/momo-duct.webp"
                alt="MOMO the giraffe mascot cleaning an air duct with a rotary brush"
                width={330}
                height={232}
                loading="lazy"
                style={{
                  position: 'absolute', right: '26px', bottom: 0, width: '330px', height: 'auto',
                  filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.45))',
                }}
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
