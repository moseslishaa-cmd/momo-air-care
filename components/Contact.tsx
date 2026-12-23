'use client';

import { useMemo, useState } from 'react';
import { GlowCard } from './GlowCard';
import { useIsMobile } from './useIsMobile';
import { AddressAutocomplete } from './AddressAutocomplete';
import { trackLead } from '@/lib/track';
import { buildDays, TIME_WINDOWS } from '@/lib/scheduling';
import { SITE } from '@/lib/site';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '10px',
  border: '1.5px solid #dcdcd7',
  background: '#ffffff',
  color: '#111111',
  fontFamily: 'var(--font-inter), sans-serif',
  fontSize: '0.9rem',
  fontWeight: 400,
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-inter), sans-serif',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: '#333333',
  marginBottom: '6px',
};

const SERVICES = [
  'Air Duct Cleaning',
  'Dryer Vent Cleaning',
  'Furnace / Blower Cleaning',
  'HVAC Sanitizing',
  'Coil Cleaning',
  'Crawl Space Cleaning',
  'Insulation Removal / Installation',
  'Not Sure. Need Advice',
];

// Reusable quote form, embedded on the homepage, contact page, and service pages.
export function QuoteForm({ page = 'home' }: { page?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [service, setService] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [dayIdx, setDayIdx] = useState(-1);
  const [timeWindow, setTimeWindow] = useState('');
  const days = useMemo(buildDays, []);

  const isDuct = service === 'Air Duct Cleaning';
  const isDryer = service === 'Dryer Vent Cleaning';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    if (dayIdx < 0 || !timeWindow) {
      setErrorMsg('Please pick a preferred day and a time window below.');
      setStatus('error');
      return;
    }
    const fd = new FormData(form);
    const payload: Record<string, unknown> = Object.fromEntries(fd.entries());
    payload.preferred_date = days[dayIdx].human;
    payload.time_window = timeWindow;
    payload.page = page;
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) {
        trackLead(page);
        setStatus('success');
        form.reset();
        setService('');
        setAddress(''); setCity(''); setZip('');
        setDayIdx(-1); setTimeWindow('');
      } else if (json?.fallback && json?.payload) {
        // Server validated the lead but upstream delivery was blocked for
        // datacenter traffic, deliver straight from the browser instead.
        const direct = await fetch('https://formsubmit.co/ajax/moses.lishaa@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(json.payload),
          signal: AbortSignal.timeout(8000),
        });
        const dj = await direct.json().catch(() => null);
        if (dj && (dj.success === true || dj.success === 'true')) {
          trackLead(page);
          setStatus('success');
          form.reset();
          setService('');
        } else {
          setErrorMsg('Something went wrong. Please call us at 1-800-260-2626.');
          setStatus('error');
        }
      } else {
        setErrorMsg(json?.error || 'Something went wrong. Please call us at 1-800-260-2626.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Something went wrong. Please call us at 1-800-260-2626.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <GlowCard glowColor="blue" className="flex flex-col gap-6" width="100%">
        <div style={{ textAlign: 'center', padding: '24px 8px' }} role="status">
          <div aria-hidden="true" style={{
            width: '58px', height: '58px', margin: '0 auto 14px', borderRadius: '50%',
            background: '#FFD400', color: '#111',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.9rem', fontWeight: 900,
            boxShadow: '0 8px 22px rgba(255,212,0,0.45)',
          }}>✓</div>
          <h4 style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.4rem', color: '#111111', margin: '0 0 8px', letterSpacing: '0.04em' }}>
            Thank You!
          </h4>
          <p style={{ fontSize: '0.95rem', color: '#555555', lineHeight: 1.6, margin: 0 }}>
            We got your request and will reach out shortly. Need it now? Call{' '}
            <a href={SITE.phoneHref} style={{ color: '#8f7300', fontWeight: 800 }}>{SITE.phoneDisplay}</a>.
          </p>
        </div>
      </GlowCard>
    );
  }

  return (
    <GlowCard glowColor="blue" className="flex flex-col gap-6" width="100%">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate={false}>

        {/* Honeypot, hidden from real users */}
        <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
          <label>
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label style={labelStyle} htmlFor={`q-name-${page}`}>Full Name *</label>
            <input id={`q-name-${page}`} name="name" type="text" required autoComplete="name" placeholder="John Smith" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle} htmlFor={`q-phone-${page}`}>Phone *</label>
            <input id={`q-phone-${page}`} name="phone" type="tel" required autoComplete="tel" placeholder="(800) 000-0000" style={inputStyle} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label style={labelStyle} htmlFor={`q-email-${page}`}>Email</label>
            <input id={`q-email-${page}`} name="email" type="email" autoComplete="email" placeholder="you@email.com" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle} htmlFor={`q-address-${page}`}>Service Address *</label>
            <AddressAutocomplete
              id={`q-address-${page}`}
              required
              value={address}
              onChange={setAddress}
              onPick={({ city: c, zip: z }) => { if (c) setCity(c); if (z) setZip(z); }}
              inputStyle={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label style={labelStyle} htmlFor={`q-city-${page}`}>City</label>
            <input id={`q-city-${page}`} name="city" type="text" autoComplete="address-level2" placeholder="Newark" value={city} onChange={(e) => setCity(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle} htmlFor={`q-zip-${page}`}>ZIP</label>
            <input id={`q-zip-${page}`} name="zip" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="07102" value={zip} onChange={(e) => setZip(e.target.value)} style={inputStyle} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label style={labelStyle} htmlFor={`q-service-${page}`}>Service Needed</label>
            <select
              id={`q-service-${page}`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
            >
              <option value="" disabled>Select a service…</option>
              {SERVICES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle} htmlFor={`q-property-${page}`}>Property Type</label>
            <select id={`q-property-${page}`} name="property_type" defaultValue="" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
              <option value="" disabled>Select…</option>
              <option>House</option>
              <option>Townhome</option>
              <option>Condo / Apartment</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>

        {/* Progressive disclosure. Air Duct Cleaning */}
        {isDuct && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '12px', padding: '14px' }}>
            <div>
              <label style={labelStyle} htmlFor={`q-vents-${page}`}>Vents (approx.)</label>
              <input id={`q-vents-${page}`} name="vents" type="number" min={1} placeholder="12" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-returns-${page}`}>Returns</label>
              <input id={`q-returns-${page}`} name="returns" type="number" min={0} placeholder="2" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-furnace-${page}`}>Furnace Location</label>
              <input id={`q-furnace-${page}`} name="furnace_location" type="text" placeholder="Garage…" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-size-${page}`}>Home Size</label>
              <input id={`q-size-${page}`} name="property_size" type="text" placeholder="1,800 sqft" style={inputStyle} />
            </div>
          </div>
        )}

        {/* Progressive disclosure. Dryer Vent Cleaning */}
        {isDryer && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '12px', padding: '14px' }}>
            <div>
              <label style={labelStyle} htmlFor={`q-dryerloc-${page}`}>Dryer Location</label>
              <input id={`q-dryerloc-${page}`} name="dryer_location" type="text" placeholder="Laundry room…" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-extvent-${page}`}>Exterior Vent</label>
              <input id={`q-extvent-${page}`} name="exterior_vent_location" type="text" placeholder="Roof / wall…" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-length-${page}`}>Vent Length</label>
              <input id={`q-length-${page}`} name="vent_length" type="text" placeholder="~15 ft" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor={`q-problem-${page}`}>Current Problem</label>
              <input id={`q-problem-${page}`} name="dryer_problem" type="text" placeholder="Slow drying…" style={inputStyle} />
            </div>
          </div>
        )}

        <div>
          <span style={labelStyle}>Preferred Day *</span>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px', WebkitOverflowScrolling: 'touch' }}>
            {days.map((d, i) => {
              const selected = dayIdx === i;
              return (
                <button
                  key={d.human}
                  type="button"
                  onClick={() => setDayIdx(i)}
                  aria-pressed={selected}
                  style={{
                    flexShrink: 0, minWidth: '84px',
                    padding: '10px 6px', borderRadius: '11px', cursor: 'pointer',
                    background: selected ? '#FFD400' : '#fff',
                    border: selected ? '1.5px solid #e6bf00' : '1.5px solid #e2e2dc',
                    boxShadow: selected ? '0 6px 16px rgba(255,212,0,0.45)' : 'none',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ display: 'block', fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#111' }}>
                    {d.top}
                  </span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.76rem', color: selected ? '#3d3300' : '#777', marginTop: '2px' }}>
                    {d.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span style={labelStyle}>Time Window *</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
            {TIME_WINDOWS.map((t) => {
              const selected = timeWindow === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeWindow(t)}
                  aria-pressed={selected}
                  style={{
                    padding: '12px 8px', borderRadius: '11px', cursor: 'pointer',
                    background: selected ? '#FFD400' : '#fff',
                    border: selected ? '1.5px solid #e6bf00' : '1.5px solid #e2e2dc',
                    boxShadow: selected ? '0 6px 16px rgba(255,212,0,0.45)' : 'none',
                    fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700,
                    fontSize: '0.8rem', color: '#111',
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.76rem', color: '#888', margin: '8px 0 0' }}>
            We&apos;ll confirm your exact arrival time by phone.
          </p>
        </div>

        <div>
          <label style={labelStyle} htmlFor={`q-message-${page}`}>Message</label>
          <textarea
            id={`q-message-${page}`}
            name="message"
            placeholder="Tell us about your home and what you need…"
            rows={4}
            style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
          />
        </div>

        <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', color: '#666', lineHeight: 1.5, cursor: 'pointer' }}>
          <input type="checkbox" name="consent" required style={{ marginTop: '2px', width: '16px', height: '16px', accentColor: '#FFD400' }} />
          <span>I agree to be contacted by MOMO Air Care by phone, text, or email about my request. Msg &amp; data rates may apply; message frequency varies. Reply STOP to opt out, HELP for help. See our <a href="/privacy" target="_blank" rel="noopener" style={{ color: '#8f7300', textDecoration: 'underline' }}>Privacy Policy</a> and <a href="/terms" target="_blank" rel="noopener" style={{ color: '#8f7300', textDecoration: 'underline' }}>Terms</a>. *</span>
        </label>

        {status === 'error' && (
          <div role="alert" style={{ margin: 0, textAlign: 'center' }}>
            <p style={{ margin: '0 0 10px', fontSize: '0.85rem', fontWeight: 700, color: '#b3261e' }}>
              {errorMsg}
            </p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={SITE.phoneHref} className="btn-ripple" style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                letterSpacing: '0.07em', textTransform: 'uppercase',
                background: '#111', color: '#FFD400', textDecoration: 'none',
                padding: '11px 18px', borderRadius: '10px',
              }}>Call {SITE.phoneDisplay}</a>
              <a
                href={`sms:+18002602626?&body=${encodeURIComponent(`Hi MOMO Air Care, I'd like a quote for ${service || 'service'}${dayIdx >= 0 ? ` on ${days[dayIdx].human}` : ''}${timeWindow ? ` (${timeWindow})` : ''} at ${address || 'my address'}${city ? ', ' + city : ''}. My name is `)}`}
                className="btn-ripple"
                style={{
                  fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                  letterSpacing: '0.07em', textTransform: 'uppercase',
                  background: '#FFD400', color: '#111', textDecoration: 'none',
                  padding: '11px 18px', borderRadius: '10px',
                }}
              >Text Us Your Request</a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-ripple"
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: '12px',
            border: 'none',
            background: '#FFD400',
            color: '#111',
            fontFamily: 'var(--font-oswald), sans-serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: status === 'sending' ? 'wait' : 'pointer',
            opacity: status === 'sending' ? 0.7 : 1,
            boxShadow: '0 8px 26px rgba(255,212,0,0.45)',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
        >
          {status === 'sending' ? 'Sending…' : 'Get My Free Quote'}
        </button>
      </form>
    </GlowCard>
  );
}

// Full homepage/contact section: heading + big phone CTA + mascot + form.
export function Contact({ page = 'home' }: { page?: string }) {
  const isMobile = useIsMobile();

  return (
    <section
      style={{ background: '#F6F6F3', fontFamily: 'var(--font-inter), sans-serif', position: 'relative' }}
      className="px-6 pb-0 pt-16"
    >
      <div style={{ position: 'relative', zIndex: 1 }} className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#1a1a1a', borderRadius: '999px',
            padding: '7px 18px', marginBottom: '16px',
          }}>
            <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FFD400' }}>
              Let&apos;s Get Started
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-4" style={{ color: '#111', fontFamily: 'var(--font-fraunces), serif' }}>
            Ready to Breathe<br />Cleaner Air?
          </h2>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase" style={{ color: '#888' }}>
            Get your free quote today, same-week appointments available
          </p>
        </div>

        <div className="text-center mb-10">
          <span style={{
            display: 'inline-block',
            fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.72rem',
            letterSpacing: '0.26em', textTransform: 'uppercase', color: '#111',
            background: '#FFD400', borderRadius: '999px', padding: '6px 16px', marginBottom: '14px',
          }}>
            Call Us
          </span>
          <br />
          <a
            href={SITE.phoneHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(10px, 2vw, 16px)',
              textDecoration: 'none',
              lineHeight: 1,
            }}
          >
            <span aria-hidden="true" style={{
              width: 'clamp(40px, 7vw, 56px)', height: 'clamp(40px, 7vw, 56px)',
              borderRadius: '50%', background: '#FFD400', flexShrink: 0,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 22px rgba(255,212,0,0.55)',
            }}>
              <svg style={{ width: '52%', height: '52%' }} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span style={{
              fontFamily: 'var(--font-oswald), sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5.6vw, 3.4rem)',
              letterSpacing: '0.04em',
              color: '#111111',
              textShadow: '0 3px 0 #FFD400, 0 8px 22px rgba(0,0,0,0.15)',
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}>
              {SITE.phoneDisplay}
            </span>
          </a>
          <p style={{ marginTop: '12px', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888' }}>
            Tap to call · {SITE.hours}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'flex-end', gap: '0px', marginLeft: isMobile ? 0 : '-110px' }}>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/momo-giraffe.png"
            alt="MOMO Air Care giraffe mascot giving a thumbs up"
            width={200}
            height={300}
            loading="lazy"
            style={{
              width: isMobile ? '150px' : '200px',
              height: 'auto',
              maxWidth: '45%',
              order: isMobile ? 2 : 0,
              flexShrink: 0,
              objectFit: 'contain',
              objectPosition: 'bottom',
              marginBottom: isMobile ? '-2px' : '-6px',
              marginTop: isMobile ? '6px' : 0,
              filter: isMobile ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : undefined,
            }}
          />

          <div id="quote" style={{ flex: 1, width: isMobile ? '100%' : 'auto', order: isMobile ? 1 : 0 }}>
            <QuoteForm page={page} />
          </div>
        </div>

        {/* Footer strip inside contact section */}
        <footer style={{ textAlign: 'center', padding: '48px 0 96px' }}>
          <a
            href={`mailto:${SITE.email}`}
            style={{
              display: 'inline-block',
              marginBottom: '20px',
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: '0.85rem',
              color: '#666666',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              borderBottom: '1px solid #d5d5d0',
              paddingBottom: '1px',
            }}
          >
            {SITE.email}
          </a>
          <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', color: '#888888', letterSpacing: '0.05em', margin: 0 }}>
            {SITE.hours} · Serving {SITE.region}
          </p>
        </footer>
      </div>
    </section>
  );
}
