'use client';

import Image from 'next/image';
import { especialista, marca } from '@/config/oferta';
import { Selo } from './Simbolos';

/** **negrito** simples na bio. */
const Md = ({ t }: { t: string }) => (
  <>{t.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') ? <b key={i} className="font-semibold text-marfim">{p.slice(2, -2)}</b> : p))}</>
);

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
export function CartaoEspecialista({ compacto = false, bio = especialista.bio }: { compacto?: boolean; bio?: string[] }) {
  return (
    <div className="vidro relative overflow-hidden text-center">
      {/* Retrato */}
      <div className="relative aspect-[4/5] w-full">
        <Image src={especialista.retrato} alt={`${especialista.nome}, ${especialista.funcao}`} fill sizes="(max-width: 480px) 100vw, 440px" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-ameixa-fundo via-ameixa-fundo/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-5">
          <p className="font-serif text-[30px] leading-tight text-marfim drop-shadow">{especialista.nome}</p>
          <p className="mt-0.5 text-[13px] text-ouro-claro">{especialista.funcao}</p>
        </div>
      </div>
      <div className="relative px-5 pb-6 pt-5">
        <p className="mx-auto max-w-[330px] font-serif text-[21px] italic leading-snug text-ouro-claro">“{especialista.chamada}”</p>
        {!compacto && (
          <div className="mt-5 space-y-3 text-left">
            {bio.map((t, i) => (
              <div key={i}>
                <p className="text-[15px] leading-[1.6] text-marfim/75"><Md t={t} /></p>
                {i === 1 && (
                  <figure className="mt-4 overflow-hidden rounded-2xl ring-1 ring-ouro/25">
                    <Image src={especialista.trabalhando} alt={`${especialista.nome} montando um mapa numerológico`} width={1200} height={896} sizes="(max-width: 480px) 90vw, 400px" className="h-auto w-full" />
                  </figure>
                )}
              </div>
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
    </div>
  );
}
