'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { NavBar } from './NavBar';
import { Footer } from './Footer';
import { Reveal } from './Reveal';
import { Fireworks } from './Fireworks';
import { useIsMobile } from './useIsMobile';
import { SITE, YELLOW } from '@/lib/site';

// Post-booking celebration page. BookingWizard redirects here after a
// successful submit and leaves the booking summary in sessionStorage
// (never in the URL).

const COPY = {
  headline: 'Woohoo, Thank You for Choosing MOMO',
  sub: 'Your booking request just landed with our team, and yes, the fireworks are for you. Here is exactly what happens next.',
  steps: [
    {
      title: 'Your Confirmation Email Is On the Way',
      desc: 'The moment you hit send, a confirmation email went out to you automatically from info@momoaircare.com. Keep it handy, it is your official welcome to the MOMO family.',
    },
    {
      title: 'A Quick Call to Lock In Your Time',
      desc: 'Our office will give you a call to confirm your exact arrival window, and same week appointments are available. You can reach us at (838) 888-2626, every day, 7:00 AM to 8:00 PM.',
    },
    {
      title: 'The Visit, No Surprises',
      desc: 'On arrival, your technician inspects everything first and confirms the price with you before any work begins. We are licensed and insured, and your floors and corners stay protected throughout.',
    },
    {
      title: 'Proof You Can See',
      desc: 'For air duct cleaning, the proof is part of the job: you get before and after photos of every single duct, not just a sample, so you can see exactly what you paid for.',
    },
  ],
  emailNote: 'Check your inbox for your confirmation email from info@momoaircare.com, and peek in your spam folder if it is playing hide and seek.',
  closingLine: 'Warm wishes and fresh air, from all of us at MOMO.',
};

type Booking = { name?: string; service?: string; day?: string; time?: string };

export function ThankYouPage() {
  const isMobile = useIsMobile(1024);
  const [booking, setBooking] = useState<Booking>({});

  useEffect(() => {
    // The customer arrives here from the booking form far down a page;
    // always greet them at the top where MOMO and the fireworks are.
    // 'instant' overrides the global smooth scroll so there is no visible glide.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    try {
      const raw = sessionStorage.getItem('momo-booking');
      if (raw) setBooking(JSON.parse(raw));
    } catch { /* stay generic */ }
  }, []);

  const summary = [booking.service, booking.day, booking.time].filter(Boolean).join(' · ');

  return (
    <div style={{ background: '#fff' }}>
      <Fireworks />
      <NavBar />
      <main>
        {/* Celebration hero */}
        <section style={{ maxWidth: '860px', margin: '0 auto', padding: isMobile ? '36px 20px 8px' : '56px 24px 12px', textAlign: 'center' }}>
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.1 }}
            style={{ display: 'inline-block' }}
          >
            {/* MOMO waves hello */}
            <motion.img
              src="/momo-thumbs.webp"
              alt="MOMO the giraffe mascot greeting you"
              width={170}
              height={255}
              animate={{ rotate: [0, -5, 4, -5, 0] }}
              transition={{ duration: 1.6, delay: 0.7, repeat: 2, ease: 'easeInOut' }}
              style={{
                width: isMobile ? '140px' : '170px', height: 'auto', display: 'block',
                margin: '0 auto 10px', transformOrigin: '50% 90%',
                filter: 'drop-shadow(0 14px 28px rgba(255,212,0,0.45))',
              }}
            />
          </motion.div>

          <Reveal delay={0.15}>
            <h1 style={{
              fontFamily: 'var(--font-fraunces), serif', fontWeight: 900,
              fontSize: isMobile ? 'clamp(1.9rem, 8vw, 2.4rem)' : '3rem',
              color: '#0e0e0e', margin: '0 0 12px', lineHeight: 1.12,
            }}>
              {COPY.headline}{booking.name ? `, ${booking.name}` : ''}<span style={{ color: YELLOW }}>!</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.98rem', color: '#555', lineHeight: 1.75, maxWidth: '560px', margin: '0 auto' }}>
              {COPY.sub}
            </p>
          </Reveal>

          {summary && (
            <Reveal delay={0.22}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#111', border: '2px solid #FFD400', borderRadius: '999px',
                padding: '10px 20px', marginTop: '18px',
              }}>
                <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.82rem', color: '#fff' }}>
                  {summary}
                </span>
              </div>
            </Reveal>
          )}
        </section>

        {/* What happens next */}
        <section style={{ maxWidth: '940px', margin: '0 auto', padding: isMobile ? '34px 20px' : '48px 24px' }}>
          <Reveal>
            <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.6rem' : '2.1rem', color: '#111', margin: '0 0 22px', textAlign: 'center', lineHeight: 1.15 }}>
              What Happens Next<span style={{ color: YELLOW }}>.</span>
            </h2>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px' }}>
            {COPY.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div style={{ background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '16px', padding: '22px 24px', height: '100%' }}>
                  <div style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.6rem', color: YELLOW, lineHeight: 1, marginBottom: '10px' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1rem', color: '#111', margin: '0 0 6px' }}>{s.title}</h3>
                  <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.88rem', color: '#666', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div style={{
              background: YELLOW, borderRadius: '14px', padding: '16px 22px', marginTop: '14px',
              fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.9rem',
              color: '#111', lineHeight: 1.65, textAlign: 'center',
            }}>
              {COPY.emailNote}
            </div>
          </Reveal>
        </section>

        {/* Closing */}
        <section style={{ maxWidth: '760px', margin: '0 auto', padding: isMobile ? '8px 20px 60px' : '8px 24px 80px', textAlign: 'center' }}>
          <Reveal>
            <p style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 700, fontStyle: 'italic', fontSize: '1.05rem', color: '#444', margin: '0 0 22px' }}>
              {COPY.closingLine}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href={SITE.phoneHref} className="btn-ripple" style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: YELLOW, color: '#111', textDecoration: 'none',
                padding: '15px 28px', borderRadius: '11px', boxShadow: '0 8px 26px rgba(255,212,0,0.45)',
              }}>Call {SITE.phoneDisplay}</a>
              <Link href="/" style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                color: '#111', textDecoration: 'none', padding: '15px 24px', borderRadius: '11px',
                border: '1.5px solid #1a1a1a',
              }}>Back to Home</Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
