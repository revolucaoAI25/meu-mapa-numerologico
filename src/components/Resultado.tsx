'use client';

import Image from 'next/image';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Check, ChevronDown, Download, KeyRound, Lock, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { mapaCompleto, previa, type Bloco } from '@/lib/leitura';
import { codificar, AREAS, type Respostas } from '@/lib/quiz';
import { num } from '@/lib/numeros';
import { brl, depoimentos, especialista, marca, preco } from '@/config/oferta';
import { comLeitura, destinoCheckout, track } from '@/lib/tracking';
import type { Conta } from '@/lib/numerologia';
import { Estrela, Faiscas, Mandala, Selo } from './Simbolos';
import { Amostra, Retrato } from './Funil';

/* ----------------------------- utilidades ----------------------------- */

/** **negrito** e *itálico* simples. */
export function Md({ t }: { t: string }) {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith('**') ? (
          <b key={i} className="font-bold text-marfim">{p.slice(2, -2)}</b>
        ) : p.startsWith('*') && p.length > 2 ? (
          <em key={i} className="italic">{p.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Aparece ao entrar na tela (blur + subida). */
export function Revela({ children, className = '', atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOk(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`revela ${ok ? 'visivel' : ''} ${className}`} style={{ transitionDelay: `${atraso}ms` }}>
      {children}
    </div>
  );
}

function Divisor() {
  return (
    <div className="filete my-10 opacity-80">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-ouro/60" />
      <Estrela className="h-3.5 w-3.5" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-ouro/60" />
    </div>
  );
}

export function ContaLinha({ conta }: { conta: Conta }) {
  return (
    <div className="text-[13px] leading-relaxed text-marfim/70">
      <div className="flex flex-wrap gap-1">
        {conta.partes.map((p, i) => (
          <span key={i} className="inline-flex flex-col items-center rounded-md border border-ouro/15 bg-white/[.03] px-1.5 py-0.5">
            {p.rotulo !== String(p.valor) && <span className="text-[10px] uppercase tracking-wider text-marfim/45">{p.rotulo}</span>}
            <span className="font-serif text-[15px] text-ouro-claro">{p.valor}</span>
          </span>
        ))}
      </div>
      <p className="mt-2 font-serif text-[17px] text-marfim">
        = {conta.passos.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="mx-1 text-ouro">→</span>}
            <span className={i === conta.passos.length - 1 ? 'acesa' : ''}>{s}</span>
          </Fragment>
        ))}
      </p>
    </div>
  );
}

/* ----------------------------- diagrama ----------------------------- */

/** Pentagrama do mapa: 3 posições acesas (prévia) e 2 com cadeado (Expressão e Ano Pessoal). */
export function DiagramaMapa({ c, m, p, e, a, liberado = false }: { c: number; m: number; p: number; e?: number; a?: number; liberado?: boolean }) {
  const pts = [
    { rot: 'Caminho', n: c, x: 150, y: 30, on: true },
    { rot: 'Motivação', n: m, x: 262, y: 112, on: true },
    { rot: 'Personalidade', n: p, x: 220, y: 246, on: true },
    { rot: 'Ano Pessoal', n: a, x: 80, y: 246, on: liberado },
    { rot: 'Expressão', n: e, x: 38, y: 112, on: liberado },
  ];
  const estrela = [0, 2, 4, 1, 3, 0].map((i) => `${pts[i].x},${pts[i].y}`).join(' ');
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <Mandala className="absolute left-[6%] top-[6%] h-[88%] w-[88%] opacity-40" />
      <svg viewBox="0 0 300 290" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <radialGradient id="dg-n" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#4A3858" />
            <stop offset="1" stopColor="#1B1323" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="148" r="126" fill="none" stroke="#D9B678" strokeOpacity=".25" strokeDasharray="2 6" />
        <polyline points={estrela} fill="none" stroke="#D9B678" strokeOpacity=".35" strokeWidth="1" className="desenha" />
        <polygon points={`${pts[0].x},${pts[0].y} ${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y}`} fill="#D9B678" fillOpacity=".07" stroke="#F2DDAE" strokeWidth="1.4" className="desenha" />
        {pts.map((q) => (
          <g key={q.rot}>
            <circle cx={q.x} cy={q.y} r="24" fill="url(#dg-n)" stroke={q.on ? '#F2DDAE' : '#66586A'} strokeWidth={q.on ? 1.6 : 1} />
            {q.on && <circle cx={q.x} cy={q.y} r="30" fill="none" stroke="#D9B678" strokeOpacity=".35" className="animate-pulsa" />}
            {q.on ? (
              <text x={q.x} y={q.y + 8} textAnchor="middle" fontFamily="var(--font-serif)" fontSize="23" fill="#FFE9B8">{q.n}</text>
            ) : (
              <g transform={`translate(${q.x - 7} ${q.y - 9})`} stroke="#B9A9BE" fill="none" strokeWidth="1.6">
                <rect x="1" y="7" width="12" height="10" rx="2" />
                <path d="M3.5 7V5a3.5 3.5 0 0 1 7 0v2" />
              </g>
            )}
            <text x={q.x} y={q.y + (q.y > 200 ? 44 : -34)} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="9.5" letterSpacing="1.6" fill={q.on ? '#D9B678' : '#8E7F93'}>
              {q.rot.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ----------------------------- blocos da leitura ----------------------------- */

const ESTILO: Record<NonNullable<Bloco['tipo']>, { caixa: string; rotulo: string; icone: string }> = {
  neutro: { caixa: 'vidro', rotulo: 'text-ouro', icone: '✦' },
  potencial: { caixa: 'vidro ring-1 ring-ouro/50 shadow-ouro', rotulo: 'text-ouro-claro', icone: '☀' },
  atencao: { caixa: 'rounded-[26px] border border-malva/40 bg-malva/[.09] backdrop-blur-md', rotulo: 'text-malva', icone: '☾' },
  chave: { caixa: 'papel', rotulo: 'text-uva', icone: '⚿' },
};

function BlocoLeitura({ b, i }: { b: Bloco; i: number }) {
  const e = ESTILO[b.tipo ?? 'neutro'];
  return (
    <Revela atraso={60}>
      <article className={`${e.caixa} relative overflow-hidden px-5 py-6`}>
        <div className="flex items-center gap-3">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-current text-[14px] ${e.rotulo}`}>{e.icone}</span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-marfim/40">Parte {i + 1}</p>
            <h3 className={`font-serif text-[21px] leading-tight ${b.tipo === 'atencao' ? 'text-malva' : 'text-marfim'}`}>{b.titulo}</h3>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {b.paragrafos.map((p, k) => (
            <p key={k} className="texto text-[15.5px]">
              <Md t={p} />
            </p>
          ))}
        </div>
      </article>
    </Revela>
  );
}

/* ----------------------------- livro 3D ----------------------------- */

export function Livro({ nome, numero, className = '' }: { nome: string; numero: number; className?: string }) {
  return (
    <div className={`livro-3d mx-auto ${className}`}>
      <div className="livro-capa">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(217,182,120,.25),transparent_60%)]" />
        <Mandala className="absolute left-1/2 top-[18%] h-[62%] w-[92%] -translate-x-1/2 opacity-50" />
        <div className="relative flex h-full flex-col items-center px-4 pb-5 pt-6 text-center">
          <Selo className="h-10 w-10" fundo={false} />
          <p className="mt-2 text-[7.5px] font-bold uppercase tracking-[.32em] text-ouro/80">{marca.nome}</p>
          <p className="numero-grande mt-auto text-[64px] text-ouro-claro">{numero}</p>
          <p className="mt-auto font-serif text-[15px] leading-tight text-marfim">Meu Mapa Numerológico<br /><span className="ouro-texto">da Prosperidade</span></p>
          <span className="my-2 h-px w-14 bg-ouro/50" />
          <p className="font-serif text-[13px] italic text-ouro-claro">{nome}</p>
        </div>
      </div>
      <div className="livro-paginas" />
    </div>
  );
}

/* ----------------------------- carta ----------------------------- */

export function Carta({ nome, numero, posicao, potencial, pergunta }: { nome: string; numero: number; posicao: string; potencial: string; pergunta: string }) {
  return (
    <div className="relative mx-auto w-[220px] overflow-hidden rounded-[22px] border border-ouro/60 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite p-4 text-center shadow-brilho">
      <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-ouro/25" />
      <Mandala className="absolute -right-10 -top-10 h-40 w-40 opacity-30" />
      <p className="text-[8px] font-bold uppercase tracking-[.3em] text-ouro">Carta do Meu Nome</p>
      <p className="mt-2 font-serif text-[18px] text-marfim">{nome}</p>
      <p className="numero-grande mt-1 text-[58px] text-ouro-claro">{numero}</p>
      <p className="text-[9px] font-bold uppercase tracking-[.25em] text-malva">{posicao}</p>
      <p className="mt-3 text-[11.5px] leading-snug text-marfim/80">{potencial[0].toUpperCase() + potencial.slice(1)}.</p>
      <p className="mt-3 rounded-xl bg-white/[.06] px-2 py-2 font-serif text-[12px] italic leading-snug text-ouro-claro">{pergunta}</p>
    </div>
  );
}

/* ----------------------------- FAQ ----------------------------- */

const FAQ = [
  ['Como recebo o meu mapa?', 'Assim que o pagamento é confirmado, você vê a página “Seu mapa está pronto” com o mapa para ler no celular e o PDF para baixar. O link também chega no seu e-mail.'],
  ['Preciso responder o quiz de novo?', 'Não. A compra fica ligada à leitura que você acabou de fazer, com o seu nome e a sua data.'],
  ['O mapa é igual para todo mundo?', 'Não. Cada número é calculado com o seu nome completo de nascimento e a sua data, e a interpretação muda conforme a posição em que ele aparece e a combinação entre eles.'],
  ['É assinatura?', 'Não. É um pagamento único de R$ 19,90. Os complementos do checkout são opcionais.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia. Se não fizer sentido para você, pede o reembolso e recebe o valor de volta.'],
  ['A numerologia prevê o futuro?', 'Não é essa a proposta. O mapa é uma leitura simbólica para autoconhecimento: ele ajuda você a observar seus potenciais, tensões e escolhas por um ângulo novo.'],
];

function Pergunta({ q, a }: { q: string; a: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className="border-b border-ouro/15">
      <button type="button" onClick={() => setAberto((v) => !v)} className="flex w-full items-center justify-between gap-4 py-4 text-left font-serif text-[17px] text-marfim">
        {q}
        <ChevronDown size={18} className={`shrink-0 text-ouro transition ${aberto ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-500 ${aberto ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <p className="overflow-hidden text-[15px] leading-relaxed text-marfim/70">{a}</p>
      </div>
    </div>
  );
}

/* ----------------------------- principal ----------------------------- */

export function Resultado({ r }: { r: Respostas }) {
  const pv = useMemo(() => previa(r), [r]);
  const mc = useMemo(() => mapaCompleto(r), [r]);
  const [contas, setContas] = useState(false);
  const [guardada, setGuardada] = useState(false);
  const [sticky, setSticky] = useState(false);
  const ofertaRef = useRef<HTMLDivElement>(null);
  const precoRef = useRef<HTMLDivElement>(null);
  const [C, M, P] = pv.numeros;
  const E = mc.resumo[1];
  const A = mc.resumo[4];
  const base = process.env.NEXT_PUBLIC_CHECKOUT || '';

  useEffect(() => {
    track('ViewContent', { content_name: marca.produto, value: preco.principal, currency: 'BRL' });
    const onScroll = () => {
      const o = ofertaRef.current?.getBoundingClientRect();
      const pz = precoRef.current?.getBoundingClientRect();
      const passou = !!o && o.top < window.innerHeight * 0.4;
      const vendoPreco = !!pz && pz.top < window.innerHeight && pz.bottom > 0;
      setSticky(passou && !vendoPreco);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const comprar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track('InitiateCheckout', { content_name: marca.produto, value: preco.principal, currency: 'BRL' });
    if (!base) return;
    e.preventDefault();
    window.location.href = comLeitura(destinoCheckout(base, e.currentTarget.href), codificar(r));
  };
  const href = base ? comLeitura(base, codificar(r)) : '#preco';

  const guardar = () => {
    try {
      localStorage.setItem('cdn:chave', JSON.stringify({ ...pv.chave, em: Date.now() }));
    } catch {
      /* sem armazenamento: só mostra a confirmação */
    }
    setGuardada(true);
    setTimeout(() => ofertaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1600);
  };

  const Cta = ({ texto = 'Quero abrir meu mapa completo', className = '' }: { texto?: string; className?: string }) => (
    <a href={href} onClick={comprar} className={`btn-ouro ${className}`}>
      <Sparkles size={18} /> {texto}
    </a>
  );

  const capitulos = [
    { t: 'Seu mapa em uma página', d: 'Os cinco números, os potenciais principais, o ponto de atenção e o tema do seu ciclo atual.', n: '✦' },
    { t: 'Caminho de Vida', d: `A conta da sua data (${C.conta.passos.join(' → ')}) e o tema da sua trajetória.`, n: C.numero },
    { t: 'Expressão', d: 'Todas as letras do seu nome completo e a sua forma de agir e se expressar.', n: '?', lock: true },
    { t: 'Motivação', d: `As vogais do seu nome (${M.conta.passos.join(' → ')}) e o que move você por dentro.`, n: M.numero },
    { t: 'Personalidade', d: `As consoantes (${P.conta.passos.join(' → ')}) e a impressão que você transmite.`, n: P.numero },
    { t: `Ano Pessoal ${mc.anoRef}`, d: 'O tema simbólico do seu ano, com a conta e três perguntas.', n: '?', lock: true },
    { t: 'Triângulo do nome completo', d: 'O desenho inteiro, com a regra de formação e a leitura das linhas.', n: '△' },
    { t: 'Leitura integrada', d: `As relações entre os números, em escolhas pessoais, projetos, convivência e trabalho, terminando em ${AREAS[r.area].titulo.toLowerCase()}.`, n: '∞' },
  ];

  return (
    <div className="pb-28">
      {/* ======================= PRÉVIA ======================= */}
      <section className="cascata pt-2 text-center">
        <p className="rotulo">Sua primeira leitura · {marca.experiencia}</p>
        <h1 className="titulo mt-4 text-[28px]">
          <Md t={pv.manchete} />
        </h1>
      </section>

      <div className="mt-8 grid grid-cols-3 gap-2.5">
        {pv.numeros.map((n, i) => (
          <div key={n.rotulo} className="vidro relative overflow-hidden px-2 pb-4 pt-5 text-center tela-entra" style={{ animationDelay: `${200 + i * 180}ms` }}>
            <p className="text-[9px] font-bold uppercase tracking-[.12em] text-ouro">{n.rotulo}</p>
            <p className="numero-grande mt-2 text-[52px] text-ouro-claro">{n.numero}</p>
            <p className="mt-2 text-[11.5px] leading-tight text-marfim/70">{n.tema}</p>
          </div>
        ))}
      </div>

      <button type="button" onClick={() => setContas((v) => !v)} className="mx-auto mt-4 flex items-center gap-1.5 text-[13px] text-ouro underline-offset-4 hover:underline">
        Ver de onde veio essa conta <ChevronDown size={15} className={`transition ${contas ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-700 ${contas ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="space-y-3 overflow-hidden">
          {pv.numeros.map((n) => (
            <div key={n.rotulo} className="vidro px-4 py-4">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-ouro">
                {n.rotulo} <span className="font-normal normal-case tracking-normal text-marfim/50">· {n.fonte}</span>
              </p>
              <div className="mt-2">
                <ContaLinha conta={n.conta} />
              </div>
            </div>
          ))}
          <p className="px-2 text-[12px] leading-relaxed text-marfim/45">Tabela pitagórica (A=1 … I=9, J=1 …). Acentos são ignorados, Y conta como consoante e os números mestres 11, 22 e 33 são mantidos.</p>
        </div>
      </div>

      <Revela className="mt-10">
        <DiagramaMapa c={C.numero} m={M.numero} p={P.numero} />
        <p className="mx-auto mt-2 max-w-[330px] text-center text-[13.5px] leading-relaxed text-marfim/60">
          O triângulo aceso é o que esta prévia lê. <span className="text-malva">Expressão</span> e <span className="text-malva">Ano Pessoal</span> completam o seu mapa.
        </p>
      </Revela>

      <div className="mt-10 space-y-4">
        {pv.blocos.map((b, i) => (
          <BlocoLeitura key={b.titulo} b={b} i={i} />
        ))}
      </div>

      {/* Primeira chave */}
      <Revela className="mt-8">
        <div className="papel relative overflow-hidden px-6 pb-7 pt-8 text-center">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-ouro-escuro via-ouro-claro to-ouro-escuro" />
          <KeyRound className="mx-auto text-ouro-escuro" size={30} />
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[.26em] text-uva">Sua primeira chave</p>
          <p className="mt-1 font-serif text-[30px] text-ameixa">{pv.chave.nome}</p>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-ameixa/85">{pv.chave.pratica}</p>
          <p className="mt-4 rounded-2xl bg-malva/70 px-4 py-3 font-serif text-[16px] italic leading-snug text-ameixa">“{pv.chave.pergunta}”</p>
          <button type="button" onClick={guardar} className={`btn mt-6 w-full ${guardada ? 'bg-ameixa text-ouro-claro' : 'bg-ameixa text-marfim hover:bg-ameixa-claro'}`}>
            {guardada ? (
              <>
                <Check size={18} /> Chave guardada neste aparelho
              </>
            ) : (
              <>
                <KeyRound size={18} /> Guardar minha primeira chave
              </>
            )}
          </button>
          {guardada && <Faiscas n={18} />}
        </div>
      </Revela>

      {/* ======================= OFERTA ======================= */}
      <div ref={ofertaRef} className="scroll-mt-6" />
      <Divisor />

      <section className="text-center">
        <Revela>
          <p className="rotulo">A leitura completa</p>
          <h2 className="titulo mt-4">
            {pv.primeiro}, você já viu algumas peças do seu mapa. <span className="ouro-texto">Agora conheça a leitura completa.</span>
          </h2>
          <p className="texto mt-5">
            Sua primeira leitura mostrou que você tem facilidade para <b className="text-marfim">{pv.potencial}</b>, mostrou <b className="text-marfim">{pv.relacao}</b> e um ponto que merece sua atenção neste momento. No <b className="text-ouro-claro">{marca.produto}</b>, você recebe a interpretação dos cinco números, o triângulo do seu nome completo e as práticas escolhidas para começar por <b className="text-marfim">{AREAS[r.area].titulo.toLowerCase()}</b>.
          </p>
        </Revela>

        <Revela className="relative mt-10">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ouro/20 blur-3xl" />
          <div className="relative flex items-end justify-center gap-3">
            <Livro nome={mc.nome} numero={C.numero} className="w-[190px]" />
            <div className="papel w-[132px] -rotate-[4deg] px-3 pb-3 pt-4 text-left">
              <p className="text-[7px] font-bold uppercase tracking-[.2em] text-uva">Capítulo 2</p>
              <p className="font-serif text-[13px] leading-tight text-ameixa">Caminho de Vida</p>
              <p className="mt-1 font-serif text-[26px] leading-none text-ouro-escuro">{C.numero}</p>
              <p className="mt-1 text-[7.5px] leading-snug text-ameixa/70">{C.conta.passos.join(' → ')}</p>
              <div className="mt-2 space-y-1">
                {[0, 1, 2, 3, 4].map((k) => (
                  <span key={k} className="block h-[3px] rounded bg-ameixa/15" style={{ width: `${92 - k * 9}%` }} />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-5 text-[12.5px] text-marfim/50">Capa com o seu nome · página interna do seu mapa</p>
        </Revela>
      </section>

      {/* Índice */}
      <Revela className="mt-10">
        <div className="vidro px-5 py-6">
          <p className="rotulo">O que está no seu mapa</p>
          <ol className="mt-4 space-y-3.5">
            {capitulos.map((c, i) => (
              <li key={c.t} className="flex gap-3.5">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-serif text-[18px] ${c.lock ? 'border-malva/40 text-malva' : 'border-ouro/60 text-ouro-claro'}`}>
                  {c.lock ? <Lock size={15} /> : c.n}
                </span>
                <div>
                  <p className="font-serif text-[17px] leading-tight text-marfim">
                    <span className="mr-1.5 text-[12px] text-ouro/70">{String(i + 1).padStart(2, '0')}</span>
                    {c.t}
                  </p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-marfim/60">{c.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Revela>

      {/* Bloqueados */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[
          { rot: 'Expressão', sub: `${E.fonte}`, txt: 'Como você age, decide e se expressa' },
          { rot: `Ano Pessoal ${mc.anoRef}`, sub: 'sua data + o ano', txt: 'O tema simbólico do seu ciclo atual' },
        ].map((b, i) => (
          <Revela key={b.rot} atraso={i * 120}>
            <div className="relative overflow-hidden rounded-[22px] border border-malva/30 bg-white/[.03] px-3 pb-4 pt-5 text-center">
              <p className="text-[9.5px] font-bold uppercase tracking-[.2em] text-malva">{b.rot}</p>
              <p className="numero-grande mt-2 select-none text-[48px] text-ouro-claro blur-[7px]">{i === 0 ? E.numero : A.numero}</p>
              <p className="mt-1 text-[11px] text-marfim/45">{b.sub}</p>
              <p className="mt-2 text-[12px] leading-snug text-marfim/70">{b.txt}</p>
              <span className="absolute right-3 top-3 text-malva"><Lock size={13} /></span>
            </div>
          </Revela>
        ))}
      </div>

      {/* Especialista */}
      <Revela className="mt-12">
        <div className="vidro relative overflow-hidden px-5 pb-6 pt-6">
          <div className="flex items-center gap-4">
            <Retrato className="h-16 w-16 shrink-0" />
            <div className="text-left">
              <p className="font-serif text-[19px] leading-tight text-marfim">{especialista.nome || `Especialista da ${marca.nome}`}</p>
              <p className="text-[12.5px] leading-snug text-marfim/55">{especialista.funcao}</p>
            </div>
          </div>
          <p className="mt-5 font-serif text-[19px] leading-snug text-ouro-claro">“Uma conta só vira leitura quando a gente olha a posição.”</p>
          <p className="texto mt-3 text-[15px]">
            “No seu mapa, cada capítulo segue o mesmo caminho: primeiro a conta, para você conferir; depois o que aquele número significa naquela posição; e, no fim, uma pergunta ou exercício para observar isso na sua semana.”
          </p>
          <div className="papel mt-5 px-4 py-4 text-left">
            <p className="text-[9.5px] font-bold uppercase tracking-[.2em] text-uva">Página comentada</p>
            <div className="mt-3 space-y-2.5 text-[12.5px] leading-snug text-ameixa/85">
              <p><span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ameixa text-[10px] font-bold text-ouro-claro">1</span><b>A conta:</b> vogais de {pv.primeiro} → {M.conta.passos.join(' → ')}</p>
              <p><span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ameixa text-[10px] font-bold text-ouro-claro">2</span><b>A interpretação:</b> o {M.numero} na Motivação fala de {num(M.numero).porDentro}.</p>
              <p><span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ameixa text-[10px] font-bold text-ouro-claro">3</span><b>O exercício:</b> {num(M.numero).perguntaVogais}</p>
            </div>
          </div>
        </div>
      </Revela>

      {/* Prova social */}
      <Revela className="mt-12 text-center">
        <p className="rotulo">O que as pessoas fazem com o mapa</p>
        {depoimentos.length ? (
          <div className="mt-5 space-y-4 text-left">
            {depoimentos.map((d) => (
              <div key={d.nome} className="vidro px-5 py-5">
                {d.trecho && <p className="font-serif text-[17px] italic text-ouro-claro">“{d.trecho}”</p>}
                <p className="texto mt-2 text-[15px]">{d.texto}</p>
                <p className="mt-3 text-[13px] text-marfim/55">
                  {d.nome}
                  {d.cidade ? ` · ${d.cidade}` : ''}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="texto mx-auto mt-3 max-w-[360px] text-[15px]">Uma página real do mapa, do capítulo de leitura integrada, para você ver como a conta vira interpretação e pergunta.</p>
            <Amostra />
          </>
        )}
      </Revela>

      {/* Bônus */}
      <Divisor />
      <Revela className="text-center">
        <p className="rotulo">Incluídos no seu mapa</p>
        <h2 className="titulo mt-3 text-[27px]">3 bônus para colocar a leitura em prática</h2>
      </Revela>
      <div className="mt-7 space-y-4">
        <Revela>
          <div className="vidro px-5 py-5">
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">Bônus 1</p>
            <p className="font-serif text-[21px] text-marfim">Ritual das 7 Chaves do Meu Mapa</p>
            <p className="mt-1 text-[14px] leading-snug text-marfim/65">Sete práticas de cerca de cinco minutos: uma posição do mapa por dia, o encontro entre dois números e, no sétimo dia, a sua situação.</p>
            <div className="mt-4 flex justify-between">
              {mc.chaves.map((c) => (
                <span key={c.dia} className={`flex h-9 w-9 items-center justify-center rounded-full border font-serif text-[15px] ${c.dia === 1 ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/40 text-ouro-claro'}`}>{c.dia}</span>
              ))}
            </div>
          </div>
        </Revela>
        <Revela>
          <div className="vidro px-5 py-5">
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">Bônus 2</p>
            <p className="font-serif text-[21px] text-marfim">Bússola do Ano Pessoal</p>
            <p className="mt-1 text-[14px] leading-snug text-marfim/65">O cálculo do seu ano de referência, o tema, três perguntas para os próximos 30 dias e espaço para definir uma prioridade.</p>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/[.04] px-4 py-3">
              <span className="relative flex h-14 w-14 items-center justify-center">
                <svg viewBox="0 0 56 56" className="absolute inset-0 animate-giraLento">
                  <circle cx="28" cy="28" r="26" fill="none" stroke="#D9B678" strokeOpacity=".5" strokeDasharray="2 4" />
                  <path d="M28 4 L31 28 L28 52 L25 28Z" fill="#D9B678" fillOpacity=".5" />
                </svg>
                <Lock size={16} className="relative text-malva" />
              </span>
              <p className="text-left text-[13px] leading-snug text-marfim/70">Seu Ano Pessoal de {mc.anoRef} já está calculado. Ele abre junto com o mapa.</p>
            </div>
          </div>
        </Revela>
        <Revela>
          <div className="vidro px-5 pb-6 pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-ouro">Bônus 3</p>
            <p className="font-serif text-[21px] text-marfim">Carta do Meu Nome</p>
            <p className="mt-1 text-[14px] leading-snug text-marfim/65">Um cartão para salvar no celular, com o seu nome, número, posição, potencial e uma pergunta pessoal. A sua já está pronta:</p>
            <div className="mt-5">
              <Carta {...mc.carta} />
            </div>
          </div>
        </Revela>
      </div>

      {/* Preço */}
      <Divisor />
      <div ref={precoRef} id="preco" className="scroll-mt-6">
        <Revela>
          <div className="moldura relative overflow-hidden rounded-[30px] border border-ouro/60 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite px-5 pb-7 pt-8 text-center shadow-brilho">
            <Mandala className="absolute -right-16 -top-16 h-56 w-56 opacity-25" />
            <p className="rotulo">Meu mapa completo + 3 bônus</p>
            <p className="mt-2 font-serif text-[22px] leading-tight text-marfim">{marca.produto}</p>
            <p className="mt-1 font-serif text-[15px] italic text-ouro-claro">de {mc.nome}</p>
            <ul className="mx-auto mt-5 max-w-[320px] space-y-2 text-left text-[14.5px] text-marfim/85">
              {['Os cinco números com as contas do seu nome e da sua data', 'Triângulo do nome completo', `Leitura integrada com aplicação em ${AREAS[r.area].titulo.toLowerCase()}`, 'Ritual das 7 Chaves do Meu Mapa', `Bússola do Ano Pessoal ${mc.anoRef}`, 'Carta do Meu Nome', 'Leitura no celular + PDF para guardar'].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-ouro" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-marfim/50 line-through">de {brl(preco.de)}</p>
            <p className="numero-grande text-[56px] text-ouro-claro">{brl(preco.principal)}</p>
            <p className="text-[13px] text-marfim/60">pagamento único · acesso imediato</p>
            <Cta className="mt-6 w-full" />
            <div className="mt-5 flex items-center justify-center gap-5 text-[12px] text-marfim/55">
              <span className="flex items-center gap-1.5"><Smartphone size={14} /> Ler no celular</span>
              <span className="flex items-center gap-1.5"><Download size={14} /> PDF</span>
              <span className="flex items-center gap-1.5"><BookOpen size={14} /> 7 chaves</span>
            </div>
          </div>
        </Revela>
        <Revela className="mt-5">
          <div className="flex items-center gap-4 rounded-[22px] border border-ouro/25 bg-white/[.03] px-5 py-4">
            <ShieldCheck size={38} className="shrink-0 text-ouro" />
            <p className="text-left text-[14px] leading-snug text-marfim/75">
              <b className="text-marfim">Garantia de 7 dias.</b> Se a leitura não fizer sentido para você, peça o reembolso dentro de 7 dias e receba o valor de volta.
            </p>
          </div>
        </Revela>
      </div>

      {/* FAQ */}
      <Revela className="mt-12">
        <p className="rotulo text-center">Perguntas frequentes</p>
        <div className="mt-4">
          {FAQ.map(([q, a]) => (
            <Pergunta key={q} q={q} a={a} />
          ))}
        </div>
      </Revela>

      <Revela className="mt-12 text-center">
        <Selo className="mx-auto h-16 w-16" animado />
        <p className="mt-4 font-serif text-[22px] leading-snug text-marfim">
          {pv.primeiro}, o seu mapa já está calculado.<br />
          <span className="ouro-texto">Falta abrir.</span>
        </p>
        <Cta className="mt-6 w-full" />
        <p className="mx-auto mt-8 max-w-[340px] text-[11.5px] leading-relaxed text-marfim/35">
          A numerologia é apresentada aqui como ferramenta simbólica de autoconhecimento. Ela não substitui orientação profissional financeira, médica ou psicológica.
        </p>
      </Revela>

      {/* CTA fixo */}
      <div className={`fixed inset-x-0 bottom-0 z-40 transition duration-500 ${sticky ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}>
        <div className="mx-auto max-w-[480px] px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          <div className="flex items-center gap-3 rounded-[22px] border border-ouro/40 bg-ameixa-noite/90 p-2 pl-4 shadow-cartao backdrop-blur-lg">
            <div className="text-left">
              <p className="text-[11px] leading-none text-marfim/50 line-through">{brl(preco.de)}</p>
              <p className="font-serif text-[20px] leading-tight text-ouro-claro">{brl(preco.principal)}</p>
            </div>
            <a href={href} onClick={comprar} className="btn-ouro flex-1 !py-3 !text-[15px]">
              Abrir meu mapa
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
