'use client';

import { useEffect, useRef, useState } from 'react';

type Suggestion = { street: string; city: string; zip: string; label: string };

// Free OpenStreetMap-based suggestions (Photon), biased to New Jersey.
// If the service is unreachable the field keeps working as a plain input.
async function fetchSuggestions(q: string): Promise<Suggestion[]> {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q + ', New Jersey')}&limit=8&lat=40.72&lon=-74.25`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const json = await res.json();
  const out: Suggestion[] = [];
  for (const f of json.features || []) {
    const p = f.properties || {};
    if (p.state && p.state !== 'New Jersey') continue;
    if (p.country && p.country !== 'United States') continue;
    const street = [p.housenumber, p.street || p.name].filter(Boolean).join(' ');
    if (!street) continue;
    const city = p.city || p.town || p.village || p.district || '';
    const zip = p.postcode || '';
    const label = [street, city, zip].filter(Boolean).join(', ');
    if (!out.some((o) => o.label === label)) out.push({ street, city, zip, label });
    if (out.length >= 5) break;
  }
  return out;
}

export function AddressAutocomplete({
  id,
  value,
  onChange,
  onPick,
  inputStyle,
  placeholder = 'Start typing your address…',
  required = false,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  onPick: (s: { city: string; zip: string }) => void;
  inputStyle: React.CSSProperties;
  placeholder?: string;
  required?: boolean;
}) {
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const search = (q: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    if (q.trim().length < 3) {
      setItems([]);
      setOpen(false);
      return;
    }
    timer.current = window.setTimeout(async () => {
      try {
        const found = await fetchSuggestions(q);
        setItems(found);
        setOpen(found.length > 0);
      } catch {
        // Suggestions are a convenience; typing by hand always works.
      }
    }, 300);
  };

  return (
    <div ref={wrap} style={{ position: 'relative' }}>
      <input
        id={id}
        name="address"
        type="text"
        required={required}
        autoComplete="street-address"
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          search(e.target.value);
        }}
        onFocus={() => {
          if (items.length > 0) setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        style={inputStyle}
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
      />
      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 40,
            background: '#fff', border: '1.5px solid #e2e2dc', borderRadius: '12px',
            boxShadow: '0 18px 44px rgba(0,0,0,0.16)', overflow: 'hidden',
          }}
        >
          {items.map((s) => (
            <button
              key={s.label}
              type="button"
              role="option"
              aria-selected="false"
              onClick={() => {
                onChange(s.street);
                onPick({ city: s.city, zip: s.zip });
                setOpen(false);
              }}
              style={{
                display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer',
                background: '#fff', border: 'none', borderBottom: '1px solid #f2f2ee',
                padding: '11px 14px',
                fontFamily: 'var(--font-inter), sans-serif', fontSize: '0.85rem', color: '#222',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#FFFBE6'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
            >
              <span style={{ fontWeight: 700 }}>{s.street}</span>
              {(s.city || s.zip) && (
                <span style={{ color: '#888' }}>{' '}· {[s.city, s.zip].filter(Boolean).join(', ')}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
