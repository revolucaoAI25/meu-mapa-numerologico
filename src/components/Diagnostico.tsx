'use client';

import { useMemo } from 'react';
import { AlertTriangle, ArrowRight, Clock, Eye, Lock, Repeat, Share2, Weight } from 'lucide-react';
import { AREAS, CENAS, gen, type Respostas } from '@/lib/quiz';
import { diagnosticar, diasParaAno, type Bloqueio, type Momento } from '@/lib/diagnostico';
import { ANOS } from '@/lib/numeros';
import { Revela } from './Resultado';
import { Mandala } from './Simbolos';
import { Avaliacao } from './Prova';

/** Grade 1–9 do nome: quantas vezes cada número aparece. Ausentes em vermelho. */
export function GradeNumeros({ contagem, destaque = [] }: { contagem: number[]; destaque?: number[] }) {
  return (
    <div className="mx-auto grid w-full max-w-[250px] grid-cols-3 gap-2">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
        const c = contagem[n] ?? 0;
        const falta = c === 0;
        const foco = destaque.includes(n);
        return (
          <div
            key={n}
            className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl border ${
              falta ? (foco ? 'border-alerta-vivo bg-alerta-vivo/25 shadow-[0_0_22px_rgba(255,77,99,.55)]' : 'border-alerta/60 bg-alerta/10') : 'border-ouro/25 bg-white/[.04]'
            }`}
          >
            <span className={`font-serif text-[25px] leading-none ${falta ? 'text-alerta' : 'text-ouro-claro'}`}>{n}</span>
            <span className="mt-1.5 flex h-2 gap-0.5">
              {falta ? <span className="text-[8.5px] font-bold uppercase tracking-wider text-alerta">ausente</span> : Array.from({ length: Math.min(c, 6) }, (_, i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-ouro" />)}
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
      <div className="relative flex h-[80px] w-[80px] items-center justify-center rounded-full border border-ouro/60 bg-[radial-gradient(circle_at_50%_35%,#4A3858,#1B1323)] shadow-brilho">
        <span className="numero-grande text-[38px] text-ouro-claro">{n}</span>
      </div>
      <p className="mt-2 text-[9.5px] font-bold uppercase tracking-[.08em] text-ouro">{rotulo}</p>
    </div>
  );
}

const TIPO: Record<Bloqueio['tipo'], string> = {
  ausente: 'Número que falta',
  sequencia: 'Padrão repetido',
  caminho: 'Lado difícil do Caminho',
  tensao: 'Conflito interno',
  excesso: 'Excesso',
};

/** Medidor: N bloqueios ativos, em segmentos vermelhos. */
function Medidor({ n }: { n: number }) {
  const total = 5;
  const r = 52;
  const c = 2 * Math.PI * r;
  const seg = c / total;
  return (
    <div className="relative mx-auto h-[150px] w-[150px]">
      <div className="absolute inset-4 rounded-full bg-alerta-vivo/25 blur-2xl animate-pulsa" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
        {Array.from({ length: total }, (_, i) => (
          <circle
            key={i}
            cx="60"
            cy="60"
            r={r}
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            stroke={i < n ? '#FF4D63' : 'rgba(255,255,255,.08)'}
            strokeDasharray={`${seg - 7} ${c}`}
            strokeDashoffset={-i * seg}
            className={i < n ? 'drop-shadow-[0_0_6px_rgba(255,77,99,.9)]' : ''}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="numero-grande text-[52px] text-white [text-shadow:0_0_24px_rgba(255,77,99,.8)]">{n}</span>
        <span className="-mt-1 text-[9.5px] font-bold uppercase tracking-[.2em] text-alerta">bloqueios</span>
      </div>
    </div>
  );
}

function CartaoBloqueio({ b, i, contagem, area, onDestravar }: { b: Bloqueio; i: number; contagem: number[]; area: string; onDestravar?: () => void }) {
  return (
    <Revela atraso={i * 80}>
      <article className="relative overflow-hidden rounded-[24px] border border-alerta-vivo/45 bg-gradient-to-b from-alerta-fundo via-[#221019] to-ameixa-noite shadow-[0_0_40px_-18px_rgba(255,77,99,.7)]">
        <div className="flex items-center gap-2 bg-alerta-vivo/15 px-5 py-2">
          <AlertTriangle size={14} className="text-alerta-vivo" />
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-alerta">
            Bloqueio {i + 1} · {TIPO[b.tipo]}
          </p>
        </div>
        <div className="px-5 pb-5 pt-4">
          <div className="flex items-center gap-4">
            <div className="flex h-[64px] min-w-[64px] shrink-0 items-center justify-center rounded-2xl border border-alerta-vivo/70 bg-alerta-escuro px-2 shadow-[0_0_22px_rgba(255,77,99,.45)]">
              <span className={`font-serif leading-none text-white ${b.marca.length > 3 ? 'text-[19px]' : 'text-[30px]'}`}>{b.marca}</span>
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-[22px] leading-[1.12] text-marfim">{b.titulo}</h3>
              <p className="mt-1 text-[12px] text-marfim/50">{b.origem}</p>
            </div>
          </div>
          {b.tipo === 'ausente' && i === 0 && (
            <div className="mt-5">
              <GradeNumeros contagem={contagem} destaque={[b.n]} />
            </div>
          )}
          <p className="mt-4 text-[15.5px] leading-snug text-marfim/85">{b.texto}</p>
          <div className="mt-3 rounded-2xl border-l-[3px] border-alerta-vivo bg-white/[.04] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-alerta">Como aparece em {area}</p>
            <p className="mt-1 text-[15px] font-medium leading-snug text-marfim">{b.sintoma}</p>
          </div>
          <button type="button" onClick={onDestravar} className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-ouro/25 bg-ouro/[.05] px-4 py-2.5 text-left transition hover:bg-ouro/10">
            <Lock size={15} className="shrink-0 text-ouro" />
            <p className="flex-1 text-[13px] leading-snug text-marfim/70">
              Chave para destravar: <b className="text-ouro-claro">{b.chave.nome}</b> <span className="text-marfim/40">· no seu mapa</span>
            </p>
            <ArrowRight size={15} className="shrink-0 text-ouro/70" />
          </button>
        </div>
      </article>
    </Revela>
  );
}

function MomentoVida({ mo }: { mo: Momento }) {
  const [faseNome, faseTexto] = mo.fase.split('|');
  return (
    <div className="vidro px-5 py-6 text-left">
      <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">Por que isso pesa agora</p>
      <h3 className="mt-2 font-serif text-[22px] leading-tight text-marfim">
        {mo.idade} anos: a sua <span className="ouro-texto">{faseNome}</span>
      </h3>
      {/* Linha dos 4 pináculos */}
      <div className="mt-9 flex gap-1.5">
        {mo.pinaculos.map((p, i) => {
          const atual = i === mo.atual;
          return (
            <div key={i} className="relative flex-1">
              {atual && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9.5px] font-bold uppercase tracking-[.14em] text-ouro-claro">você está aqui</span>
              )}
              <div
                className={`flex h-14 flex-col items-center justify-center rounded-xl border transition ${
                  atual ? 'border-ouro bg-ouro/15 shadow-brilho' : p.ausente ? 'border-alerta/40 bg-alerta-fundo/60' : 'border-white/10 bg-white/[.03]'
                } ${i < mo.atual ? 'opacity-50' : ''}`}
              >
                <span className={`font-serif text-[22px] leading-none ${atual ? 'text-ouro-claro' : p.ausente ? 'text-alerta' : 'text-marfim/70'}`}>{p.n}</span>
                {p.ausente && <span className="mt-0.5 text-[8.5px] font-bold uppercase tracking-wider text-alerta">falta no nome</span>}
              </div>
              <p className="mt-1.5 text-center text-[10.5px] text-marfim/45">{p.ate === null ? `${p.de}+ anos` : `${p.de}–${p.ate}`}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-[14.5px] leading-snug text-marfim/80">{faseTexto}</p>
      <div className="mt-4 space-y-2.5">
        <div className="rounded-2xl bg-white/[.04] px-4 py-3">
          <p className="text-[9.5px] font-bold uppercase tracking-[.16em] text-ouro">Este período pede</p>
          <p className="mt-1 text-[14.5px] leading-snug text-marfim/90">{mo.pede.replace(/^./, (c) => c.toUpperCase())}.</p>
        </div>
        <div className="rounded-2xl bg-white/[.04] px-4 py-3">
          <p className="text-[9.5px] font-bold uppercase tracking-[.16em] text-alerta">O seu desafio agora · {mo.desafio.n}</p>
          <p className="mt-1 text-[14.5px] leading-snug text-marfim/90">{mo.desafio.texto.replace(/^./, (c) => c.toUpperCase())}.</p>
        </div>
      </div>
      {mo.liga.texto && (
        <p className={`mt-4 rounded-2xl px-4 py-3 text-[14.5px] leading-snug ${mo.liga.forte ? 'border border-alerta-vivo/40 bg-alerta-fundo text-marfim' : 'text-marfim/80'}`}>
          {mo.liga.forte && <AlertTriangle size={15} className="mb-0.5 mr-1.5 inline text-alerta" />}
          {mo.liga.texto}
        </p>
      )}
      {(mo.tempoLinha || mo.proximo) && (
        <div className="mt-3 rounded-2xl border-l-[3px] border-alerta-vivo bg-white/[.04] px-4 py-3 text-[14.5px] leading-snug text-marfim/90">
          {mo.tempoLinha && <p>{mo.tempoLinha}</p>}
          {mo.proximo && <p className={mo.tempoLinha ? 'mt-2 font-semibold text-marfim' : 'font-semibold text-marfim'}>{mo.proximo}</p>}
        </div>
      )}
    </div>
  );
}

/** Destaca a primeira ideia da frase (até ":" ou o primeiro ponto) e deixa o resto mais leve. */
function Destaque({ t, claro }: { t: string; claro?: boolean }) {
  const m = /^(.+?[:.])\s+(.+)$/.exec(t);
  if (!m) return <span className={claro ? 'text-marfim' : 'text-ameixa'}>{t}</span>;
  return (
    <>
      <b className="font-semibold text-marfim">{m[1]}</b> <span className="text-marfim/70">{m[2]}</span>
    </>
  );
}

export function Diagnostico({ r, onSeguir, onDestravar }: { r: Respostas; onSeguir: () => void; onDestravar?: () => void }) {
  const d = useMemo(() => diagnosticar(r), [r]);
  const g = r.genero;
  const m = d.mapa;
  const cena = CENAS[r.area][r.cena];
  const ano = ANOS[d.ano.n];
  const nB = d.bloqueios.length;
  const area = AREAS[r.area].titulo.toLowerCase();
  const titulos = d.bloqueios.map((b) => b.titulo.toLowerCase());
  const dias = diasParaAno(m.anoRef);
  const lista = titulos.length > 1 ? `${titulos.slice(0, -1).join(', ')} e ${titulos.at(-1)}` : titulos[0];
  return (
    <div>
      <section className="cascata pt-2 text-center">
        <p className="rotulo">Etapa 1 · O seu diagnóstico</p>
        <h1 className="titulo mt-4 text-[29px]">
          {d.primeiro}, o seu mapa tem um potencial alto <span className="text-alerta">e {nB} bloqueios impedindo que ele vire prosperidade.</span>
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
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">☀ O que o seu mapa tem de forte</p>
          <p className="mt-2 font-serif text-[30px] leading-tight">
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
      <Revela className="mt-12 text-center">
        <p className="font-serif text-[25px] leading-snug text-marfim">
          Então por que isso <span className="text-alerta">ainda não virou prosperidade?</span>
        </p>
        <div className="mt-6">
          <Medidor n={nB} />
        </div>
        <p className="texto mx-auto mt-4 max-w-[340px]">
          Encontramos <b className="text-alerta">{nB} bloqueios ativos</b> no seu nome e na sua data. Cada um tem uma origem no seu mapa e um jeito de aparecer na sua vida, e eles estão agindo agora, mesmo que você não perceba.
        </p>
      </Revela>

      <div className="mt-7 space-y-4">
        {d.bloqueios.map((b, i) => (
          <CartaoBloqueio key={`${b.tipo}-${b.n}-${i}`} b={b} i={i} contagem={d.contagem} area={area} onDestravar={onDestravar} />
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
                    <span className={fraco ? 'font-bold text-alerta' : 'text-marfim/85'}>
                      {p.nome}
                      {fraco && ' · em falta'}
                    </span>
                    <span className={fraco ? 'text-alerta' : 'text-ouro-claro'}>{p.pct}%</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/[.07]">
                    <div className={`h-full rounded-full ${fraco ? 'bg-alerta-vivo shadow-[0_0_10px_rgba(255,77,99,.8)]' : 'bg-gradient-to-r from-ouro-escuro to-ouro-claro'}`} style={{ width: `${Math.max(4, p.pct)}%` }} />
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

      {/* Custo: efeito dominó */}
      <Revela className="mt-6">
        <div className="relative overflow-hidden rounded-[26px] border border-alerta-vivo/40 bg-alerta-fundo px-5 py-6">
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-alerta">O que isso já está custando</p>
          <p className="mt-3 font-serif text-[21px] italic leading-snug text-marfim">“{gen(cena.texto, g)}”</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {d.tempo && (
              <span className="flex items-center gap-1.5 rounded-full border border-alerta-vivo/40 bg-black/20 px-3 py-1.5 text-[13px] text-marfim">
                <Clock size={14} className="text-alerta" /> {d.tempo}
              </span>
            )}
            <span className="flex items-center gap-1.5 rounded-full border border-alerta-vivo/40 bg-black/20 px-3 py-1.5 text-[13px] text-marfim">
              <Weight size={14} className="text-alerta" /> {d.pesa}
            </span>
          </div>
          <ol className="relative mt-6 space-y-5 pl-11">
            <span className="absolute bottom-3 left-[15px] top-3 w-[2px] bg-gradient-to-b from-alerta-vivo/80 via-alerta-vivo/50 to-alerta-vivo" />
            {[
              { ic: Eye, rot: 'O que está por trás', t: d.fundo },
              { ic: Share2, rot: `E não fica só em ${area}`, t: d.efeito },
              { ic: Repeat, rot: 'Por que não passa sozinho', t: `Não é falta de esforço: na numerologia, bloqueio que não é destravado volta sempre, do mesmo jeito.` },
            ].map(({ ic: Ic, rot, t }) => (
              <li key={rot} className="relative">
                <span className="absolute -left-11 flex h-8 w-8 items-center justify-center rounded-full border border-alerta-vivo/70 bg-alerta-escuro text-white shadow-[0_0_12px_rgba(255,77,99,.45)]">
                  <Ic size={15} />
                </span>
                <p className="text-[10.5px] font-bold uppercase tracking-[.18em] text-alerta">{rot}</p>
                <p className="mt-1 text-[15.5px] leading-snug"><Destaque t={t} claro /></p>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-2xl border border-alerta-vivo/50 bg-black/25 px-4 py-4">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.2em] text-alerta">
              <AlertTriangle size={13} /> Se nada mudar
            </p>
            <ul className="mt-3 space-y-2.5">
              {d.futuro.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15.5px] leading-snug text-marfim">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-alerta-vivo shadow-[0_0_8px_rgba(255,77,99,.9)]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Revela>

      {/* Momento de vida */}
      <Revela className="mt-6">
        <MomentoVida mo={d.momento} />
      </Revela>

      {/* Ciclo */}
      <Revela className="mt-6">
        <div className={`overflow-hidden rounded-[26px] border ${dias > 0 && dias <= 60 ? 'border-alerta-vivo/45' : 'border-ouro/20'} bg-gradient-to-b from-white/[.06] to-white/[.02]`}>
          {dias > 0 && dias <= 60 && (
            <div className="flex items-center justify-center gap-3 bg-alerta-vivo/15 px-5 py-3">
              <span className="numero-grande text-[40px] text-white [text-shadow:0_0_20px_rgba(255,77,99,.8)]">{dias}</span>
              <p className="text-left text-[14px] font-semibold leading-tight text-marfim">
                {dias === 1 ? 'dia' : 'dias'} para o seu<br />
                <span className="text-alerta">Ano Pessoal {m.anoRef} começar</span>
              </p>
            </div>
          )}
          <div className="flex items-center gap-4 px-5 py-5">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg viewBox="0 0 64 64" className="absolute inset-0 animate-giraLento">
                <circle cx="32" cy="32" r="30" fill="none" stroke="#D9B678" strokeOpacity=".5" strokeDasharray="2 5" />
              </svg>
              <span className="numero-grande text-[32px] text-ouro-claro">{d.ano.n}</span>
            </div>
            <div className="text-left">
              <p className="text-[10.5px] font-bold uppercase tracking-[.2em] text-ouro">
                Ano Pessoal {m.anoRef} · {ano.tema}
              </p>
              <p className="mt-1 text-[15px] leading-snug text-marfim/90">{d.janela}</p>
            </div>
          </div>
        </div>
      </Revela>

      {/* Resumo */}
      <Revela className="mt-10">
        <div className="papel relative overflow-hidden px-6 pb-6 pt-7">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-alerta-escuro via-alerta-vivo to-alerta-escuro" />
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-alerta-escuro">Em resumo</p>
          <p className="mt-3 font-serif text-[20px] leading-snug text-ameixa">
            {d.primeiro}, você tem o dom de <b>{d.dom.charAt(0).toLowerCase() + d.dom.slice(1)}</b>. O que trava a sua prosperidade não é falta de esforço: é <span className="text-alerta-escuro">{lista}</span>.
          </p>
          <p className="mt-3 text-[15px] leading-snug text-ameixa/75">{d.persona.dor}</p>
          <p className="mt-3 border-t border-ameixa/15 pt-3 text-[15px] font-bold text-alerta-escuro">Sem destravar, o padrão continua: mais esforço, o mesmo resultado.</p>
        </div>
      </Revela>

      <Revela className="mt-10 text-center">
        <p className="font-serif text-[24px] leading-snug text-marfim">
          A boa notícia: <span className="ouro-texto">bloqueio de nome dá para destravar.</span>
        </p>
        <p className="texto mt-2">O mesmo mapa que mostra o que trava mostra o caminho até o que você quer:</p>
        <p className="mx-auto mt-3 max-w-[340px] rounded-2xl border border-ouro/45 bg-ouro/[.08] px-4 py-3 font-serif text-[19px] leading-snug text-ouro-claro">{d.desejo}.</p>
        <p className="texto mt-3">Cada bloqueio tem uma chave. Mas quanto mais tempo ele fica ativo, mais difícil fica de soltar.</p>
        <button type="button" onClick={onSeguir} className="btn-ouro mt-6">
          Ver como destravar meus bloqueios <ArrowRight size={18} />
        </button>
        <Avaliacao className="mt-5" mapas />
      </Revela>
    </div>
  );
}
