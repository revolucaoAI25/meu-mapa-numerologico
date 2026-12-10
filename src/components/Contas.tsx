'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { casa, type Conta } from '@/lib/numerologia';
import { Faiscas, Mandala } from './Simbolos';

/** Espera `ms` e chama `f` (limpa sozinho). */
export function useDepois(ms: number, ativo = true) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!ativo) return;
    const t = setTimeout(() => setOk(true), ms);
    return () => clearTimeout(t);
  }, [ms, ativo]);
  return ok;
}

/**
 * Conta animada: as parcelas entram uma a uma, a soma aparece e a redução desce até o número final,
 * que explode em faíscas dentro de uma mandala.
 */
export function ContaAnimada({
  conta,
  rotulos = true,
  ritmo = 140,
  onFim,
  tamanho = 'g',
}: {
  conta: Conta;
  rotulos?: boolean;
  ritmo?: number;
  onFim?: () => void;
  tamanho?: 'g' | 'm';
}) {
  const [passo, setPasso] = useState(0);
  const totalPassos = conta.partes.length + conta.passos.length;
  useEffect(() => {
    if (passo >= totalPassos) {
      onFim?.();
      return;
    }
    const t = setTimeout(() => setPasso((p) => p + 1), passo < conta.partes.length ? ritmo : 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passo]);
  const partesVis = Math.min(passo, conta.partes.length);
  const reducVis = Math.max(0, passo - conta.partes.length);
  const final = reducVis >= conta.passos.length;

  return (
    <div className="flex flex-col items-center">
      <div className="flex max-w-full flex-wrap items-end justify-center gap-x-1.5 gap-y-2">
        {conta.partes.map((p, i) => (
          <span key={i} className={`flex flex-col items-center transition-all duration-500 ${i < partesVis ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
            {rotulos && <span className="text-[10px] font-bold tracking-wider text-ouro/70">{p.rotulo}</span>}
            <span className="font-serif text-[19px] text-marfim">
              {p.valor}
              {i < conta.partes.length - 1 && <span className="ml-1.5 text-ouro/60">+</span>}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 font-serif text-[22px] text-marfim/80">
        {conta.passos.slice(0, Math.max(0, reducVis)).map((n, i, arr) => (
          <span key={i} className="flex items-center gap-2 animate-pop">
            {i === arr.length - 1 && final ? null : <span>{n}</span>}
            {i < arr.length - 1 && <span className="text-ouro">→</span>}
          </span>
        ))}
      </div>
      {final && <NumeroRevelado n={conta.numero} tamanho={tamanho} />}
    </div>
  );
}

export function NumeroRevelado({ n, tamanho = 'g' }: { n: number; tamanho?: 'g' | 'm' }) {
  const g = tamanho === 'g';
  return (
    <div className={`relative mt-1 flex items-center justify-center ${g ? 'h-44 w-44' : 'h-28 w-28'}`}>
      <Mandala className="absolute inset-[-30%] animate-surge" />
      <div className="absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(242,221,174,.28),transparent_70%)] animate-pulsa" />
      <span className={`numero-grande ouro-texto relative animate-pop ${g ? 'text-[96px]' : 'text-[60px]'}`}>{n}</span>
      <Faiscas key={n} />
    </div>
  );
}

/**
 * Triângulo do nome: as letras viram a primeira linha e cada casa de baixo nasce da soma das duas de cima.
 * Toque numa casa para ver de onde ela veio. `animar` desenha linha por linha.
 */
export function Triangulo({ letras, linhas, animar = true, compacto = false, onFim, marcadas = [], ritmo = 420 }: { letras: string[]; linhas: number[][]; animar?: boolean; compacto?: boolean; onFim?: () => void; marcadas?: { linha: number; inicio: number; tamanho: number }[]; ritmo?: number }) {
  const [vis, setVis] = useState(animar ? 0 : linhas.length);
  const [sel, setSel] = useState<[number, number] | null>(null);
  useEffect(() => {
    if (vis >= linhas.length) {
      onFim?.();
      return;
    }
    const t = setTimeout(() => setVis((v) => v + 1), vis === 0 ? 500 : ritmo);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vis, linhas.length]);

  // Ajusta o tamanho das casas à largura real disponível (telas de 320 px inclusive).
  const caixa = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(340);
  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const medir = () => setLargura(Math.max(200, el.clientWidth));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const n = linhas[0]?.length ?? 0;
  const gap = n > 18 ? 2 : n > 12 ? 3 : 6;
  const util = Math.min(compacto ? 330 : 340, largura - 4);
  const cabe = Math.floor((util - gap * (n - 1)) / Math.max(n, 1));
  const tam = compacto ? Math.max(9, Math.min(34, cabe)) : Math.max(14, Math.min(46, cabe));
  const marcada = (l: number, i: number) => marcadas.some((q) => q.linha === l && i >= q.inicio && i < q.inicio + q.tamanho);
  const todas = vis >= linhas.length;
  const pais = sel && sel[0] > 0 ? [[sel[0] - 1, sel[1]], [sel[0] - 1, sel[1] + 1]] : [];
  const eh = (l: number, i: number, lista: number[][]) => lista.some(([a, b]) => a === l && b === i);

  return (
    <div ref={caixa} className="flex w-full flex-col items-center select-none" style={{ gap }}>
      <div className="flex" style={{ gap }}>
        {letras.map((l, i) => (
          <span key={i} style={{ width: tam, fontSize: Math.max(8, Math.min(13, tam * 0.6)) }} className="text-center font-serif tracking-wide text-ouro/80">
            {l}
          </span>
        ))}
      </div>
      {linhas.map((linha, li) => (
        <div key={li} style={{ gap }} className={`flex transition-all duration-500 ${li < vis ? 'opacity-100' : 'translate-y-[-10px] opacity-0'}`}>
          {linha.map((v, i) => {
            const ativo = sel && sel[0] === li && sel[1] === i;
            const pai = eh(li, i, pais);
            const ponta = li === linhas.length - 1;
            const mk = todas && marcada(li, i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSel(ativo ? null : [li, i])}
                style={{ width: tam, height: tam, fontSize: Math.max(7, tam * (tam < 16 ? 0.62 : 0.45)) }}
                className={`flex items-center justify-center rounded-full border font-serif transition duration-500 ${
                  mk
                    ? 'scale-110 border-[#F3A6B8] bg-[#7A2E4A] text-white shadow-[0_0_14px_rgba(243,166,184,.8)]'
                    : ativo
                    ? 'scale-110 border-ouro-brilho bg-ouro text-ameixa shadow-brilho'
                    : pai
                      ? 'border-ouro bg-ouro/30 text-ouro-brilho'
                      : ponta
                        ? 'border-ouro bg-gradient-to-b from-ouro-claro to-ouro text-ameixa shadow-brilho'
                        : 'border-ouro/45 bg-ameixa/70 text-marfim'
                }`}
              >
                {v}
              </button>
            );
          })}
        </div>
      ))}
      {sel && sel[0] > 0 && (
        <p className="mt-2 animate-entra text-center text-[14px] text-marfim/85">
          {linhas[sel[0] - 1][sel[1]]} + {linhas[sel[0] - 1][sel[1] + 1]} = {linhas[sel[0] - 1][sel[1]] + linhas[sel[0] - 1][sel[1] + 1]}
          {linhas[sel[0] - 1][sel[1]] + linhas[sel[0] - 1][sel[1] + 1] > 9 && (
            <>
              {' '}
              → <b className="text-ouro-brilho">{casa(linhas[sel[0] - 1][sel[1]], linhas[sel[0] - 1][sel[1] + 1])}</b>
            </>
          )}
        </p>
      )}
      {sel && sel[0] === 0 && <p className="mt-2 animate-entra text-center text-[14px] text-marfim/85">{letras[sel[1]]} vale {linhas[0][sel[1]]} na tabela pitagórica.</p>}
    </div>
  );
}

/** Nome com as vogais acendendo uma a uma. */
export function NomeVogais({ nome, ativo }: { nome: string; ativo: boolean }) {
  const chars = useMemo(() => nome.toUpperCase().split(''), [nome]);
  const idx = useMemo(() => {
    const out: number[] = [];
    chars.forEach((c, i) => {
      const base = c.normalize('NFD').replace(/[̀-ͯ]/g, '');
      if ('AEIOU'.includes(base) && base !== '') out.push(i);
    });
    return out;
  }, [chars]);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!ativo || n >= idx.length) return;
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 400 : 260);
    return () => clearTimeout(t);
  }, [ativo, n, idx.length]);
  return (
    <p className="text-center font-serif text-[30px] leading-tight tracking-[.08em] text-marfim/60">
      {chars.map((c, i) => (
        <span key={i} className={`transition duration-500 ${idx.slice(0, n).includes(i) ? 'acesa' : ''}`}>
          {c}
        </span>
      ))}
    </p>
  );
}
