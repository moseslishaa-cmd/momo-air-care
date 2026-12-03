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
      alignItems: isMobile ? 'center' : 'flex-end',
      marginLeft: isMobile ? 0 : '-120px',
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/momo-thumbs.webp"
        alt="MOMO the giraffe giving a thumbs up"
        width={150}
        height={225}
        loading="lazy"
        style={{
          width: isMobile ? '120px' : '150px',
          height: 'auto', maxWidth: '40%',
          order: isMobile ? 2 : 0, flexShrink: 0,
          objectFit: 'contain', objectPosition: 'bottom',
          marginBottom: '-2px',
          marginTop: isMobile ? '10px' : 0,
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.18))',
        }}
      />
      <div style={{ flex: 1, width: isMobile ? '100%' : 'auto', order: isMobile ? 1 : 0, minWidth: 0 }}>
        <BookingWizard page={page} fixedService={fixedService} />
      </div>
    </div>
  );
}
