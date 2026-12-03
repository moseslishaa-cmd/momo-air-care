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
            alignItems: isMobile ? 'stretch' : 'flex-end', marginRight: isMobile ? 0 : '-110px',
          }}>

            <div style={{ flex: 1, minWidth: 0, width: isMobile ? '100%' : 'auto', order: isMobile ? 2 : 1, position: 'relative', zIndex: 1 }}>
              <BookingWizard page="home-booking" />
            </div>

            {/* On phones the mascot peeks from behind the top right corner of
                the card, so the form keeps its full width. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/momo-soeasy.webp"
              alt="MOMO Air Care giraffe mascot saying So Easy"
              width={200}
              height={300}
              loading="lazy"
              style={{
                width: isMobile ? '128px' : '200px',
                height: 'auto', maxWidth: '45%',
                order: isMobile ? 1 : 2, flexShrink: 0,
                alignSelf: isMobile ? 'flex-end' : undefined,
                objectFit: 'contain', objectPosition: 'bottom',
                marginBottom: isMobile ? '-66px' : '-6px',
                marginRight: isMobile ? '6px' : 0,
                position: 'relative', zIndex: 0,
                filter: isMobile ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : undefined,
              }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
