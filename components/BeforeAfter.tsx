'use client';

import { useCallback, useRef, useState } from 'react';
import { Reveal } from './Reveal';
import { BEFORE_AFTER, type BeforeAfterPair } from '@/lib/beforeAfter';
import { useIsMobile } from './useIsMobile';

const YELLOW = '#FFD400';

function CompareCard({ pair, isMobile }: { pair: BeforeAfterPair; isMobile: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50); // % of width revealed as BEFORE (left side)
  const dragging = useRef(false);

  const moveTo = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onPointerUp = () => { dragging.current = false; };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { setPos((p) => Math.max(4, p - 5)); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setPos((p) => Math.min(96, p + 5)); e.preventDefault(); }
  };

  // Each label lives inside its own image layer, so dragging the divider
  // covers or clips the label together with its photo.
  const labelStyle: React.CSSProperties = {
    position: 'absolute', top: '12px', height: '38px', width: 'auto',
    pointerEvents: 'none', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.35))',
  };

  return (
    <div>
      <div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${pair.title} before and after. Use left and right arrow keys to move the divider.`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        style={{
          position: 'relative', width: '100%', aspectRatio: '3 / 4',
          borderRadius: '20px', overflow: 'hidden', cursor: 'ew-resize',
          touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none',
          border: '2px solid #111', background: '#111',
          boxShadow: '0 16px 40px rgba(0,0,0,0.18)', outline: 'none',
        }}
      >
        {/* AFTER fills the frame (right side stays visible); its label is in
            this layer, so the before layer covers it as the divider passes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pair.after} alt={pair.altAfter} loading="lazy" draggable={false}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/results/label-after.png" alt="After" draggable={false} style={{ ...labelStyle, right: '14px' }} />
        {/* BEFORE on top, clipped to the left of the divider; its label is
            inside the clipped layer, so it is cut away with it. */}
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)`, zIndex: 1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pair.before} alt={pair.altBefore} loading="lazy" draggable={false}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/results/label-before.png" alt="Before" draggable={false} style={{ ...labelStyle, left: '14px' }} />
        </div>

        {/* Divider + handle */}
        <div style={{
          position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, zIndex: 2,
          width: '3px', background: YELLOW, transform: 'translateX(-50%)',
          boxShadow: '0 0 12px rgba(0,0,0,0.45)', pointerEvents: 'none',
        }}>
          <span style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: '46px', height: '46px', borderRadius: '50%', background: YELLOW,
            border: '3px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 6 3 12 9 18" />
              <polyline points="15 6 21 12 15 18" />
            </svg>
          </span>
        </div>
      </div>

      <p style={{
        margin: '12px 2px 0', textAlign: 'center',
        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 600, fontSize: '0.68rem',
        letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999',
      }}>
        Drag to compare
      </p>

      {pair.captionImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={pair.captionImage}
          alt={`${pair.title}. ${pair.caption}`}
          loading="lazy"
          draggable={false}
          style={{
            display: 'block', width: '100%', height: 'auto', margin: '14px auto 0',
            borderRadius: '18px', boxShadow: '0 10px 26px rgba(0,0,0,0.16)',
          }}
        />
      ) : (
        <div style={{
          margin: '14px auto 0', maxWidth: '400px', textAlign: 'center',
          background: '#111', border: '2px solid ' + YELLOW, borderRadius: '16px',
          padding: '13px 18px 14px', boxShadow: '0 10px 26px rgba(0,0,0,0.16)',
        }}>
          <h3 style={{
            margin: '0 0 5px',
            fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700,
            fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: YELLOW,
          }}>
            {pair.title}
          </h3>
          <p style={{
            margin: 0,
            fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600,
            fontSize: isMobile ? '0.84rem' : '0.88rem', color: '#fff', lineHeight: 1.55,
          }}>
            {pair.caption}
          </p>
        </div>
      )}
    </div>
  );
}

// Homepage section: real before/after photos from MOMO jobs, shown above
// the $179 deal banner.
export function BeforeAfter() {
  const isMobile = useIsMobile();

  return (
    <section id="results" style={{ background: '#fff', padding: isMobile ? '48px 16px 10px' : '70px 24px 16px' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '26px' : '36px' }}>
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.7rem',
              letterSpacing: '0.24em', textTransform: 'uppercase', color: '#111',
              background: YELLOW, borderRadius: '999px', padding: '7px 16px', marginBottom: '16px',
            }}>
              Real Jobs, Real Photos
            </span>
            <h2 style={{
              fontFamily: 'var(--font-fraunces), serif', fontWeight: 900,
              fontSize: isMobile ? 'clamp(1.7rem, 7.6vw, 2.2rem)' : 'clamp(2.1rem, 3.6vw, 2.8rem)',
              lineHeight: 1.1, color: '#111', margin: '0 0 12px',
            }}>
              See the <span style={{ color: '#b89a00' }}>Difference.</span>
            </h2>
            <p style={{
              fontFamily: 'var(--font-inter), sans-serif', fontSize: isMobile ? '0.9rem' : '0.95rem',
              color: '#666', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
            }}>
              Photos from our own jobs. Drag the handle to see what a real cleaning looks like.
            </p>
          </div>
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : `repeat(${Math.min(BEFORE_AFTER.length, 3)}, minmax(0, 420px))`,
          justifyContent: 'center',
          gap: isMobile ? '38px' : '44px',
        }}>
          {BEFORE_AFTER.map((pair, i) => (
            <Reveal key={pair.id} delay={0.08 * i}>
              <CompareCard pair={pair} isMobile={isMobile} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
