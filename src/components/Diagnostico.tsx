'use client';

import { useMemo } from 'react';
import { AREAS, CENAS, gen, type Respostas } from '@/lib/quiz';
import { diagnosticar, type Bloqueio } from '@/lib/diagnostico';
import { ANOS } from '@/lib/numeros';
import { Revela } from './Resultado';
import { Mandala } from './Simbolos';

/** Grade 1–9 do nome: quantas vezes cada número aparece. Ausentes em destaque. */
export function GradeNumeros({ contagem, destaque = [] }: { contagem: number[]; destaque?: number[] }) {
  return (
    <div className="mx-auto grid w-full max-w-[260px] grid-cols-3 gap-2">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
        const c = contagem[n] ?? 0;
        const falta = c === 0;
        const foco = destaque.includes(n);
        return (
          <div
            key={n}
            className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl border ${
              falta ? (foco ? 'border-alerta bg-alerta/15 shadow-[0_0_18px_rgba(240,163,182,.45)]' : 'border-alerta/50 bg-alerta/[.06]') : 'border-ouro/30 bg-white/[.04]'
            }`}
          >
            <span className={`font-serif text-[26px] leading-none ${falta ? 'text-alerta' : 'text-ouro-claro'}`}>{n}</span>
            <span className="mt-1.5 flex h-2 gap-0.5">
              {falta ? (
                <span className="text-[9px] font-bold uppercase tracking-wider text-alerta">ausente</span>
              ) : (
                Array.from({ length: Math.min(c, 6) }, (_, i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-ouro" />)
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Orbe({ n, rotulo, i }: { n: number; rotulo: string; i: number }) {
  return (
    <div className="flex flex-col items-center tela-entra" style={{ animationDelay: `${300 + i * 200}ms` }}>
      <div className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full border border-ouro/60 bg-[radial-gradient(circle_at_50%_35%,#4A3858,#1B1323)] shadow-brilho">
        <span className="numero-grande text-[40px] text-ouro-claro">{n}</span>
      </div>
      <p className="mt-2 text-[9.5px] font-bold uppercase tracking-[.08em] text-ouro">{rotulo}</p>
    </div>
  );
}

const VISUAL_TIPO: Record<Bloqueio['tipo'], string> = {
  ausente: 'Número ausente',
  sequencia: 'Padrão repetido',
  caminho: 'Sombra do Caminho',
  tensao: 'Conflito interno',
  excesso: 'Excesso',
};

function CartaoBloqueio({ b, i, contagem }: { b: Bloqueio; i: number; contagem: number[] }) {
  return (
    <Revela atraso={i * 80}>
      <article className="relative overflow-hidden rounded-[24px] border border-alerta/35 bg-gradient-to-br from-alerta-fundo to-ameixa-noite px-5 pb-5 pt-5">
        <div className="flex items-start gap-4">
          <div className="flex h-[62px] min-w-[62px] shrink-0 items-center justify-center rounded-2xl border border-alerta/60 bg-alerta-escuro/60 px-2 shadow-[0_0_20px_rgba(240,163,182,.25)]">
            <span className={`font-serif leading-none text-white ${b.marca.length > 3 ? 'text-[20px]' : 'text-[30px]'}`}>{b.marca}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-alerta">
              Bloqueio {i + 1} · {VISUAL_TIPO[b.tipo]}
            </p>
            <h3 className="mt-1 font-serif text-[22px] leading-[1.15] text-marfim">{b.titulo}</h3>
            <p className="mt-0.5 text-[12px] text-marfim/45">{b.origem}</p>
          </div>
        </div>
        <p className="mt-4 text-[15.5px] leading-snug text-marfim/85">{b.texto}</p>
        {b.tipo === 'ausente' && i === 0 && (
          <div className="mt-5">
            <GradeNumeros contagem={contagem} destaque={[b.n]} />
          </div>
        )}
      </article>
    </Revela>
  );
}

export function Diagnostico({ r }: { r: Respostas }) {
  const d = useMemo(() => diagnosticar(r), [r]);
  const g = r.genero;
  const m = d.mapa;
  const cena = CENAS[r.area][r.cena];
  const ano = ANOS[d.ano.n];
  const nB = d.bloqueios.length;
  return (
    <div>
      {/* Cabeçalho */}
      <section className="cascata pt-2 text-center">
        <p className="rotulo">Diagnóstico numerológico · {d.primeiro}</p>
        <h1 className="titulo mt-4 text-[29px]">
          {d.primeiro}, o seu mapa tem um potencial alto <span className="text-alerta">e {nB} bloqueios segurando ele.</span>
        </h1>
      </section>
      <div className="mt-8 flex justify-center gap-4">
        <Orbe n={m.caminho.numero} rotulo="Caminho" i={0} />
        <Orbe n={m.motivacao.numero} rotulo="Motivação" i={1} />
        <Orbe n={m.personalidade.numero} rotulo="Personalidade" i={2} />
      </div>

      {/* Potencial */}
      <Revela className="mt-9">
        <div className="vidro relative overflow-hidden px-5 pb-6 pt-6 text-center ring-1 ring-ouro/40">
          <Mandala className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 opacity-25" />
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">☀ O seu potencial</p>
          <p className="mt-2 font-serif text-[30px] leading-tight text-marfim">
            <span className="ouro-texto">{d.arquetipo}</span>
          </p>
          <p className="text-[15px] italic text-marfim/70">com alma de {d.alma}</p>
          <p className="mx-auto mt-4 max-w-[320px] font-serif text-[19px] leading-snug text-ouro-claro">“{d.dom}.”</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {d.palavras.map((p) => (
              <span key={p} className="rounded-full border border-ouro/40 px-3 py-1 text-[12.5px] capitalize text-marfim/85">
                {p}
              </span>
            ))}
          </div>
        </div>
      </Revela>

      {/* Virada */}
      <Revela className="mt-10 text-center">
        <p className="font-serif text-[24px] leading-snug text-marfim">
          Então por que isso <span className="text-alerta">ainda não virou prosperidade?</span>
        </p>
        <p className="texto mt-2">Porque o seu nome guarda estes bloqueios:</p>
      </Revela>

      <div className="mt-6 space-y-4">
        {d.bloqueios.map((b, i) => (
          <CartaoBloqueio key={`${b.tipo}-${b.n}-${i}`} b={b} i={i} contagem={d.contagem} />
        ))}
      </div>

      {/* Planos */}
      <Revela className="mt-10">
        <div className="vidro px-5 py-6">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">Onde a energia do seu nome está</p>
          <div className="mt-4 space-y-3">
            {d.planos.map((p) => {
              const fraco = p.nome === d.planoFraco;
              return (
                <div key={p.nome}>
                  <div className="flex items-baseline justify-between text-[13.5px]">
                    <span className={fraco ? 'font-bold text-alerta' : 'text-marfim/85'}>{p.nome}</span>
                    <span className={fraco ? 'text-alerta' : 'text-ouro-claro'}>{p.pct}%</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/[.07]">
                    <div className={`h-full rounded-full ${fraco ? 'bg-alerta' : 'bg-gradient-to-r from-ouro-escuro to-ouro-claro'}`} style={{ width: `${Math.max(4, p.pct)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[14.5px] leading-snug text-marfim/80">
            Sobra força no plano <b className="text-ouro-claro">{d.planoForte}</b>. Falta no <b className="text-alerta">{d.planoFraco}</b>: {gen(d.planos.find((p) => p.nome === d.planoFraco)!.fraco, g)} tende a custar mais para você.
          </p>
        </div>
      </Revela>

      {/* Custo */}
      <Revela className="mt-10">
        <div className="relative overflow-hidden rounded-[26px] border border-alerta/30 bg-alerta-fundo/70 px-5 py-6">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-alerta">O que isso já está custando</p>
          <p className="mt-3 font-serif text-[19px] italic leading-snug text-marfim/90">“{gen(cena.texto, g)}”</p>
          <div className="my-4 h-px bg-alerta/25" />
          <p className="text-[15px] leading-snug text-marfim/80">
            E o que mais pesa: <b className="text-marfim">{d.pesa}</b>.
          </p>
          <p className="mt-3 text-[15px] leading-snug text-marfim/80">
            Não é falta de esforço. Na numerologia, bloqueio que não é trabalhado <b className="text-marfim">volta em forma de padrão</b>, em {AREAS[r.area].titulo.toLowerCase()} e no resto da vida.
          </p>
        </div>
      </Revela>

      {/* Ciclo */}
      <Revela className="mt-6">
        <div className="vidro flex items-center gap-4 px-5 py-5">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg viewBox="0 0 64 64" className="absolute inset-0 animate-giraLento">
              <circle cx="32" cy="32" r="30" fill="none" stroke="#D9B678" strokeOpacity=".5" strokeDasharray="2 5" />
            </svg>
            <span className="numero-grande text-[32px] text-ouro-claro">{d.ano.n}</span>
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-ouro">
              Seu Ano Pessoal {m.anoRef} · {ano.tema}
            </p>
            <p className="mt-1 text-[14px] leading-snug text-marfim/80">{d.janela}</p>
          </div>
        </div>
      </Revela>

      {/* Ainda falta */}
      <Revela className="mt-10 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[.22em] text-marfim/45">Ainda não revelado</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['Expressão', m.expressao.numero],
            ['Triângulo completo', '△'],
            [`Chaves de ${nB} bloqueios`, '⚿'],
          ].map(([t, n]) => (
            <div key={String(t)} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] px-2 py-4">
              <p className="numero-grande select-none text-[30px] text-ouro-claro blur-[6px]">{n}</p>
              <p className="mt-1 text-[11px] leading-tight text-marfim/55">{t}</p>
            </div>
          ))}
        </div>
      </Revela>

      <Revela className="mt-10 text-center">
        <p className="font-serif text-[25px] leading-snug text-marfim">
          A boa notícia: <span className="ouro-texto">bloqueio de nome se trabalha.</span>
        </p>
        <p className="texto mt-2">É isso que o seu mapa completo faz: mostra cada bloqueio e a chave para destravar.</p>
      </Revela>
    </div>
  );
}

