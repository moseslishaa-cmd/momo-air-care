'use client';

import { useEffect, useRef, useState } from 'react';

// Celebration fireworks: a full-screen canvas overlay that fires multicolor
// bursts for a few seconds when the page loads, then removes itself.
// Purely decorative: pointer-events none, skipped under reduced motion.

const COLORS = ['#FFD400', '#FFFFFF', '#FF9500', '#FF5A5A', '#6EC1FF', '#7ED957', '#B98CFF', '#FF8FD2'];

type Particle = {
  x: number; y: number; vx: number; vy: number;
  life: number; maxLife: number; color: string; size: number;
};

type Rocket = {
  x: number; y: number; vy: number; targetY: number; color: string;
};

export function Fireworks({ durationMs = 5200 }: { durationMs?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const W = () => canvas.width;
    const H = () => canvas.height;

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];
    const start = performance.now();
    let lastLaunch = 0;
    let raf = 0;

    const explode = (x: number, y: number, color: string) => {
      const n = 44 + Math.floor(Math.random() * 22);
      const mixed = Math.random() < 0.3; // some bursts are multicolor
      for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n + Math.random() * 0.25;
        const speed = (1.6 + Math.random() * 3.1) * dpr;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 52 + Math.random() * 28,
          color: mixed ? COLORS[Math.floor(Math.random() * COLORS.length)] : color,
          size: (1.4 + Math.random() * 1.8) * dpr,
        });
      }
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W(), H());

      // Launch rockets for the first ~3.2s, every 160-300ms
      if (elapsed < durationMs - 2000 && now - lastLaunch > 160 + Math.random() * 140) {
        lastLaunch = now;
        rockets.push({
          x: W() * (0.12 + Math.random() * 0.76),
          y: H(),
          vy: -(9 + Math.random() * 4.5) * dpr,
          targetY: H() * (0.16 + Math.random() * 0.34),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }

      // Rockets rise, then burst
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy += 0.08 * dpr;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Particles fall, fade, twinkle
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.05 * dpr; // gravity
        const t = p.life / p.maxLife;
        if (t >= 1) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = (1 - t) * (0.75 + 0.25 * Math.sin(p.life * 0.6));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (elapsed < durationMs || particles.length > 0 || rockets.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [durationMs]);

  if (done) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed', inset: 0, width: '100vw', height: '100vh',
        pointerEvents: 'none', zIndex: 60,
      }}
    />
  );
}
