import type { Metadata } from 'next';
import { list } from '@vercel/blob';

// Private leads inbox for the owner. Access requires the LEADS_ADMIN_KEY env
// value as ?key=... . Never linked from the site, never indexed.
export const metadata: Metadata = {
  title: 'Leads Inbox',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

type Lead = Record<string, string>;

const CORE_FIELDS: Array<[string, string]> = [
  ['received_at', 'Received'],
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['service', 'Service'],
  ['preferred_date', 'Day'],
  ['time_window', 'Time'],
  ['address', 'Address'],
  ['city', 'City'],
  ['zip', 'ZIP'],
  ['page', 'From Page'],
];

async function fetchLeads(): Promise<Lead[]> {
  const { blobs } = await list({ prefix: 'leads/', limit: 200 });
  const sorted = blobs
    .sort((a, b) => (a.pathname < b.pathname ? 1 : -1))
    .slice(0, 60);
  const leads = await Promise.all(
    sorted.map(async (b) => {
      try {
        const res = await fetch(b.url, { cache: 'no-store' });
        return (await res.json()) as Lead;
      } catch {
        return null;
      }
    }),
  );
  return leads.filter((l): l is Lead => !!l);
}

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const adminKey = process.env.LEADS_ADMIN_KEY;

  const shell = (inner: React.ReactNode) => (
    <div style={{ minHeight: '100vh', background: '#F6F6F3', padding: '40px 20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '1.6rem', color: '#111', margin: '0 0 4px' }}>
          MOMO Air Care · Leads Inbox
        </h1>
        {inner}
      </div>
    </div>
  );

  if (!adminKey || !process.env.BLOB_READ_WRITE_TOKEN) {
    return shell(<p style={{ color: '#666' }}>Lead storage is not configured yet.</p>);
  }
  if (!key || key !== adminKey) {
    return shell(<p style={{ color: '#666' }}>Access denied. Open this page with your access key.</p>);
  }

  const leads = await fetchLeads();

  return shell(
    <>
      <p style={{ color: '#666', margin: '0 0 20px', fontSize: '0.9rem' }}>
        Showing the latest {leads.length} booking requests, newest first. Refresh for new ones.
      </p>
      {leads.length === 0 ? (
        <p style={{ color: '#666' }}>No leads stored yet.</p>
      ) : (
        <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '12px', border: '1px solid #e5e5e0' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.82rem' }}>
            <thead>
              <tr>
                {CORE_FIELDS.map(([, label]) => (
                  <th key={label} style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '2px solid #FFD400', background: '#111', color: '#FFD400', whiteSpace: 'nowrap' }}>{label}</th>
                ))}
                <th style={{ textAlign: 'left', padding: '10px 12px', borderBottom: '2px solid #FFD400', background: '#111', color: '#FFD400' }}>More</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l, i) => {
                const extra = Object.entries(l)
                  .filter(([k]) => !CORE_FIELDS.some(([f]) => f === k) && !k.startsWith('_') && k !== 'consent')
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' · ');
                return (
                  <tr key={i} style={{ background: i % 2 ? '#FAFAF7' : '#fff' }}>
                    {CORE_FIELDS.map(([f]) => (
                      <td key={f} style={{ padding: '9px 12px', borderBottom: '1px solid #efefea', color: '#222', whiteSpace: f === 'received_at' ? 'nowrap' : undefined }}>
                        {f === 'received_at' && l[f] ? new Date(l[f]).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : f === 'phone' && l[f] ? <a href={`tel:${l[f].replace(/\D/g, '')}`} style={{ color: '#8f7300', fontWeight: 700 }}>{l[f]}</a> : (l[f] || '')}
                      </td>
                    ))}
                    <td style={{ padding: '9px 12px', borderBottom: '1px solid #efefea', color: '#777', fontSize: '0.76rem' }}>{extra}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>,
  );
}
