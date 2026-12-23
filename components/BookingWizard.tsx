'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useIsMobile } from './useIsMobile';
import { SITE, YELLOW } from '@/lib/site';
import { submitLead } from '@/lib/submitLead';
import { buildDays, TIME_WINDOWS } from '@/lib/scheduling';
import { AddressAutocomplete } from './AddressAutocomplete';

const SERVICES = [
  { label: 'Air Duct Cleaning', img: '/service-airduct.jpg', note: '$179 whole home' },
  { label: 'Dryer Vent Cleaning', img: '/service-dryer.jpg', note: '$98 flat' },
  { label: 'HVAC Repair & Inspection', img: '/service-furnace.jpg', note: 'Free estimate' },
];

const PROPERTY_TYPES = ['House', 'Townhome', 'Condo / Apartment', 'Commercial'];

const ALL_STEPS = ['Service', 'Day & Time', 'Your Details'];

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
};

function StepBadge({ n, label, state, onClick }: { n: number; label: string; state: 'done' | 'active' | 'todo'; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'transparent', border: 'none', padding: 0,
        cursor: onClick ? 'pointer' : 'default',
        opacity: state === 'todo' ? 0.45 : 1,
      }}
    >
      <span style={{
        width: '26px', height: '26px', borderRadius: '50%', flexShrink: 0,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: state === 'todo' ? '#eeeee9' : YELLOW,
        color: '#111',
        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.78rem',
      }}>
        {state === 'done' ? '✓' : n}
      </span>
      <span style={{
        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.72rem',
        letterSpacing: '0.12em', textTransform: 'uppercase', color: '#222', whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
    </button>
  );
}

// The site-wide booking wizard: pick a service → pick a day + time window → details.
// With fixedService the service step is skipped and the service is locked to the page.
export function BookingWizard({ page, fixedService }: { page: string; fixedService?: string }) {
  const router = useRouter();
  // Day strip scrolling (arrow buttons flank the strip so customers see
  // there are more days to pick from).
  const dayStripRef = useRef<HTMLDivElement>(null);
  const [dayArrows, setDayArrows] = useState({ left: false, right: true });
  const updateDayArrows = () => {
    const el = dayStripRef.current;
    if (!el) return;
    setDayArrows({
      left: el.scrollLeft > 4,
      right: el.scrollLeft < el.scrollWidth - el.clientWidth - 4,
    });
  };
  const scrollDays = (dir: number) => {
    const el = dayStripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  const isMobile = useIsMobile(1024);
  const firstStep = fixedService ? 1 : 0;
  const [step, setStep] = useState(firstStep);
  const [services, setServices] = useState<string[]>(fixedService ? [fixedService] : []);
  const [dayIdx, setDayIdx] = useState(-1);
  const [timeWindow, setTimeWindow] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentName, setSentName] = useState('');

  const days = useMemo(buildDays, []);

  const toggleService = (label: string) => {
    setServices((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, unknown> = Object.fromEntries(fd.entries());
    payload.service = services.join(' + ');
    payload.preferred_date = dayIdx >= 0 ? days[dayIdx].human : '';
    payload.time_window = timeWindow;
    if (propertyType) payload.property_type = propertyType;
    payload.page = page;
    setStatus('sending');
    setErrorMsg('');
    const res = await submitLead(payload);
    if (res.ok) {
      // Hand the booking summary to the thank-you page without putting any
      // personal data in the URL.
      try {
        sessionStorage.setItem('momo-booking', JSON.stringify({
          name: String(payload.name || '').split(' ')[0],
          service: services.join(' + '),
          day: dayIdx >= 0 ? days[dayIdx].human : '',
          time: timeWindow,
        }));
      } catch { /* private mode: the thank-you page just stays generic */ }
      setSentName(String(payload.name || '').split(' ')[0]);
      setStatus('success');
      router.push('/thank-you');
    } else {
      setErrorMsg(res.error || `Something went wrong. Please call us at ${SITE.phoneDisplay}.`);
      setStatus('error');
    }
  };

  const summaryChip = (text: string, goTo: number) => (
    <button
      type="button"
      onClick={() => setStep(goTo)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        background: '#FAFAF7', border: '1px solid #e7e7e0', borderRadius: '999px',
        padding: '7px 14px', cursor: 'pointer',
        fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', fontWeight: 700, color: '#333',
      }}
    >
      {text}
      <span style={{ color: '#8f7300', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Edit</span>
    </button>
  );

  const fixedChip = fixedService ? (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: '#111', borderRadius: '999px', padding: '7px 14px',
      fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', fontWeight: 700, color: YELLOW,
    }}>{fixedService}</span>
  ) : null;

  const backBtn = (goTo: number) => (
    <button
      type="button"
      onClick={() => setStep(goTo)}
      style={{
        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
        letterSpacing: '0.09em', textTransform: 'uppercase',
        background: 'transparent', color: '#555', border: '1.5px solid #dcdcd7',
        padding: '13px 22px', borderRadius: '10px', cursor: 'pointer',
      }}
    >
      ← Back
    </button>
  );

  return (
    <div style={{
      width: '100%',
      background: '#fff', border: '1px solid #ececea', borderRadius: '22px',
      boxShadow: '0 10px 34px rgba(0,0,0,0.07)',
      padding: isMobile ? '22px 18px 26px' : '30px 34px 34px',
      overflow: 'hidden',
      boxSizing: 'border-box',
    }}>

      {status === 'success' ? (
        <div style={{ textAlign: 'center', padding: '28px 8px' }} role="status">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/momo-thumbs.webp"
            alt=""
            aria-hidden="true"
            width={120}
            height={180}
            style={{
              width: '120px', height: 'auto', display: 'block',
              margin: '0 auto 12px',
              filter: 'drop-shadow(0 12px 24px rgba(255,212,0,0.45))',
            }}
          />
          <h3 style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.4rem', color: '#111', margin: '0 0 10px', letterSpacing: '0.04em' }}>
            Booking Request Sent{sentName ? `, ${sentName}` : ''}!
          </h3>
          <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.95rem', color: '#555', lineHeight: 1.7, margin: 0, maxWidth: '460px', marginLeft: 'auto', marginRight: 'auto' }}>
            {services.join(' + ')} · {dayIdx >= 0 ? days[dayIdx].human : ''} · {timeWindow}.<br />
            We&apos;ll call you shortly to confirm your visit. Need it now? Call{' '}
            <a href={SITE.phoneHref} style={{ color: '#8f7300', fontWeight: 800 }}>{SITE.phoneDisplay}</a>.
          </p>
        </div>
      ) : (
        <>
          {/* Progress */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '8px', marginBottom: '6px', flexWrap: 'wrap',
          }}>
            {ALL_STEPS.map((label, i) => {
              if (fixedService && i === 0) return null;
              const n = fixedService ? i : i + 1;
              return (
                <StepBadge
                  key={label}
                  n={n}
                  label={isMobile && i !== step ? '' : label}
                  state={i < step ? 'done' : i === step ? 'active' : 'todo'}
                  onClick={i < step && i >= firstStep ? () => setStep(i) : undefined}
                />
              );
            })}
          </div>
          <div style={{ height: '4px', background: '#eeeee9', borderRadius: '999px', marginBottom: '22px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '999px', background: YELLOW,
              width: `${((step + 1 - firstStep) / (3 - firstStep)) * 100}%`, transition: 'width 0.35s ease',
            }} />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ duration: 0.26, ease: [0.22, 0.61, 0.36, 1] }}
            >

              {step === 0 && !fixedService && (
                <div>
                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1.05rem', color: '#111', margin: '0 0 4px' }}>
                    What do you need cleaned?
                  </h3>
                  <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.82rem', color: '#888', margin: '0 0 14px' }}>
                    Pick as many as you need, one visit, one team.
                  </p>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
                    gap: isMobile ? '12px' : '16px',
                  }}>
                    {SERVICES.map((s) => {
                      const selected = services.includes(s.label);
                      return (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => toggleService(s.label)}
                          aria-pressed={selected}
                          style={{
                            position: 'relative', padding: 0, textAlign: 'left', cursor: 'pointer',
                            background: '#fff', border: 'none', borderRadius: '14px', overflow: 'hidden',
                            boxShadow: selected
                              ? `0 0 0 3px ${YELLOW}, 0 10px 26px rgba(0,0,0,0.12)`
                              : '0 0 0 1px #ececea, 0 4px 14px rgba(0,0,0,0.05)',
                            transition: 'box-shadow 0.18s, transform 0.18s',
                          }}
                          onMouseEnter={isMobile ? undefined : (e) => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
                          onMouseLeave={isMobile ? undefined : (e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={s.img}
                            alt=""
                            loading="lazy"
                            style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
                          />
                          {s.note && (
                            <span style={{
                              position: 'absolute', top: '10px', left: '10px',
                              background: '#111', color: YELLOW, borderRadius: '999px',
                              padding: '5px 12px', fontFamily: 'var(--font-oswald), sans-serif',
                              fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                            }}>{s.note}</span>
                          )}
                          {selected && (
                            <span style={{
                              position: 'absolute', top: '8px', right: '8px',
                              width: '24px', height: '24px', borderRadius: '50%',
                              background: YELLOW, color: '#111',
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              fontWeight: 900, fontSize: '0.8rem',
                            }} aria-hidden="true">✓</span>
                          )}
                          <span style={{
                            display: 'block', padding: isMobile ? '10px 12px 12px' : '12px 14px 14px',
                            fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800,
                            fontSize: isMobile ? '0.8rem' : '0.88rem', color: '#111', lineHeight: 1.3,
                          }}>
                            {s.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService('Not Sure. Need Advice')}
                    aria-pressed={services.includes('Not Sure. Need Advice')}
                    style={{
                      marginTop: '14px', width: '100%', cursor: 'pointer',
                      background: services.includes('Not Sure. Need Advice') ? '#FFF7CC' : '#FAFAF7',
                      border: services.includes('Not Sure. Need Advice') ? `1.5px solid ${YELLOW}` : '1.5px dashed #d8d8d0',
                      borderRadius: '12px',
                      padding: '13px 16px',
                      fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.85rem',
                      color: services.includes('Not Sure. Need Advice') ? '#111' : '#555',
                    }}
                  >
                    Not sure what you need? Get free advice, we&apos;ll figure it out together.
                  </button>
                  <button
                    type="button"
                    disabled={services.length === 0}
                    onClick={() => setStep(1)}
                    className="btn-ripple"
                    style={{
                      marginTop: '16px', width: '100%',
                      fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      background: services.length > 0 ? YELLOW : '#eeeee9',
                      color: services.length > 0 ? '#111' : '#999',
                      border: 'none', borderRadius: '10px', padding: '15px 20px',
                      cursor: services.length > 0 ? 'pointer' : 'not-allowed',
                      boxShadow: services.length > 0 ? '0 8px 22px rgba(255,212,0,0.45)' : 'none',
                      transition: 'background 0.2s, box-shadow 0.2s',
                    }}
                  >
                    {services.length > 1 ? `Continue with ${services.length} services →` : 'Continue →'}
                  </button>
                </div>
              )}

              {step === 1 && (
                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                    {fixedService ? fixedChip : summaryChip(services.join(' + '), 0)}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1.05rem', color: '#111', margin: '0 0 14px' }}>
                    Pick a day
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      aria-label="Show earlier days"
                      onClick={() => scrollDays(-1)}
                      disabled={!dayArrows.left}
                      style={{
                        flexShrink: 0, width: '36px', height: '36px', borderRadius: '50%',
                        background: '#111', color: YELLOW, border: 'none',
                        fontSize: '1.15rem', lineHeight: 1, fontWeight: 700,
                        cursor: dayArrows.left ? 'pointer' : 'default',
                        opacity: dayArrows.left ? 1 : 0.22,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'opacity 0.2s',
                      }}
                    >‹</button>
                    <div
                      ref={dayStripRef}
                      onScroll={updateDayArrows}
                      style={{
                        display: 'flex', gap: '8px', flex: 1, minWidth: 0,
                        overflowX: 'auto', paddingBottom: '6px',
                        WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none',
                      }}
                    >
                    {days.map((d, i) => {
                      const selected = dayIdx === i;
                      return (
                        <button
                          key={d.human}
                          type="button"
                          onClick={() => setDayIdx(i)}
                          aria-pressed={selected}
                          style={{
                            flexShrink: 0, minWidth: '86px',
                            padding: '10px 6px', borderRadius: '11px', cursor: 'pointer',
                            background: selected ? YELLOW : '#fff',
                            border: selected ? '1.5px solid #e6bf00' : '1.5px solid #e2e2dc',
                            boxShadow: selected ? '0 6px 16px rgba(255,212,0,0.45)' : 'none',
                            textAlign: 'center',
                          }}
                        >
                          <span style={{ display: 'block', fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#111' }}>
                            {d.top}
                          </span>
                          <span style={{ display: 'block', fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.78rem', color: selected ? '#3d3300' : '#777', marginTop: '2px' }}>
                            {d.sub}
                          </span>
                        </button>
                      );
                    })}
                    </div>
                    <button
                      type="button"
                      aria-label="Show more days"
                      onClick={() => scrollDays(1)}
                      disabled={!dayArrows.right}
                      style={{
                        flexShrink: 0, width: '36px', height: '36px', borderRadius: '50%',
                        background: '#111', color: YELLOW, border: 'none',
                        fontSize: '1.15rem', lineHeight: 1, fontWeight: 700,
                        cursor: dayArrows.right ? 'pointer' : 'default',
                        opacity: dayArrows.right ? 1 : 0.22,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'opacity 0.2s',
                      }}
                    >›</button>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1.05rem', color: '#111', margin: '20px 0 14px' }}>
                    Pick a time window
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)', gap: '10px' }}>
                    {TIME_WINDOWS.map((t) => {
                      const selected = timeWindow === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeWindow(t)}
                          aria-pressed={selected}
                          style={{
                            padding: '13px 8px', borderRadius: '11px', cursor: 'pointer',
                            gridColumn: isMobile && t === 'Flexible / ASAP' ? '1 / -1' : undefined,
                            background: selected ? YELLOW : '#fff',
                            border: selected ? '1.5px solid #e6bf00' : '1.5px solid #e2e2dc',
                            boxShadow: selected ? '0 6px 16px rgba(255,212,0,0.45)' : 'none',
                            fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700,
                            fontSize: '0.8rem', color: '#111', whiteSpace: 'nowrap',
                          }}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', color: '#888', margin: '14px 0 0' }}>
                    We&apos;ll confirm your exact arrival time by phone.
                  </p>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    {!fixedService && backBtn(0)}
                    <button
                      type="button"
                      disabled={dayIdx < 0 || !timeWindow}
                      onClick={() => setStep(2)}
                      className="btn-ripple"
                      style={{
                        flex: 1,
                        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        background: dayIdx >= 0 && timeWindow ? YELLOW : '#eeeee9',
                        color: dayIdx >= 0 && timeWindow ? '#111' : '#999',
                        border: 'none', borderRadius: '10px', padding: '15px 20px',
                        cursor: dayIdx >= 0 && timeWindow ? 'pointer' : 'not-allowed',
                        boxShadow: dayIdx >= 0 && timeWindow ? '0 8px 22px rgba(255,212,0,0.45)' : 'none',
                        transition: 'background 0.2s, box-shadow 0.2s',
                      }}
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                    {fixedService ? fixedChip : summaryChip(services.join(' + '), 0)}
                    {dayIdx >= 0 && summaryChip(`${days[dayIdx].top === 'Today' || days[dayIdx].top === 'Tomorrow' ? days[dayIdx].top : days[dayIdx].human.split(',')[0]} · ${days[dayIdx].sub}`, 1)}
                    {timeWindow && summaryChip(timeWindow, 1)}
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 800, fontSize: '1.05rem', color: '#111', margin: '0 0 14px' }}>
                    Where do we send the team?
                  </h3>

                  {/* Honeypot, hidden from real users */}
                  <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
                    <label>
                      Company
                      <input name="company" type="text" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-name-${page}`}>Full Name *</label>
                      <input id={`bk-name-${page}`} name="name" type="text" required autoComplete="name" placeholder="John Smith" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-phone-${page}`}>Phone *</label>
                      <input id={`bk-phone-${page}`} name="phone" type="tel" required autoComplete="tel" placeholder="(800) 000-0000" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-email-${page}`}>Email</label>
                      <input id={`bk-email-${page}`} name="email" type="email" autoComplete="email" placeholder="you@email.com" style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-address-${page}`}>Service Address *</label>
                      <AddressAutocomplete
                        id={`bk-address-${page}`}
                        required
                        value={address}
                        onChange={setAddress}
                        onPick={({ city: c, zip: z }) => { if (c) setCity(c); if (z) setZip(z); }}
                        inputStyle={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-city-${page}`}>City</label>
                      <input id={`bk-city-${page}`} name="city" type="text" autoComplete="address-level2" placeholder="Newark" value={city} onChange={(e) => setCity(e.target.value)} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor={`bk-zip-${page}`}>ZIP</label>
                      <input id={`bk-zip-${page}`} name="zip" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="07102" value={zip} onChange={(e) => setZip(e.target.value)} style={inputStyle} />
                    </div>
                  </div>

                  <div style={{ margin: '16px 0 0' }}>
                    <span style={labelStyle}>Property Type</span>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {PROPERTY_TYPES.map((p) => {
                        const selected = propertyType === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPropertyType(selected ? '' : p)}
                            aria-pressed={selected}
                            style={{
                              padding: '9px 16px', borderRadius: '999px', cursor: 'pointer',
                              background: selected ? '#111' : '#fff',
                              color: selected ? YELLOW : '#444',
                              border: '1.5px solid ' + (selected ? '#111' : '#e2e2dc'),
                              fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                            }}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ margin: '16px 0 0' }}>
                    <label style={labelStyle} htmlFor={`bk-message-${page}`}>Anything we should know?</label>
                    <textarea
                      id={`bk-message-${page}`}
                      name="message"
                      placeholder="Gate codes, pets, problem details…"
                      rows={2}
                      style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                    />
                  </div>

                  <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.78rem', color: '#666', lineHeight: 1.5, cursor: 'pointer', margin: '16px 0 0' }}>
                    <input type="checkbox" name="consent" required style={{ marginTop: '2px', width: '16px', height: '16px', accentColor: YELLOW }} />
                    <span>I agree to be contacted by MOMO Air Care by phone, text, or email about my request. Msg &amp; data rates may apply; message frequency varies. Reply STOP to opt out, HELP for help. See our <a href="/privacy" target="_blank" rel="noopener" style={{ color: '#8f7300', textDecoration: 'underline' }}>Privacy Policy</a> and <a href="/terms" target="_blank" rel="noopener" style={{ color: '#8f7300', textDecoration: 'underline' }}>Terms</a>. *</span>
                  </label>

                  {status === 'error' && (
                    <div role="alert" style={{ margin: '14px 0 0', textAlign: 'center' }}>
                      <p style={{ margin: '0 0 10px', fontSize: '0.85rem', fontWeight: 700, color: '#b3261e' }}>
                        {errorMsg}
                      </p>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href={SITE.phoneHref} className="btn-ripple" style={{
                          fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                          letterSpacing: '0.07em', textTransform: 'uppercase',
                          background: '#111', color: YELLOW, textDecoration: 'none',
                          padding: '11px 18px', borderRadius: '10px',
                        }}>Call {SITE.phoneDisplay}</a>
                        {isMobile && (
                          <a
                            href={`sms:+18002602626?&body=${encodeURIComponent(`Hi MOMO Air Care, I'd like to book: ${services.join(' + ')} on ${dayIdx >= 0 ? days[dayIdx].human : ''} (${timeWindow}). My name is `)}`}
                            className="btn-ripple"
                            style={{
                              fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                              letterSpacing: '0.07em', textTransform: 'uppercase',
                              background: YELLOW, color: '#111', textDecoration: 'none',
                              padding: '11px 18px', borderRadius: '10px',
                            }}
                          >Text Us Your Request</a>
                        )}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
                    {backBtn(1)}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-ripple"
                      style={{
                        flex: 1,
                        fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.02rem',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        background: YELLOW, color: '#111', border: 'none', borderRadius: '10px',
                        padding: '16px 20px',
                        cursor: status === 'sending' ? 'wait' : 'pointer',
                        opacity: status === 'sending' ? 0.7 : 1,
                        boxShadow: '0 8px 26px rgba(255,212,0,0.45)',
                      }}
                    >
                      {status === 'sending' ? 'Sending…' : 'Book My Visit'}
                    </button>
                  </div>
                </form>
              )}

            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
