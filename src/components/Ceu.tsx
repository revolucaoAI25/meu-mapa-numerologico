'use client';

import { useEffect, useRef } from 'react';

/**
 * Céu animado de fundo: estrelas que cintilam e derivam devagar, poeira dourada subindo,
 * constelações que se desenham e estrelas cadentes de vez em quando. Fica fixo atrás de tudo.
 * Leve: um canvas só, para de desenhar quando a aba está escondida e respeita "reduzir movimento".
 */
export function Ceu({ intensidade = 1 }: { intensidade?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    type Estrela = { x: number; y: number; r: number; fase: number; vel: number; prof: number; ouro: boolean };
    type Poeira = { x: number; y: number; r: number; vy: number; vx: number; a: number };
    type Cadente = { x: number; y: number; vx: number; vy: number; vida: number };
    let estrelas: Estrela[] = [];
    let poeira: Poeira[] = [];
    const cadentes: Cadente[] = [];
    let constelacoes: { pts: { x: number; y: number }[]; t: number }[] = [];
    let scroll = 0;
    let raf = 0;

    const montar = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(((w * h) / 2600) * intensidade);
      estrelas = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.3 + Math.random() * 1.1 : 0.3 + Math.random() * 0.9,
        fase: Math.random() * Math.PI * 2,
        vel: 0.6 + Math.random() * 1.8,
        prof: 0.2 + Math.random() * 0.8,
        ouro: Math.random() < 0.28,
      }));
      poeira = Array.from({ length: Math.round(26 * intensidade) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.6,
        vy: -(0.08 + Math.random() * 0.22),
        vx: (Math.random() - 0.5) * 0.08,
        a: 0.15 + Math.random() * 0.45,
      }));
      // Três constelações discretas, em posições aleatórias
      constelacoes = Array.from({ length: 3 }, () => {
        const cx = Math.random() * w;
        const cy = Math.random() * h;
        const pts = Array.from({ length: 4 + Math.floor(Math.random() * 3) }, (_, i) => ({ x: cx + Math.cos(i * 1.3 + Math.random()) * (40 + Math.random() * 70), y: cy + Math.sin(i * 1.7 + Math.random()) * (30 + Math.random() * 60) }));
        return { pts, t: Math.random() * 12 };
      });
    };

    const estrela4 = (x: number, y: number, r: number, a: number) => {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#FFE9B8';
      ctx.beginPath();
      ctx.moveTo(x, y - r * 4);
      ctx.quadraticCurveTo(x, y, x + r * 4, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 4);
      ctx.quadraticCurveTo(x, y, x - r * 4, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 4);
      ctx.fill();
      ctx.restore();
    };

    let t0 = performance.now();
    const desenhar = (agora: number) => {
      const dt = Math.min(50, agora - t0) / 16.7;
      t0 = agora;
      const t = agora / 1000;
      ctx.clearRect(0, 0, w, h);

      for (const e of estrelas) {
        const y = (((e.y - scroll * e.prof * 0.15) % h) + h) % h;
        const brilho = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * e.vel + e.fase));
        if (e.r > 1.3) {
          estrela4(e.x, y, e.r * 0.9, brilho * 0.9);
          ctx.globalAlpha = brilho * 0.35;
          const g = ctx.createRadialGradient(e.x, y, 0, e.x, y, e.r * 6);
          g.addColorStop(0, 'rgba(255,233,184,.8)');
          g.addColorStop(1, 'rgba(255,233,184,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(e.x, y, e.r * 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = brilho * (e.ouro ? 0.9 : 0.75);
          ctx.fillStyle = e.ouro ? '#F2DDAE' : '#EDE6F2';
          ctx.beginPath();
          ctx.arc(e.x, y, e.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (!reduz) e.x += 0.012 * e.prof * dt;
        if (e.x > w) e.x = 0;
      }

      // Constelações: desenham-se, ficam e somem, em ciclo
      for (const c of constelacoes) {
        const fase = ((t + c.t) % 14) / 14;
        const vis = fase < 0.35 ? fase / 0.35 : fase < 0.75 ? 1 : 1 - (fase - 0.75) / 0.25;
        const segs = c.pts.length - 1;
        const prog = Math.min(1, fase / 0.35) * segs;
        ctx.strokeStyle = 'rgba(217,182,120,.22)';
        ctx.lineWidth = 0.7;
        ctx.globalAlpha = Math.max(0, vis);
        ctx.beginPath();
        for (let i = 0; i < segs && i < prog; i++) {
          const a = c.pts[i];
          const b = c.pts[i + 1];
          const k = Math.min(1, prog - i);
          ctx.moveTo(a.x, a.y - scroll * 0.05);
          ctx.lineTo(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - scroll * 0.05);
        }
        ctx.stroke();
        for (const p of c.pts) {
          ctx.fillStyle = '#F2DDAE';
          ctx.beginPath();
          ctx.arc(p.x, p.y - scroll * 0.05, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Poeira dourada
      for (const p of poeira) {
        if (!reduz) {
          p.y += p.vy * dt;
          p.x += p.vx * dt + Math.sin(t + p.r) * 0.05;
        }
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t * 1.3 + p.x));
        ctx.fillStyle = '#D9B678';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Estrela cadente
      if (!reduz && Math.random() < 0.0035 && cadentes.length < 2) {
        cadentes.push({ x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, vx: 7 + Math.random() * 5, vy: 2.5 + Math.random() * 2, vida: 1 });
      }
      for (let i = cadentes.length - 1; i >= 0; i--) {
        const c = cadentes[i];
        const g = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * 12, c.y - c.vy * 12);
        g.addColorStop(0, `rgba(255,240,205,${c.vida})`);
        g.addColorStop(1, 'rgba(255,240,205,0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(c.x - c.vx * 12, c.y - c.vy * 12);
        ctx.stroke();
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vida -= 0.018 * dt;
        if (c.vida <= 0) cadentes.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(desenhar);
    };

    const onScroll = () => (scroll = window.scrollY);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        t0 = performance.now();
        raf = requestAnimationFrame(desenhar);
      }
    };
    montar();
    raf = requestAnimationFrame(desenhar);
    window.addEventListener('resize', montar);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', montar);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [intensidade]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Nebulosas */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,#4A3A58_0%,#2A1F33_35%,#140E1A_75%)]" />
      <div className="absolute -left-1/3 top-1/4 h-[70vh] w-[90vw] rounded-full bg-[radial-gradient(circle,rgba(160,110,180,.22),transparent_60%)] blur-2xl animate-flutua" />
      <div className="absolute -right-1/4 bottom-0 h-[60vh] w-[80vw] rounded-full bg-[radial-gradient(circle,rgba(217,182,120,.14),transparent_62%)] blur-2xl" />
      <canvas ref={ref} className="absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ameixa-fundo to-transparent" />
    </div>
  );
}
