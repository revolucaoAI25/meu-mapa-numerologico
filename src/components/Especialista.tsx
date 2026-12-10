'use client';

import Image from 'next/image';
import { especialista, marca } from '@/config/oferta';
import { Selo } from './Simbolos';

export function Retrato({ className = '' }: { className?: string }) {
  return especialista.foto ? (
    <span className={`relative block overflow-hidden rounded-full ring-2 ring-ouro/70 ${className}`}>
      <Image src={especialista.foto} alt={especialista.nome} fill sizes="160px" className="object-cover" />
    </span>
  ) : (
    <Selo className={`rounded-full ring-2 ring-ouro/50 ${className}`} />
  );
}

/** Apresentação da especialista: foto, nome, frase, história curta e selos. */
export function CartaoEspecialista({ compacto = false }: { compacto?: boolean }) {
  return (
    <div className="vidro relative overflow-hidden px-5 pb-6 pt-7 text-center">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-ouro/20 blur-3xl" />
      <div className="relative mx-auto h-28 w-28">
        <div className="absolute -inset-3 rounded-full border border-ouro/30 animate-giraLento [border-style:dashed]" />
        <Retrato className="h-28 w-28" />
      </div>
      <p className="mt-4 font-serif text-[24px] leading-tight text-marfim">{especialista.nome}</p>
      <p className="text-[13px] text-ouro/90">{especialista.funcao}</p>
      <p className="mx-auto mt-5 max-w-[330px] font-serif text-[21px] italic leading-snug text-ouro-claro">“{especialista.chamada}”</p>
      {!compacto && (
        <div className="mt-5 space-y-3 text-left">
          {especialista.bio.map((t, i) => (
            <p key={i} className="text-[15px] leading-[1.6] text-marfim/80">
              {t}
            </p>
          ))}
        </div>
      )}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {especialista.selos.map((s) => (
          <span key={s} className="rounded-full border border-ouro/35 bg-ouro/[.07] px-3 py-1 text-[11.5px] text-ouro-claro">
            {s}
          </span>
        ))}
      </div>
      <p className="mt-4 text-[10.5px] uppercase tracking-[.2em] text-marfim/35">{marca.nome}</p>
    </div>
  );
}
