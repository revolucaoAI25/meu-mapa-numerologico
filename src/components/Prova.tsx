'use client';

import { useEffect, useState } from 'react';
import { Star, Timer } from 'lucide-react';
import { prova } from '@/config/oferta';

/** ★★★★★ 4,9 (1.463 avaliações) */
export function Avaliacao({ className = '', mapas = false, linha = false }: { className?: string; mapas?: boolean; linha?: boolean }) {
  if (linha)
    return (
      <p className={`flex flex-wrap items-center justify-center gap-x-1.5 text-[12.5px] text-marfim/65 ${className}`}>
        <span className="flex text-ouro">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
        <b className="text-marfim">{prova.nota}</b> ({prova.avaliacoes} avaliações) · <b className="text-ouro-claro">+{prova.mapas} mapas</b>
      </p>
    );
  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <div className="flex items-center gap-1.5">
        <span className="flex text-ouro">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
        <b className="text-[14px] text-marfim">{prova.nota}</b>
        <span className="text-[13px] text-marfim/60">({prova.avaliacoes} avaliações)</span>
      </div>
      {mapas && (
        <p className="text-[12.5px] text-marfim/65">
          <b className="text-ouro-claro">+{prova.mapas} mapas</b> já entregues para pessoas de todo o Brasil
        </p>
      )}
    </div>
  );
}

const CHAVE = 'cdn:reserva';
const DURACAO = 15 * 60;

/** Segundos que faltam da reserva do preço. Começa na primeira vez que a pessoa vê a oferta e não reinicia ao recarregar. */
export function useReserva(ativo = true) {
  const [resta, setResta] = useState<number | null>(null);
  useEffect(() => {
    if (!ativo) return;
    let inicio = Date.now();
    try {
      const salvo = Number(localStorage.getItem(CHAVE));
      if (salvo && Date.now() - salvo < 24 * 3600_000) inicio = salvo;
      else localStorage.setItem(CHAVE, String(inicio));
    } catch {
      /* modo privado: conta só nesta visita */
    }
    const tick = () => setResta(Math.max(0, DURACAO - Math.floor((Date.now() - inicio) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ativo]);
  return resta;
}

export const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** Faixa da contagem regressiva. */
export function Contador({ resta, className = '' }: { resta: number | null; className?: string }) {
  if (resta === null) return <div className={`h-[52px] ${className}`} />;
  const fim = resta === 0;
  return (
    <div className={`flex items-center justify-center gap-3 rounded-2xl border px-4 py-2.5 ${fim ? 'border-alerta/60 bg-alerta-fundo' : 'border-alerta/40 bg-alerta/10'} ${className}`}>
      <Timer size={20} className={`shrink-0 text-alerta-vivo ${fim ? 'animate-pulse' : ''}`} />
      <p className="text-left text-[13.5px] leading-snug text-marfim/85">
        {fim ? (
          <>
            <b className="text-alerta-vivo">Sua reserva está acabando.</b> O desconto pode sair a qualquer momento.
          </>
        ) : (
          <>
            Seu mapa com desconto fica reservado por <b className="font-mono text-[16px] tabular-nums text-alerta-vivo">{mmss(resta)}</b>
          </>
        )}
      </p>
    </div>
  );
}
