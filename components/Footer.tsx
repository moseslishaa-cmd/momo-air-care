'use client';

import Link from 'next/link';
import { useIsMobile } from './useIsMobile';
import { SITE } from '@/lib/site';

const YELLOW = '#FFD400';

const COL_LINK: React.CSSProperties = {
  fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.82rem', color: 'rgba(255,255,255,0.62)',
  textDecoration: 'none', lineHeight: 2.1, display: 'block',
};
const COL_TITLE: React.CSSProperties = {
  fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '0.78rem',
  letterSpacing: '0.18em', textTransform: 'uppercase', color: YELLOW, marginBottom: '12px',
};

export function Footer() {
  const isMobile = useIsMobile(1024);

  return (
    <footer style={{ background: '#0c0c0c', padding: isMobile ? '48px 20px 110px' : '64px 24px 40px' }}>
      <div style={{
        maxWidth: '1160px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1.6fr 1fr 1fr 1fr',
        gap: isMobile ? '30px 18px' : '40px',
      }}>

        {/* Brand */}
        <div style={{ gridColumn: isMobile ? '1 / -1' : 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.1em', color: '#fff', textTransform: 'uppercase' }}>
              MOMO <span style={{ color: YELLOW }}>Air Care</span>
            </span>
          </div>
          <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, maxWidth: '300px', margin: '0 0 14px' }}>
            Air duct, dryer vent, furnace, and crawl space specialists serving {SITE.region}.
            Licensed, insured, and backed by a 100% satisfaction guarantee.
          </p>
          <a href={SITE.phoneHref} style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            textDecoration: 'none', margin: '2px 0 10px',
          }}>
            <span aria-hidden="true" style={{
              width: '30px', height: '30px', borderRadius: '50%', background: YELLOW,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 600, fontSize: '0.56rem',
                letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: '3px',
              }}>
                Call Us
              </span>
              <span style={{
                fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.18rem',
                letterSpacing: '0.06em', color: YELLOW, fontVariantNumeric: 'tabular-nums',
              }}>
                {SITE.phoneDisplay}
              </span>
            </span>
          </a>
          <a href={`mailto:${SITE.email}`} style={COL_LINK}>{SITE.email}</a>
          <span style={{ ...COL_LINK, cursor: 'default' }}>{SITE.hours}</span>
          <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '12px',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '10px', padding: '9px 14px', textDecoration: 'none',
          }}>
            <span style={{ color: '#EFB000', fontSize: '0.8rem', letterSpacing: '1.5px' }} aria-hidden="true">★★★★★</span>
            <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontWeight: 700, fontSize: '0.72rem', color: '#fff' }}>Review us on Google</span>
          </a>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <div style={COL_TITLE}>Quick Links</div>
          <Link href="/" style={COL_LINK}>Home</Link>
          <Link href="/#quote" style={COL_LINK}>All Services</Link>
          <Link href="/about" style={COL_LINK}>About Us</Link>
          <Link href="/guides" style={COL_LINK}>Homeowner Guides</Link>
          <Link href="/contact" style={COL_LINK}>Book Now</Link>
        </nav>

        {/* Services */}
        <nav aria-label="Services">
          <div style={COL_TITLE}>Services</div>
          <Link href="/air-duct-cleaning" style={COL_LINK}>Air Duct Cleaning</Link>
          <Link href="/dryer-vent-cleaning" style={COL_LINK}>Dryer Vent Cleaning</Link>
          <Link href="/furnace-cleaning" style={COL_LINK}>Furnace & Blower</Link>
          <Link href="/crawl-space-services" style={COL_LINK}>Crawl Space</Link>
          <Link href="/crawl-space-services" style={COL_LINK}>Insulation</Link>
          <Link href="/hvac-repair-inspection" style={COL_LINK}>HVAC Repair & Inspection</Link>
          <Link href="/furnace-repair" style={COL_LINK}>Furnace Repair</Link>
          <Link href="/furnace-installation" style={COL_LINK}>Furnace Installation</Link>
          <Link href="/heat-pump-services" style={COL_LINK}>Heat Pumps</Link>
          <Link href="/air-conditioning" style={COL_LINK}>Air Conditioning</Link>
        </nav>

        {/* Cities */}
        <nav aria-label="Cities served">
          <div style={COL_TITLE}>Cities Served</div>
          <Link href="/service-areas/newark" style={COL_LINK}>Newark</Link>
          <Link href="/service-areas/jersey-city" style={COL_LINK}>Jersey City</Link>
          <Link href="/service-areas/hoboken" style={COL_LINK}>Hoboken</Link>
          <Link href="/service-areas/paterson" style={COL_LINK}>Paterson</Link>
          <Link href="/service-areas/montclair" style={COL_LINK}>Montclair</Link>
          <Link href="/service-areas/edison" style={COL_LINK}>Edison</Link>
          <Link href="/service-areas/morristown" style={COL_LINK}>Morristown</Link>
          <Link href="/service-areas/princeton" style={COL_LINK}>Princeton</Link>
          <Link href="/service-areas/elizabeth" style={COL_LINK}>Elizabeth</Link>
          <Link href="/service-areas/hackensack" style={COL_LINK}>Hackensack</Link>
          <Link href="/service-areas/westfield" style={COL_LINK}>Westfield</Link>
          <Link href="/service-areas" style={{ ...COL_LINK, color: YELLOW, fontWeight: 700 }}>All service areas →</Link>
        </nav>
      </div>

      {/* Legal row */}
      <div style={{
        maxWidth: '1160px', margin: '36px auto 0', paddingTop: '22px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center', justifyContent: 'space-between', gap: '10px',
      }}>
        <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.74rem', color: 'rgba(255,255,255,0.4)' }}>
          © {new Date().getFullYear()} MOMO Air Care · All Rights Reserved · Licensed & Insured · NJ
        </span>
        <div style={{ display: 'flex', gap: '18px' }}>
          <Link href="/contact" style={{ ...COL_LINK, lineHeight: 1.4, fontSize: '0.74rem' }}>Privacy Policy</Link>
          <Link href="/contact" style={{ ...COL_LINK, lineHeight: 1.4, fontSize: '0.74rem' }}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
