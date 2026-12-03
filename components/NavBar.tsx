'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from './useIsMobile';
import { SITE } from '@/lib/site';

const YELLOW = '#FFD400';

const SERVICE_LINKS = [
  { label: 'Air Duct Cleaning', href: '/air-duct-cleaning' },
  { label: 'Dryer Vent Cleaning', href: '/dryer-vent-cleaning' },
  { label: 'Furnace Cleaning', href: '/furnace-cleaning' },
  { label: 'Crawl Space Services', href: '/crawl-space-services' },
  { label: 'HVAC Repair & Inspection', href: '/hvac-repair-inspection' },
  { label: 'Furnace Repair', href: '/furnace-repair' },
  { label: 'Furnace Installation', href: '/furnace-installation' },
  { label: 'Heat Pumps & Mini-Splits', href: '/heat-pump-services' },
  { label: 'AC Repair & Installation', href: '/air-conditioning' },
];

const MAIN_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function NavBar() {
  const isMobile = useIsMobile(1024);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkStyle: React.CSSProperties = {
    fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.78rem',
    letterSpacing: '0.02em', color: '#444', textDecoration: 'none', whiteSpace: 'nowrap',
  };

  return (
    <header id="top" style={{ position: 'sticky', top: 0, zIndex: 5000 }}>

      {/* Main nav, shrinks slightly when scrolled */}
      <nav style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid #ececea',
        boxShadow: scrolled ? '0 6px 24px rgba(0,0,0,0.07)' : 'none',
        transition: 'box-shadow 0.25s',
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: isMobile
            ? (scrolled ? '9px 16px' : '12px 16px')
            : (scrolled ? '10px 24px' : '14px 24px'),
          gap: '14px',
          transition: 'padding 0.25s',
        }}>
          {/* Logo */}
          <Link href="/" aria-label="MOMO Air Care, home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-nav.png"
              alt="MOMO Air Care"
              style={{ height: isMobile ? (scrolled ? '42px' : '52px') : (scrolled ? '52px' : '66px'), width: 'auto', display: 'block', transition: 'height 0.25s' }}
            />
          </Link>

          {/* Desktop links */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Link href="/" style={linkStyle}>Home</Link>

              {/* Services dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((v) => !v)}
                  style={{ ...linkStyle, background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px', padding: 0 }}
                >
                  Services <span aria-hidden="true" style={{ fontSize: '0.6rem' }}>▼</span>
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16 }}
                      style={{
                        position: 'absolute', top: '100%', left: '-14px', paddingTop: '12px', zIndex: 10,
                      }}
                    >
                      <div style={{
                        background: '#fff', border: '1px solid #ececea', borderRadius: '14px',
                        boxShadow: '0 18px 44px rgba(0,0,0,0.12)', padding: '8px', minWidth: '230px',
                      }}>
                        {SERVICE_LINKS.map((s) => (
                          <Link key={s.href} href={s.href} style={{
                            display: 'block', padding: '11px 14px', borderRadius: '9px',
                            fontFamily: 'var(--font-inter), sans-serif', fontWeight: 600, fontSize: '0.82rem',
                            color: '#333', textDecoration: 'none',
                          }}
                            onMouseEnter={(e) => { (e.target as HTMLElement).style.background = '#FAFAF3'; }}
                            onMouseLeave={(e) => { (e.target as HTMLElement).style.background = 'transparent'; }}
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {MAIN_LINKS.slice(1).map((l) => (
                <Link key={l.label} href={l.href} style={linkStyle}>{l.label}</Link>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            {!isMobile && (
              <a
                href={SITE.phoneHref}
                aria-label={`Call MOMO Air Care at ${SITE.phoneDisplay}`}
                className="btn-ripple"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  background: '#111', borderRadius: '9px', padding: '7px 18px 7px 14px',
                  textDecoration: 'none', whiteSpace: 'nowrap', cursor: 'pointer',
                  boxShadow: '0 3px 10px rgba(0,0,0,0.12)',
                  transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#000';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.28)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#111';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 3px 10px rgba(0,0,0,0.12)';
                }}
              >
                <span aria-hidden="true" style={{
                  width: '30px', height: '30px', borderRadius: '50%', background: YELLOW,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(255,212,0,0.45)',
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1 }}>
                  <span style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 600, fontSize: '0.55rem',
                    letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)', marginBottom: '3px',
                  }}>
                    Call Us
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.08rem',
                    letterSpacing: '0.06em', color: YELLOW, fontVariantNumeric: 'tabular-nums',
                  }}>
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>
            )}
            <Link href="/contact" className="btn-ripple" style={{
              fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700,
              fontSize: isMobile ? '0.74rem' : '0.86rem', letterSpacing: '0.06em', textTransform: 'uppercase',
              background: YELLOW, color: '#111', textDecoration: 'none',
              padding: isMobile ? '10px 12px' : '11px 20px', borderRadius: '9px',
              boxShadow: '0 4px 16px rgba(255,212,0,0.5)', whiteSpace: 'nowrap',
            }}>
              Book Now
            </Link>

            {isMobile && (
              <button aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)} style={{
                width: '40px', height: '40px', borderRadius: '9px',
                background: '#111', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={YELLOW} strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  {open
                    ? <><line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" /></>
                    : <><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>}
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobile && open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26 }}
              style={{ overflow: 'hidden', background: '#fff', borderTop: '1px solid #f0f0ee' }}
            >
              <div className="mobile-menu-scroll" style={{ padding: '10px 18px 20px', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.66rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', padding: '10px 2px 10px' }}>Services</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '9px' }}>
                  {SERVICE_LINKS.map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                      fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.8rem',
                      color: '#1c1c1c', textDecoration: 'none', lineHeight: 1.3,
                      background: '#FAFAF7', border: '1px solid #ececea', borderRadius: '12px',
                      padding: '13px 12px', display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <span aria-hidden="true" style={{ width: '6px', height: '6px', borderRadius: '50%', background: YELLOW, flexShrink: 0 }} />
                      {l.label}
                    </Link>
                  ))}
                </div>
                <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.66rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', padding: '18px 2px 10px' }}>Company</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {MAIN_LINKS.map((l) => (
                    <Link key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
                      fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.82rem',
                      color: '#222', textDecoration: 'none',
                      background: '#fff', border: '1.5px solid #e2e2de', borderRadius: '999px',
                      padding: '9px 16px',
                    }}>{l.label}</Link>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
                  <a href={SITE.phoneHref} onClick={() => setOpen(false)} className="btn-ripple" style={{
                    flex: 1, textAlign: 'center',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                    background: '#111', color: YELLOW, textDecoration: 'none',
                    padding: '14px 8px', borderRadius: '12px', whiteSpace: 'nowrap',
                    fontVariantNumeric: 'tabular-nums',
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={YELLOW} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    {SITE.phoneDisplay}
                  </a>
                  <Link href="/contact" onClick={() => setOpen(false)} className="btn-ripple" style={{
                    flex: 1, textAlign: 'center',
                    fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.95rem',
                    letterSpacing: '0.07em', textTransform: 'uppercase',
                    background: YELLOW, color: '#111', textDecoration: 'none',
                    padding: '14px 10px', borderRadius: '12px', whiteSpace: 'nowrap',
                    boxShadow: '0 6px 18px rgba(255,212,0,0.4)',
                  }}>
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
