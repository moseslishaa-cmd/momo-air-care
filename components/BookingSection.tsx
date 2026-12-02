'use client';

import { Reveal } from './Reveal';
import { useIsMobile } from './useIsMobile';
import { YELLOW } from '@/lib/site';
import { BookingWizard } from './BookingWizard';

// Homepage booking section: heading + mascot + the shared BookingWizard.
export function BookingSection() {
  const isMobile = useIsMobile(1024);

  return (
    <section id="quote" style={{ background: '#F6F6F3', padding: isMobile ? '56px 20px 72px' : '92px 24px 110px' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>

        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '30px' : '44px' }}>
            <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: isMobile ? '1.9rem' : '2.7rem', color: '#0e0e0e', margin: 0, lineHeight: 1.1 }}>
              Schedule Your Service<span style={{ color: YELLOW }}>.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div style={{
            display: 'flex', flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'center' : 'flex-end', marginLeft: isMobile ? 0 : '-110px',
          }}>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/momo-giraffe.png"
              alt="MOMO Air Care giraffe mascot giving a thumbs up"
              width={200}
              height={300}
              loading="lazy"
              style={{
                width: isMobile ? '140px' : '200px',
                height: 'auto', maxWidth: '45%',
                order: isMobile ? 2 : 0, flexShrink: 0,
                objectFit: 'contain', objectPosition: 'bottom',
                marginBottom: isMobile ? '-2px' : '-6px',
                marginTop: isMobile ? '10px' : 0,
                filter: isMobile ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : undefined,
              }}
            />

            <div style={{ flex: 1, width: isMobile ? '100%' : 'auto', order: isMobile ? 1 : 0 }}>
              <BookingWizard page="home-booking" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
