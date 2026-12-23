import { NavBar } from './NavBar';
import { Footer } from './Footer';

export type LegalSection = { h: string; p: React.ReactNode[] };

// Plain, readable legal page (Privacy Policy, Terms of Service) in the site's look.
export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <div style={{ background: '#fff' }}>
      <NavBar />
      <main style={{ maxWidth: '780px', margin: '0 auto', padding: '44px 22px 64px', fontFamily: 'var(--font-inter), sans-serif', color: '#222', lineHeight: 1.7 }}>
        <h1 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 900, fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: '#0e0e0e', margin: '0 0 6px', lineHeight: 1.1 }}>{title}</h1>
        <p style={{ margin: '0 0 28px', color: '#666', fontSize: '0.9rem' }}>MOMO Air Care · Last updated {updated}</p>
        {sections.map((s) => (
          <section key={s.h} style={{ marginBottom: '22px' }}>
            <h2 style={{ fontFamily: 'var(--font-oswald), sans-serif', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.02em', margin: '0 0 6px', color: '#111' }}>{s.h}</h2>
            {s.p.map((x, i) => (
              <p key={i} style={{ margin: '0 0 10px', fontSize: '0.98rem' }}>{x}</p>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
