'use client';

import Link from 'next/link';
import { NavBar } from './NavBar';
import { Footer } from './Footer';
import { StickyBar } from './StickyBar';
import { Reveal } from './Reveal';
import { MascotBooking } from './MascotBooking';
import { useIsMobile } from './useIsMobile';
import { SITE, YELLOW } from '@/lib/site';
import { getService } from '@/lib/services';
import { DEAL179 } from '@/lib/deal179';

// The /179 deal landing page. Included list and process steps come straight
// from the approved air-duct service content so the claims stay in one place.
const duct = getService('air-duct-cleaning')!;

const TRUST = ['Licensed & Insured', 'Photo proof of every duct', 'Same-week appointments'];

export function Deal179Page() {
  const isMobile = useIsMobile(1024);

  return (
    <div style={{ background: '#fff' }}>
      <NavBar />
      <main>
        {/* Deal hero: black stage, the price is the star */}
        <section style={{ background: '#111', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'relative', maxWidth: '1180px', margin: '0 auto',
            padding: isMobile ? '48px 20px 56px' : '84px 24px 92px',
          }}>
            <div style={{ maxWidth: isMobile ? '100%' : '640px' }}>
              <Reveal>
                <div style={{ display: 'inline-flex', alignItems: 'center', background: YELLOW, borderRadius: '999px', padding: '7px 16px', marginBottom: '18px' }}>
                  <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#111' }}>
                    {DEAL179.heroEyebrow}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 style={{
                  fontFamily: 'var(--font-fraunces), serif', fontWeight: 900,
                  fontSize: isMobile ? 'clamp(2.1rem, 9vw, 2.8rem)' : 'clamp(2.8rem, 4.4vw, 3.8rem)',
                  lineHeight: 1.08, color: '#fff', margin: '0 0 18px',
                }}>
                  {DEAL179.heroH1a}<br />
                  <span style={{ color: YELLOW }}>{DEAL179.heroH1b}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p style={{
                  fontFamily: 'var(--font-inter), sans-serif', fontSize: isMobile ? '0.95rem' : '1.02rem',
                  color: '#c9c9c4', lineHeight: 1.75, maxWidth: '520px', margin: '0 0 24px',
                }}>
                  {DEAL179.heroSub}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '22px' }}>
                  <a href="#quote" className="btn-ripple" style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1rem',
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    background: YELLOW, color: '#111', textDecoration: 'none',
                    padding: '16px 30px', borderRadius: '12px',
                    boxShadow: '0 10px 30px rgba(255,212,0,0.35)',
                    flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                  }}>
                    Book Now
                  </a>
                  <a href={SITE.phoneHref} className="btn-ripple" style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1rem',
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    background: 'transparent', color: '#fff', textDecoration: 'none',
                    padding: '16px 30px', borderRadius: '12px', border: '1.5px solid rgba(255,255,255,0.4)',
                    flex: isMobile ? '1 1 100%' : 'none', textAlign: 'center',
                  }}>
                    Call {SITE.phoneDisplay}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.24}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {TRUST.map((t) => (
                    <span key={t} style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      border: '1px solid rgba(255,255,255,0.22)', borderRadius: '999px', padding: '7px 14px',
                    }}>
                      <span style={{
                        width: '16px', height: '16px', borderRadius: '50%', background: YELLOW,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.56rem', color: '#111', fontWeight: 900,
                      }} aria-hidden="true">✓</span>
                      <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.7rem', color: '#e7e7e2', letterSpacing: '0.03em' }}>{t}</span>
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
          {/* MOMO cheers the deal on desktop; phones keep the hero clean. */}
          {!isMobile && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src="/momo-soeasy.webp"
              alt="MOMO Air Care giraffe mascot saying So Easy"
              width={250}
              height={376}
              loading="lazy"
              style={{
                position: 'absolute', right: '4%', bottom: 0, width: '250px', height: 'auto',
                filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.45))',
              }}
            />
          )}
        </section>

        {/* What the $179 covers */}
        <section style={{ maxWidth: '980px', margin: '0 auto', padding: isMobile ? '48px 20px' : '72px 24px' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: isMobile ? '26px' : '36px' }}>
              <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#0e0e0e', margin: '0 0 10px', lineHeight: 1.15 }}>
                What Your $179 Covers<span style={{ color: YELLOW }}>.</span>
              </h2>
              <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', color: '#555', margin: '0 auto', maxWidth: '520px', lineHeight: 1.7 }}>
                {DEAL179.includesIntro}
              </p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '12px' }}>
            {duct.included.map((item, i) => (
              <Reveal key={item} delay={i * 0.04}>
                <div style={{
                  display: 'flex', alignItems: 'flex-start', gap: '12px',
                  background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '14px', padding: '16px 18px', height: '100%',
                }}>
                  <span style={{
                    width: '22px', height: '22px', borderRadius: '50%', background: YELLOW, flexShrink: 0,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', color: '#111', fontWeight: 900, marginTop: '1px',
                  }} aria-hidden="true">✓</span>
                  <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.92rem', color: '#222', lineHeight: 1.55 }}>{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How the visit works */}
        <section style={{ background: '#FAFAF7', borderTop: '1px solid #f0f0ec', borderBottom: '1px solid #f0f0ec', padding: isMobile ? '48px 20px' : '72px 24px' }}>
          <div style={{ maxWidth: '980px', margin: '0 auto' }}>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#0e0e0e', margin: '0 0 26px', textAlign: 'center', lineHeight: 1.15 }}>
                How the Visit Works<span style={{ color: YELLOW }}>.</span>
              </h2>
            </Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px' }}>
              {duct.process.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div style={{ background: '#fff', border: '1px solid #ececea', borderRadius: '16px', padding: '22px 24px', height: '100%' }}>
                    <div style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.6rem', color: YELLOW, lineHeight: 1, marginBottom: '10px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1rem', color: '#111', margin: '0 0 6px' }}>{p.title}</h3>
                    <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.88rem', color: '#666', lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why one flat price */}
        <section style={{ maxWidth: '820px', margin: '0 auto', padding: isMobile ? '48px 20px' : '72px 24px' }}>
          <Reveal>
            <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#0e0e0e', margin: '0 0 18px', lineHeight: 1.15 }}>
              {DEAL179.whyFlatTitle}<span style={{ color: YELLOW }}>.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', color: '#444', lineHeight: 1.85 }}>
              {DEAL179.whyFlatParas.map((p) => (
                <p key={p.slice(0, 24)} style={{ margin: '0 0 16px' }}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Photo proof */}
        <section style={{ background: '#111', padding: isMobile ? '48px 20px' : '72px 24px' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#fff', margin: '0 0 18px', lineHeight: 1.15 }}>
                {DEAL179.proofTitle}<span style={{ color: YELLOW }}>.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', color: '#c9c9c4', lineHeight: 1.85 }}>
                {DEAL179.proofParas.map((p) => (
                  <p key={p.slice(0, 24)} style={{ margin: '0 0 16px' }}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Dryer vent add-on */}
        <section style={{ background: YELLOW, padding: isMobile ? '44px 20px' : '60px 24px' }}>
          <div style={{
            maxWidth: '980px', margin: '0 auto',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? '16px' : '34px',
          }}>
            <Reveal>
              <div style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: isMobile ? '3rem' : '4rem', lineHeight: 1, color: '#111', flexShrink: 0 }}>
                $98
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.4rem' : '1.7rem', color: '#111', margin: '0 0 8px', lineHeight: 1.2 }}>
                  {DEAL179.dryerTitle}
                </h2>
                <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.92rem', color: '#2e2a12', lineHeight: 1.7, margin: '0 0 12px', maxWidth: '640px' }}>
                  {DEAL179.dryerPara}
                </p>
                <Link href="/dryer-vent-cleaning" style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '0.88rem', color: '#111', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  Learn about dryer vent cleaning →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Deal FAQs */}
        <section style={{ maxWidth: '820px', margin: '0 auto', padding: isMobile ? '48px 20px' : '72px 24px' }}>
          <Reveal>
            <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#0e0e0e', margin: '0 0 24px', textAlign: 'center', lineHeight: 1.15 }}>
              Deal Questions, Answered<span style={{ color: YELLOW }}>.</span>
            </h2>
          </Reveal>
          <div style={{ display: 'grid', gap: '12px' }}>
            {DEAL179.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <div style={{ background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '14px', padding: '18px 20px' }}>
                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '0.95rem', color: '#111', margin: '0 0 6px' }}>{f.q}</h3>
                  <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.88rem', color: '#555', lineHeight: 1.7, margin: 0 }}>{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Booking */}
        <section style={{ background: '#F6F6F3', padding: isMobile ? '48px 20px 72px' : '72px 24px 100px' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.7rem' : '2.3rem', color: '#0e0e0e', margin: '0 0 8px', textAlign: 'center', lineHeight: 1.15 }}>
                Book Your $179 Cleaning<span style={{ color: YELLOW }}>.</span>
              </h2>
              <p style={{ textAlign: 'center', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.9rem', color: '#777', margin: '0 0 26px' }}>
                {DEAL179.ctaLine}
              </p>
            </Reveal>
            <div id="quote">
              <MascotBooking page="179-deal" fixedService={duct.nav} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBar />
    </div>
  );
}
