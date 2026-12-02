'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NavBar } from './NavBar';
import { Footer } from './Footer';
import { StickyBar } from './StickyBar';
import { BookingWizard } from './BookingWizard';
import { Reveal } from './Reveal';
import { useIsMobile } from './useIsMobile';
import { OFFERS, SITE, YELLOW } from '@/lib/site';
import type { CityServiceContent } from '@/lib/cityServices';
import type { CityContent } from '@/lib/cities';
import type { ServiceContent } from '@/lib/services';

function ComboFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div style={{ background: '#fff', border: '1px solid #e7e7e4', borderRadius: '16px', boxShadow: '0 4px 18px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
      {faqs.map((f, i) => (
        <div key={f.q} style={{ borderTop: i > 0 ? '1px solid #f0f0ed' : 'none' }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            style={{
              width: '100%', background: 'none', border: 'none', cursor: 'pointer',
              padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '14px', textAlign: 'left',
            }}
          >
            <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.93rem', color: '#111', lineHeight: 1.4 }}>{f.q}</span>
            <span aria-hidden="true" style={{
              flexShrink: 0, width: '26px', height: '26px', borderRadius: '50%', background: 'rgba(0,0,0,0.07)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', color: '#111', fontWeight: 700,
              transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s',
            }}>+</span>
          </button>
          {open === i && (
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.9rem', color: '#555', lineHeight: 1.7, margin: 0, padding: '0 20px 18px' }}>{f.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function CityServicePage({
  combo,
  city,
  svc,
  siblings,
}: {
  combo: CityServiceContent;
  city: CityContent;
  svc: ServiceContent;
  siblings: { href: string; label: string }[];
}) {
  const isMobile = useIsMobile(1024);
  const offer = combo.service === 'air-duct-cleaning' ? OFFERS.duct : combo.service === 'dryer-vent-cleaning' ? OFFERS.dryer : null;

  return (
    <div style={{ background: '#fff' }}>
      <NavBar />
      <main>

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" style={{ maxWidth: '1160px', margin: '0 auto', padding: '18px 20px 0' }}>
          <ol style={{ display: 'flex', gap: '8px', listStyle: 'none', margin: 0, padding: 0, fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.76rem', color: '#999', flexWrap: 'wrap' }}>
            <li><Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/service-areas" style={{ color: '#999', textDecoration: 'none' }}>Service Areas</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href={`/service-areas/${city.slug}`} style={{ color: '#999', textDecoration: 'none' }}>{city.name}</Link></li>
            <li aria-hidden="true">›</li>
            <li style={{ color: '#333', fontWeight: 600 }} aria-current="page">{svc.nav}</li>
          </ol>
        </nav>

        {/* City banner, reused scene with service chip */}
        <section style={{ maxWidth: '1160px', margin: '0 auto', padding: isMobile ? '14px 16px 0' : '20px 24px 0' }}>
          <Reveal>
            <div style={{ position: 'relative', borderRadius: isMobile ? '16px' : '22px', overflow: 'hidden', boxShadow: '0 18px 48px rgba(0,0,0,0.16)' }}>
              <img
                src={city.heroImg}
                alt={`${city.name}, NJ, where MOMO Air Care provides ${svc.nav.toLowerCase()}`}
                style={{ width: '100%', display: 'block', height: isMobile ? '190px' : '300px', objectFit: 'cover' }}
              />
              <div aria-hidden="true" style={{
                position: 'absolute', left: 0, right: 0, bottom: 0, height: '62%',
                background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.62))',
              }} />
              <div style={{ position: 'absolute', left: isMobile ? '16px' : '26px', bottom: isMobile ? '14px' : '22px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#111', borderRadius: '999px', padding: '6px 16px' }}>
                  <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: YELLOW }}>
                    {svc.nav} · {city.name}, NJ
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Hero copy */}
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '26px 20px 8px' : '38px 24px 10px' }}>
          <Reveal>
            <h1 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? 'clamp(1.8rem, 7.5vw, 2.4rem)' : '2.8rem', color: '#0e0e0e', margin: '0 0 16px', lineHeight: 1.1 }}>
              {combo.h1}
            </h1>
            {combo.intro.map((p, i) => (
              <p key={i} style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', color: '#4a4a47', lineHeight: 1.8, margin: '0 0 12px' }}>{p}</p>
            ))}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0 0' }}>
              <a href="#quote" className="btn-ripple" style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: YELLOW, color: '#111', textDecoration: 'none',
                padding: '15px 28px', borderRadius: '11px', boxShadow: '0 8px 26px rgba(255,212,0,0.45)',
              }}>Get a Free Quote</a>
              <a href={SITE.phoneHref} style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                color: '#111', textDecoration: 'none', padding: '15px 24px', borderRadius: '11px',
                border: '1.5px solid #1a1a1a',
              }}>{SITE.phoneDisplay}</a>
            </div>
          </Reveal>
        </section>

        {/* Offer card */}
        {offer && (
          <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '22px 20px 0' : '28px 24px 0' }}>
            <Reveal>
              <div style={{
                background: '#111', borderRadius: '16px', padding: isMobile ? '18px 20px' : '20px 26px',
                border: `1.5px solid ${YELLOW}66`,
              }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.05em', color: YELLOW, textTransform: 'uppercase' }}>{offer.label}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)', marginTop: '4px', lineHeight: 1.6 }}>{offer.detail}</span>
              </div>
            </Reveal>
          </section>
        )}

        {/* Body sections */}
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '12px 20px 8px' : '18px 24px 10px' }}>
          {combo.sections.map((sec) => (
            <Reveal key={sec.h2}>
              <div style={{ marginTop: isMobile ? '26px' : '34px' }}>
                <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.35rem' : '1.6rem', color: '#111', margin: '0 0 12px', lineHeight: 1.2 }}>{sec.h2}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.93rem', color: '#4a4a47', lineHeight: 1.8, margin: '0 0 12px' }}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul style={{ margin: '4px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {sec.bullets.map((b) => (
                      <li key={b} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span aria-hidden="true" style={{
                          width: '20px', height: '20px', borderRadius: '50%', background: YELLOW, flexShrink: 0, marginTop: '2px',
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                        <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.9rem', color: '#4a4a47', lineHeight: 1.7 }}>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </section>

        {/* FAQs */}
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '28px 20px 8px' : '38px 24px 10px' }}>
          <Reveal>
            <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.35rem' : '1.6rem', color: '#111', margin: '0 0 14px' }}>
              {svc.nav} in {city.name}: Common Questions
            </h2>
            <ComboFaq faqs={combo.faqs} />
          </Reveal>
        </section>

        {/* Related links */}
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '22px 20px 8px' : '28px 24px 10px' }}>
          <Reveal>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link href={`/service-areas/${city.slug}`} style={{
                fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#222',
                background: '#fff', border: '1.5px solid #e2e2de', borderRadius: '999px', padding: '9px 16px', textDecoration: 'none',
              }}>All services in {city.name} →</Link>
              <Link href={`/${svc.slug}`} style={{
                fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#222',
                background: '#fff', border: '1.5px solid #e2e2de', borderRadius: '999px', padding: '9px 16px', textDecoration: 'none',
              }}>{svc.nav} everywhere we serve →</Link>
              {siblings.map((s) => (
                <Link key={s.href} href={s.href} style={{
                  fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.8rem', color: '#222',
                  background: '#fff', border: '1.5px solid #e2e2de', borderRadius: '999px', padding: '9px 16px', textDecoration: 'none',
                }}>{s.label} →</Link>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Quote form */}
        <section id="quote" style={{ background: '#FAFAF7', borderTop: '1px solid #eeeeea', marginTop: isMobile ? '30px' : '42px', padding: isMobile ? '40px 20px 46px' : '56px 24px 64px' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <Reveal>
              <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.5rem' : '2rem', color: '#111', margin: '0 0 6px' }}>
                Book {svc.nav} in {city.name}
              </h2>
              <p style={{ textAlign: 'center', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.9rem', color: '#777', margin: '0 0 22px' }}>
                Same-week scheduling in most cases. Call <a href={SITE.phoneHref} style={{ color: '#8f7300', fontWeight: 800, textDecoration: 'none' }}>{SITE.phoneDisplay}</a> or send the form.
              </p>
              <BookingWizard page={`${combo.city}-${combo.service}`} fixedService={svc.nav} />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBar />
    </div>
  );
}
