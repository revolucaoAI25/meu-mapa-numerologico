'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CheckCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { prints, type Print } from '@/config/oferta';

/** Print de conversa de WhatsApp (modo escuro). Se houver `imagem`, mostra o print real. */
export function PrintWhatsApp({ p, className = '' }: { p: Print; className?: string }) {
  if (p.imagem)
    return (
      <div className={`relative overflow-hidden rounded-[26px] border border-white/10 shadow-cartao ${className}`}>
        {p.exemplo && <span className="absolute right-3 top-14 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/70">Exemplo</span>}
        <Image src={p.imagem} alt={`Conversa com ${p.nome}: ${p.mensagens.map((m) => m.texto).join(' ')}`} width={p.dim?.[0] ?? 540} height={p.dim?.[1] ?? 960} sizes="(max-width: 480px) 80vw, 380px" className="h-auto w-full" />
      </div>
    );
  const iniciais = p.nome.split(/\s+/).map((x) => x[0]).join('').slice(0, 2);
  return (
    <div className={`relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0B141A] text-left shadow-cartao ${className}`}>
      {p.exemplo && <span className="absolute right-3 top-3 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/60">Exemplo</span>}
      <div className="flex items-center gap-3 bg-[#1F2C34] px-3 py-2.5">
        <ChevronLeft size={18} className="text-[#AEBAC1]" />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#6B5B7B] to-[#30243B] text-[12px] font-bold text-white">{iniciais}</span>
        <div className="leading-tight">
          <p className="text-[14px] font-medium text-[#E9EDEF]">{p.nome}</p>
          <p className="text-[11px] text-[#8696A0]">online</p>
        </div>
      </div>
      <div
        className="space-y-1.5 px-3 py-4"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.035) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
      >
        <p className="mx-auto mb-2 w-fit rounded-md bg-[#182229] px-2 py-0.5 text-[10.5px] text-[#8696A0]">HOJE</p>
        {p.mensagens.map((m, i) => {
          const eu = m.de === 'casa';
          return (
            <div key={i} className={`flex ${eu ? 'justify-end' : 'justify-start'}`}>
              <div className={`relative max-w-[82%] rounded-lg px-2.5 pb-1 pt-1.5 text-[13.5px] leading-snug text-[#E9EDEF] ${eu ? 'rounded-tr-none bg-[#005C4B]' : 'rounded-tl-none bg-[#1F2C34]'}`}>
                {m.texto}
                <span className="ml-2 inline-flex translate-y-1 items-center gap-0.5 whitespace-nowrap text-[10px] text-[#8696A0]">
                  {m.hora || p.hora}
                  {eu && <CheckCheck size={13} className="text-[#53BDEB]" />}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Carrossel de prints com arraste e pontos. */
export function CarrosselPrints({ itens = prints, intervalo = 3800 }: { itens?: Print[]; intervalo?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const iRef = useRef(0);
  const pausaAte = useRef(0);
  const visivel = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const w = (el.firstElementChild as HTMLElement).offsetWidth + 12;
      const k = Math.round(el.scrollLeft / w);
      iRef.current = k;
      setI(k);
    };
    const toque = () => (pausaAte.current = Date.now() + 8000);
    el.addEventListener('scroll', on, { passive: true });
    el.addEventListener('pointerdown', toque, { passive: true });
    el.addEventListener('touchstart', toque, { passive: true });
    const io = new IntersectionObserver(([e]) => (visivel.current = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => {
      el.removeEventListener('scroll', on);
      el.removeEventListener('pointerdown', toque);
      el.removeEventListener('touchstart', toque);
      io.disconnect();
    };
  }, []);
  const ir = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 12;
    el.scrollTo({ left: Math.max(0, Math.min(itens.length - 1, k)) * w, behavior: 'smooth' });
  };
  // Passa sozinho; pausa quando a pessoa mexe ou quando o carrossel sai da tela.
  useEffect(() => {
    if (itens.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      if (!visivel.current || Date.now() < pausaAte.current || document.hidden) return;
      ir(iRef.current >= itens.length - 1 ? 0 : iRef.current + 1);
    }, intervalo);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itens.length, intervalo]);
  const manual = (k: number) => {
    pausaAte.current = Date.now() + 8000;
    ir(k);
  };
  if (!itens.length) return null;
  return (
    <div className="relative">
      <div ref={ref} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[7%] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {itens.map((p, k) => (
          <div key={k} className={`w-[86%] shrink-0 snap-center transition duration-500 ${k === i ? 'scale-100 opacity-100' : 'scale-[.94] opacity-50'}`}>
            <PrintWhatsApp p={p} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" aria-label="Anterior" onClick={() => manual(i - 1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-ouro/30 text-ouro">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-1.5">
          {itens.map((_, k) => (
            <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-ouro' : 'w-1.5 bg-white/25'}`} />
          ))}
        </div>
        <button type="button" aria-label="Próximo" onClick={() => manual(i + 1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-ouro/30 text-ouro">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
