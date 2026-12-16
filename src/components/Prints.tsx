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
        <Image src={p.imagem} alt={`Conversa com ${p.nome}: ${p.mensagens.map((m) => m.texto).join(' ')}`} width={p.dim?.[0] ?? 540} height={p.dim?.[1] ?? 960} sizes="(max-width: 480px) 80vw, 380px" className="h-auto w-full" />
      </div>
    );
  const iniciais = p.nome.split(/\s+/).map((x) => x[0]).join('').slice(0, 2);
  return (
    <div className={`relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0B141A] text-left shadow-cartao ${className}`}>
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

/** Carrossel de prints: começa a passar ~1,5 s depois de aparecer, com barra de tempo no ponto ativo. */
export function CarrosselPrints({ itens = prints, intervalo = 3200 }: { itens?: Print[]; intervalo?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [ciclo, setCiclo] = useState<{ n: number; ms: number } | null>(null);
  const iRef = useRef(0);
  const pausaAte = useRef(0);
  const ir = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 12;
    const alvo = ((k % itens.length) + itens.length) % itens.length;
    el.scrollTo({ left: alvo * w, behavior: 'smooth' });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const w = (el.firstElementChild as HTMLElement).offsetWidth + 12;
      const k = Math.round(el.scrollLeft / w);
      iRef.current = k;
      setI(k);
    };
    const auto = itens.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t: ReturnType<typeof setTimeout> | undefined;
    let visivel = false;
    const agendar = (ms: number) => {
      clearTimeout(t);
      if (!auto) return;
      setCiclo((c) => ({ n: (c?.n ?? 0) + 1, ms }));
      t = setTimeout(passo, ms);
    };
    const passo = () => {
      if (!visivel || document.hidden) return setCiclo(null);
      const espera = pausaAte.current - Date.now();
      if (espera > 0) return agendar(espera);
      ir(iRef.current + 1);
      agendar(intervalo);
    };
    const toque = () => {
      pausaAte.current = Date.now() + 5000;
      agendar(5000);
    };
    el.addEventListener('scroll', on, { passive: true });
    el.addEventListener('pointerdown', toque, { passive: true });
    const io = new IntersectionObserver(
      ([e]) => {
        const agora = e.isIntersecting;
        if (agora && !visivel) agendar(1500);
        if (!agora) {
          clearTimeout(t);
          setCiclo(null);
        }
        visivel = agora;
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    const vis = () => !document.hidden && visivel && agendar(1500);
    document.addEventListener('visibilitychange', vis);
    return () => {
      clearTimeout(t);
      el.removeEventListener('scroll', on);
      el.removeEventListener('pointerdown', toque);
      document.removeEventListener('visibilitychange', vis);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itens.length, intervalo]);
  const manual = (k: number) => {
    pausaAte.current = Date.now() + 5000;
    ir(k);
    ref.current?.dispatchEvent(new Event('pointerdown'));
  };
  if (!itens.length) return null;
  return (
    <div className="relative">
      <div ref={ref} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[10%] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {itens.map((p, k) => (
          <div key={k} className={`w-[80%] shrink-0 snap-center transition duration-500 ${k === i ? 'scale-100 opacity-100' : 'scale-[.92] opacity-45'}`}>
            <PrintWhatsApp p={p} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" aria-label="Anterior" onClick={() => manual(i - 1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ouro/40 bg-white/[.04] text-ouro transition hover:bg-ouro/10">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-1.5">
          {itens.map((_, k) => (
            <button key={k} type="button" aria-label={`Print ${k + 1}`} onClick={() => manual(k)} className={`relative h-2 overflow-hidden rounded-full transition-all ${k === i ? 'w-8 bg-white/20' : 'w-2 bg-white/25'}`}>
              {k === i && <span key={ciclo ? ciclo.n : 'x'} className="absolute inset-y-0 left-0 rounded-full bg-ouro" style={ciclo ? { animation: `barra ${ciclo.ms}ms linear forwards` } : { width: '100%' }} />}
            </button>
          ))}
        </div>
        <button type="button" aria-label="Próximo" onClick={() => manual(i + 1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ouro/40 bg-white/[.04] text-ouro transition hover:bg-ouro/10">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
