'use client';

import { useEffect, useRef } from 'react';
import { SparklesCore } from './SparklesCore';

const CITIES = [
  { name: 'Paterson',      lat: 40.917, lng: -74.172, dir: 'right', major: false },
  { name: 'Wayne',         lat: 40.925, lng: -74.277, dir: 'left',  major: false },
  { name: 'Hackensack',    lat: 40.886, lng: -74.044, dir: 'right', major: false },
  { name: 'Montclair',     lat: 40.826, lng: -74.209, dir: 'left',  major: false },
  { name: 'Morristown',    lat: 40.797, lng: -74.482, dir: 'left',  major: false },
  { name: 'Newark',        lat: 40.736, lng: -74.172, dir: 'right', major: true  },
  { name: 'Hoboken',       lat: 40.744, lng: -74.032, dir: 'right', major: false },
  { name: 'Jersey City',   lat: 40.718, lng: -74.043, dir: 'bottom',major: false },
  { name: 'Elizabeth',     lat: 40.664, lng: -74.211, dir: 'right', major: false },
  { name: 'Westfield',     lat: 40.659, lng: -74.347, dir: 'left',  major: false },
  { name: 'Woodbridge',    lat: 40.558, lng: -74.285, dir: 'right', major: false },
  { name: 'Edison',        lat: 40.519, lng: -74.412, dir: 'left',  major: false },
  { name: 'New Brunswick', lat: 40.486, lng: -74.452, dir: 'right', major: false },
  { name: 'Princeton',     lat: 40.357, lng: -74.667, dir: 'left',  major: false },
];

const I5_ROUTE = [
  [40.95, -74.17],
  [40.89, -74.11],
  [40.83, -74.12],
  [40.76, -74.15],
  [40.74, -74.17],
  [40.69, -74.20],
  [40.66, -74.21],
  [40.60, -74.25],
  [40.56, -74.29],
  [40.52, -74.38],
  [40.49, -74.45],
  [40.42, -74.57],
  [40.36, -74.67],
];

// Service area boundary, wraps around every city marker with padding
const SERVICE_AREA = [
  [41.06, -74.35],   // N, above Wayne
  [41.02, -74.00],   // NE, Bergen
  [40.78, -73.96],   // E, Hudson waterfront
  [40.62, -74.05],   // SE, Bayonne area
  [40.46, -74.20],   // S, Raritan Bay side
  [40.28, -74.58],   // S, below Princeton
  [40.33, -74.78],   // SW, west of Princeton
  [40.62, -74.62],   // W, Somerset hills
  [40.85, -74.60],   // NW, Morris County
  [41.06, -74.35],   // close
];

const CITY_CHIPS = [
  'Newark','Jersey City','Hoboken','Paterson','Clifton','Hackensack',
  'Wayne','Montclair','Elizabeth','Union','Edison','Woodbridge',
  'New Brunswick','Morristown','Princeton','Westfield','Bloomfield',
  'Nutley','Livingston','Summit','Cranford','Piscataway','Parsippany','Rahway',
];

const HIGHLIGHT_ICONS = {
  home: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><polyline points="9 21 9 12 15 12 15 21"/>
    </svg>
  ),
  bolt: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  map: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.18 2 2 0 012.2 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  ),
};

const HIGHLIGHTS = [
  { icon: 'home',  label: 'Residential & Commercial' },
  { icon: 'bolt',  label: 'Same-Day Appointments Available' },
  { icon: 'map',   label: 'Full I-5 Corridor Coverage' },
  { icon: 'phone', label: 'Free Phone Consultations' },
];

function LeafletMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    const ensureLeaflet = (): Promise<any> => {
      const w = window as any;
      if (w.L) return Promise.resolve(w.L);
      if (!document.querySelector('link[data-momo-leaflet]')) {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        css.setAttribute('data-momo-leaflet', '1');
        document.head.appendChild(css);
      }
      return new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-momo-leaflet]') as HTMLScriptElement | null;
        if (existing) {
          existing.addEventListener('load', () => resolve((window as any).L));
          existing.addEventListener('error', reject);
          return;
        }
        const js = document.createElement('script');
        js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        js.async = true;
        js.setAttribute('data-momo-leaflet', '1');
        js.onload = () => resolve((window as any).L);
        js.onerror = reject;
        document.head.appendChild(js);
      });
    };

    ensureLeaflet().then((L: any) => {
      if (cancelled || !L || !containerRef.current || mapRef.current) return;
      initMap(L);
    }).catch(() => { /* map is progressive enhancement */ });

    function initMap(L: any) {
      if (!containerRef.current || mapRef.current) return;

    // On touch devices, make the map static so finger gestures scroll the page
    // instead of getting "stuck" panning the map.
    const isTouch = window.matchMedia('(max-width: 768px)').matches
      || ('ontouchstart' in window && navigator.maxTouchPoints > 0);

    const map = L.map(containerRef.current, {
      center: [40.68, -74.35],
      zoom: 9,
      scrollWheelZoom: false,
      zoomControl: !isTouch,
      dragging: !isTouch,
      touchZoom: !isTouch,
      doubleClickZoom: !isTouch,
      boxZoom: !isTouch,
      keyboard: !isTouch,
      tap: !isTouch,
    });

    // OpenStreetMap standard, vibrant blue water, green terrain
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Service area polygon, vibrant gold fill
    L.polygon(SERVICE_AREA, {
      color: '#FFD400',
      weight: 2.5,
      opacity: 0.85,
      fillColor: '#FFD400',
      fillOpacity: 0.18,
      dashArray: '7, 5',
    }).addTo(map);

    // I-5 outer glow
    L.polyline(I5_ROUTE, {
      color: '#FFD400',
      weight: 16,
      opacity: 0.25,
    }).addTo(map);

    // I-5 main route
    L.polyline(I5_ROUTE, {
      color: '#e06b00',
      weight: 5,
      opacity: 1,
    }).addTo(map);

    // I-5 center dash
    L.polyline(I5_ROUTE, {
      color: '#fff',
      weight: 2,
      opacity: 0.7,
      dashArray: '5, 12',
    }).addTo(map);

    const makeIcon = (major: boolean) => {
      const size = major ? 22 : 16;
      const half = size / 2;
      return L.divIcon({
        className: '',
        html: `<div style="position:relative;width:${size}px;height:${size}px">
          ${major ? `<div style="position:absolute;inset:-5px;border-radius:50%;border:2.5px solid rgba(255,212,0,0.7);animation:momo-ping 2s ease-out infinite"></div>` : ''}
          <div style="width:${size}px;height:${size}px;background:radial-gradient(circle at 38% 35%,#FFE566,#FFD400 60%,#e06b00);border:${major ? 3.5 : 2.5}px solid #fff;border-radius:50%;box-shadow:0 0 0 ${major ? 3 : 2}px rgba(255,212,0,0.6),0 3px 12px rgba(0,0,0,0.35)"></div>
        </div>`,
        iconSize: [size, size],
        iconAnchor: [half, half],
      });
    };

    CITIES.forEach(city => {
      const offset = city.dir === 'left' ? [-10, 0] : city.dir === 'top' ? [0, -10] : city.dir === 'bottom' ? [0, 10] : [10, 0];
      L.marker([city.lat, city.lng], { icon: makeIcon(city.major) })
        .bindTooltip(city.name, {
          permanent: true,
          direction: city.dir,
          offset,
          className: 'momo-tip',
        })
        .addTo(map);
    });


      mapRef.current = map;
    }

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '460px',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 48px rgba(0,0,0,0.22)',
        touchAction: 'pan-y',
      }}
    />
  );
}

export function ServiceArea() {
  return (
    <section style={{
      background: '#ffffff',
      position: 'relative',
      padding: '80px 24px 100px',
      fontFamily: "var(--font-inter), sans-serif",
    }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <SparklesCore background="transparent" particleColor="#ffffff" particleDensity={50} minSize={0.5} maxSize={1.8} speed={0.7} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1080px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#1a1a1a', borderRadius: '999px',
            padding: '7px 18px', marginBottom: '16px',
          }}>
            <span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FFD400' }}>
              Where We Work
            </span>
          </div>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#111', fontFamily: "var(--font-fraunces), serif", margin: '0 0 14px', lineHeight: 1.1 }}>
            Our Service Area
          </h2>
          <p style={{ fontWeight: 600, fontSize: '1.05rem', color: '#333', margin: '0 0 12px' }}>
            Proudly Serving North & Central New Jersey
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666', maxWidth: '580px', margin: '0 auto', lineHeight: 1.8 }}>
            From the Hudson waterfront to Princeton, we provide professional air duct cleaning, dryer vent cleaning, chimney sweeping and HVAC services throughout the region.
          </p>
        </div>

        {/* Map */}
        <div style={{ marginBottom: '48px', borderRadius: '20px', overflow: 'hidden' }}>
          <LeafletMap />
        </div>

        {/* City chips + highlights row */}
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>

          <div style={{ flex: 1, minWidth: '280px', maxWidth: '560px' }}>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', color: '#111', margin: '0 0 16px' }}>
              Cities We Serve
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CITY_CHIPS.map(city => (
                <div key={city} style={{
                  background: '#F6F6F3',
                  border: '1px solid #e3e3e0',
                  borderRadius: '999px',
                  padding: '6px 15px',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  color: '#333',
                }}>
                  {city}
                </div>
              ))}
              <div style={{
                background: '#fafaf8',
                border: '1px dashed #d5d5d0',
                borderRadius: '999px',
                padding: '6px 15px',
                fontStyle: 'italic',
                fontSize: '0.78rem',
                color: '#999',
              }}>
                & surrounding communities
              </div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '280px', maxWidth: '440px' }}>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', color: '#111', margin: '0 0 16px' }}>
              What We Offer
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {HIGHLIGHTS.map(h => (
                <div key={h.label} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  background: '#F6F6F3',
                  border: '1px solid #e7e7e4',
                  borderRadius: '10px',
                  padding: '12px 18px',
                }}>
                  <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>{HIGHLIGHT_ICONS[h.icon as keyof typeof HIGHLIGHT_ICONS]}</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#333' }}>{h.label}</span>
                </div>
              ))}
              <div style={{
                marginTop: '6px',
                background: '#141414',
                borderRadius: '10px',
                padding: '14px 18px',
                border: '1px solid rgba(255,212,0,0.3)',
              }}>
                <p style={{ margin: '0 0 8px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  Not sure if we cover your area? Call us, we&apos;ll let you know right away.
                </p>
                <a href="tel:+18388882626" style={{
                  fontFamily: "var(--font-oswald), sans-serif", fontWeight: 700,
                  fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: '#FFD400', textDecoration: 'none',
                }}>
                  (838) 888-2626 →
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
