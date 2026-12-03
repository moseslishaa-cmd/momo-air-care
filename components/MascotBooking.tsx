'use client';

import { BookingWizard } from './BookingWizard';
import { useIsMobile } from './useIsMobile';

// The brand giraffe standing next to the shared booking wizard. Used on the
// closing booking section of every content page (service, city, combo, guide,
// contact). The homepage BookingSection keeps its own larger variant.
export function MascotBooking({ page, fixedService }: { page: string; fixedService?: string }) {
  const isMobile = useIsMobile(1024);
  return (
    <div style={{
      display: 'flex', flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'stretch' : 'flex-end',
      marginLeft: isMobile ? 0 : '-120px',
    }}>
      {/* On phones the mascot peeks from behind the top left corner of the
          card, so the form keeps its full width. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/momo-thumbs.webp"
        alt="MOMO the giraffe giving a thumbs up"
        width={150}
        height={225}
        loading="lazy"
        style={{
          width: isMobile ? '104px' : '150px',
          height: 'auto', maxWidth: '40%',
          order: 0, flexShrink: 0,
          alignSelf: isMobile ? 'flex-start' : undefined,
          objectFit: 'contain', objectPosition: 'bottom',
          marginBottom: isMobile ? '-54px' : '-2px',
          marginLeft: isMobile ? '6px' : 0,
          position: 'relative', zIndex: 0,
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.18))',
        }}
      />
      <div style={{ flex: 1, width: isMobile ? '100%' : 'auto', order: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
        <BookingWizard page={page} fixedService={fixedService} />
      </div>
    </div>
  );
}
