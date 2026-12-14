'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Reveal } from './Reveal';
import { useIsMobile } from './useIsMobile';
import { SITE, YELLOW } from '@/lib/site';
import { DEAL179 } from '@/lib/deal179';

const TRUST = ['Licensed & Insured', 'Photo proof of every duct', 'Same-week appointments'];

// Balloon cloud that covers the ad, then floats away. Fixed values (no
// Math.random) so server and client render the same thing.
// left/top are % of the card, drift is the horizontal travel while rising.
const BALLOONS = [
  { left: 0, top: 6, size: 150, dark: true, drift: -140, delay: 0.0 },
  { left: 9, top: 40, size: 130, dark: false, drift: -90, delay: 0.12 },
  { left: 17, top: 1, size: 140, dark: false, drift: -170, delay: 0.05 },
  { left: 25, top: 46, size: 150, dark: true, drift: 60, delay: 0.18 },
  { left: 32, top: 12, size: 125, dark: true, drift: -40, delay: 0.09 },
  { left: 40, top: 50, size: 140, dark: false, drift: 120, delay: 0.22 },
  { left: 47, top: 3, size: 155, dark: false, drift: 30, delay: 0.03 },
  { left: 54, top: 38, size: 125, dark: true, drift: -70, delay: 0.15 },
  { left: 62, top: 7, size: 145, dark: true, drift: 150, delay: 0.07 },
  { left: 69, top: 44, size: 135, dark: false, drift: 80, delay: 0.2 },
  { left: 77, top: 2, size: 150, dark: false, drift: -60, delay: 0.1 },
  { left: 85, top: 32, size: 140, dark: true, drift: 170, delay: 0.14 },
  { left: 4, top: 64, size: 120, dark: false, drift: -120, delay: 0.26 },
  { left: 21, top: 68, size: 130, dark: true, drift: -30, delay: 0.3 },
  { left: 44, top: 70, size: 120, dark: true, drift: 90, delay: 0.24 },
  { left: 61, top: 66, size: 135, dark: false, drift: -150, delay: 0.28 },
  { left: 79, top: 62, size: 125, dark: true, drift: 40, delay: 0.32 },
  { left: 90, top: 9, size: 120, dark: false, drift: 110, delay: 0.17 },
];

function Balloon({ dark, size }: { dark: boolean; size: number }) {
  const fill = dark ? '#111' : '#FFD400';
  const text = dark ? '#FFD400' : '#111';
  return (
    <svg width={size} height={Math.round(size * 1.35)} viewBox="0 0 120 162" fill="none" aria-hidden="true">
      <path d="M60 128 C 52 140, 70 148, 58 162" stroke={dark ? '#4a4a4a' : '#b89a00'} strokeWidth="2" fill="none" />
      <path d="M52 117 L68 117 L60 130 Z" fill={fill} stroke={dark ? YELLOW : 'none'} strokeWidth="2" />
      <ellipse cx="60" cy="61" rx="56" ry="59" fill={fill} stroke={dark ? YELLOW : '#111'} strokeWidth="2.5" />
      <ellipse cx="40" cy="34" rx="13" ry="19" fill="#fff" opacity={dark ? 0.14 : 0.35} transform="rotate(-18 40 34)" />
      <text x="60" y="70" textAnchor="middle" fontFamily="var(--font-oswald), sans-serif" fontWeight="700" fontSize="28" letterSpacing="1.5" fill={text}>MOMO</text>
    </svg>
  );
}

// The $179 deal "ad": a black billboard card sitting right under the homepage
// hero. On arrival it is hidden behind a bunch of MOMO balloons that float
// away and reveal it.
export function Deal179Banner() {
  const isMobile = useIsMobile(1024);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [gone, setGone] = useState(false);

  // Unmount the balloon layer once the show is over.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setGone(true), 4000);
    return () => clearTimeout(t);
  }, [inView]);

  const showBalloons = !reduced && !gone;

  return (
    <section id="deal" style={{ background: '#fff', padding: isMobile ? '26px 16px 6px' : '36px 24px 8px' }}>
      <div ref={wrapRef} style={{ maxWidth: '1180px', margin: '0 auto', position: 'relative' }}>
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
                <span style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 800, fontSize: '0.66rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#111', whiteSpace: 'nowrap' }}>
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
                fontFamily: 'var(--font-fraunces), serif', fontWeight: 500, fontSize: isMobile ? '0.92rem' : '1rem',
                color: '#c9c9c4', lineHeight: 1.7, maxWidth: '560px', margin: '0 0 20px',
              }}>
                {DEAL179.heroSub}
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: isMobile ? '18px' : '20px' }}>
                <a href="#quote" className="btn-ripple" style={{
                  fontFamily: 'var(--font-fraunces), serif', fontWeight: 800, fontSize: '0.95rem',
                  letterSpacing: '0.05em', textTransform: 'uppercase',
                  background: YELLOW, color: '#111', textDecoration: 'none',
                  padding: '14px 26px', borderRadius: '11px',
                  boxShadow: '0 8px 24px rgba(255,212,0,0.35)',
                  flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                }}>
                  Book Now
                </a>
                <a href={SITE.phoneHref} className="btn-ripple" style={{
                  fontFamily: 'var(--font-fraunces), serif', fontWeight: 800, fontSize: '0.95rem',
                  letterSpacing: '0.05em', textTransform: 'uppercase',
                  background: 'transparent', color: '#fff', textDecoration: 'none',
                  padding: '14px 26px', borderRadius: '11px', border: '1.5px solid rgba(255,255,255,0.4)',
                  flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                }}>
                  Call {SITE.phoneDisplay}
                </a>
              </div>

              {/* Bottom row: trust chips, with MOMO working at the card's edge on phones */}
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
                      <span style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 700, fontSize: '0.68rem', color: '#e7e7e2', letterSpacing: '0.03em' }}>{t}</span>
                    </span>
                  ))}
                </div>
                {isMobile && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flexShrink: 0, maxWidth: '46%', marginRight: '-8px' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo-deal.webp"
                      alt=""
                      aria-hidden="true"
                      width={112}
                      height={49}
                      loading="lazy"
                      style={{ width: '112px', maxWidth: '90%', height: 'auto', display: 'block', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))' }}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/momo-duct2.webp"
                      alt="MOMO the giraffe mascot cleaning an air duct with a rotary brush"
                      width={156}
                      height={110}
                      loading="lazy"
                      style={{
                        width: '156px', maxWidth: '100%', height: 'auto',
                        display: 'block',
                        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.4))',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Desktop: the MOMO logo above the giraffe brushing out a duct,
                at the right edge of the billboard */}
            {!isMobile && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-deal.webp"
                  alt=""
                  aria-hidden="true"
                  width={185}
                  height={81}
                  loading="lazy"
                  style={{
                    position: 'absolute', right: '98px', top: '26px', width: '185px', height: 'auto',
                    filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.5))',
                  }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/momo-duct2.webp"
                  alt="MOMO the giraffe mascot cleaning an air duct with a rotary brush"
                  width={330}
                  height={232}
                  loading="lazy"
                  style={{
                    position: 'absolute', right: '26px', bottom: 0, width: '330px', height: 'auto',
                    filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.45))',
                  }}
                />
              </>
            )}
          </div>
        </Reveal>

        {/* Balloon curtain over the card; floats up and away once seen. */}
        {showBalloons && (
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
            {BALLOONS.map((b, i) => (
              <motion.div
                key={i}
                initial={{ y: 0, x: 0, opacity: 1, rotate: b.drift / 18 }}
                animate={inView ? {
                  y: -780,
                  x: b.drift,
                  rotate: b.drift > 0 ? 24 : -24,
                  opacity: [1, 1, 0],
                } : undefined}
                transition={{
                  default: { delay: 1.1 + b.delay, duration: 1.5 + (i % 3) * 0.25, ease: [0.45, 0.05, 0.7, 0.5] },
                  opacity: { delay: 1.1 + b.delay, duration: 1.5 + (i % 3) * 0.25, times: [0, 0.65, 1] },
                }}
                style={{ position: 'absolute', left: `${b.left}%`, top: `${b.top}%` }}
              >
                <Balloon dark={b.dark} size={isMobile ? Math.round(b.size * 0.62) : b.size} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
