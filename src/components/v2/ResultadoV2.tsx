'use client';

import Image from 'next/image';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, Compass, Download, Gift, KeyRound, Lock, PenLine, Search, ShieldCheck, Smartphone, Sparkles, X } from 'lucide-react';
import { mapaCompleto, nomeIdeal } from '@/lib/leitura';
import { codificar, gen, AREAS, type Respostas } from '@/lib/quiz';
import { brl, marca, preco } from '@/config/oferta';
import { diagnosticar } from '@/lib/diagnostico';
import { comLeitura, destinoCheckout, track } from '@/lib/tracking';
import { etapa as etapaFunil } from '@/lib/funil';
import type { Conta } from '@/lib/numerologia';
import { Estrela, Faiscas, Mandala, Selo } from '../Simbolos';
import { CartaoEspecialista } from '../Especialista';
import { CarrosselPrints } from '../Prints';
import { Avaliacao, Contador, mmss, useReserva } from '../Prova';
import { DiagnosticoV2 as Diagnostico } from './DiagnosticoV2';
import { BIO_V2, PRODUTO_V2, SOBRE, SUBTITULO_V2, TRAVA_OBJ, urgencia } from '@/lib/v2';
import { COMO_RESOLVE, PROBLEMA } from '@/lib/v2conteudo';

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
          <p className="mt-auto font-serif text-[15px] leading-tight text-marfim">Meu Mapa Numerológico<br /><span className="ouro-texto">Completo</span></p>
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
  ['O mapa é igual para todo mundo?', 'Não. Cada número é calculado com o seu nome completo e a sua data de nascimento. E a leitura muda conforme o lugar em que cada número aparece e como eles se combinam.'],
  ['É assinatura?', 'Não. É um pagamento único de R$ 19,90. Os extras que aparecem na hora do pagamento são opcionais.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia. Se não fizer sentido para você, pede o reembolso e recebe o valor de volta.'],
  ['O que são esses bloqueios?', 'São pontos do seu mapa ligados a problemas que se repetem: números que faltam no nome, números repetidos no triângulo e números que puxam você para lados diferentes. O mapa explica cada um e traz uma prática para destravar.'],
  ['A numerologia prevê o futuro?', 'Não. O mapa é uma ferramenta de autoconhecimento: ajuda você a enxergar os seus talentos, os seus pontos fracos e as suas escolhas de um jeito novo.'],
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

/* ----------------------------- pop-up de saída ----------------------------- */

let saidaArmada = false;

/** Mostra a oferta de novo quando a pessoa tenta sair: mouse para fora (computador), botão voltar ou volta de outro app (celular). Uma vez por sessão. */
function PopupSaida({ r, nBloqueios, href, onComprar }: { r: Respostas; nBloqueios: number; href: string; onComprar: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const [aberto, setAberto] = useState(false);
  const primeiro = (r.nome.trim().split(/\s+/)[0] || '').replace(/^./, (c) => c.toUpperCase());
  useEffect(() => {
    let pronto = false;
    let saiuEm = 0;
    const jaMostrou = () => {
      try {
        return sessionStorage.getItem('cdn_saida') === '1';
      } catch {
        return false;
      }
    };
    const abrir = () => {
      if (!pronto || jaMostrou()) return false;
      try {
        sessionStorage.setItem('cdn_saida', '1');
      } catch {
        /* modo privado */
      }
      setAberto(true);
      track('PopupSaida', {});
      return true;
    };
    const t = setTimeout(() => {
      pronto = true;
      if (!saidaArmada && !jaMostrou()) {
        saidaArmada = true;
        history.pushState({ cdnSaida: 1 }, '');
      }
    }, 6000);
    // toques/cliques dentro da página nunca contam como saída
    let ultimoToque = 0;
    const toque = () => {
      ultimoToque = Date.now();
    };
    const recente = () => Date.now() - ultimoToque < 2500;
    const mouseFino = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const mouse = (e: MouseEvent) => {
      if (mouseFino && e.clientY <= 0 && !e.relatedTarget && !recente()) abrir();
    };
    const vis = () => {
      if (document.hidden) saiuEm = recente() ? 0 : Date.now();
      else if (saiuEm && Date.now() - saiuEm > 1500) abrir();
    };
    const pop = () => {
      // pular para uma âncora (#preco) também dispara popstate: só vale o "voltar" de verdade
      if (location.hash || recente()) return;
      if (abrir()) history.pushState({ cdnSaida: 2 }, '');
    };
    document.addEventListener('pointerdown', toque, true);
    document.addEventListener('mouseout', mouse);
    document.addEventListener('visibilitychange', vis);
    window.addEventListener('popstate', pop);
    return () => {
      clearTimeout(t);
      document.removeEventListener('pointerdown', toque, true);
      document.removeEventListener('mouseout', mouse);
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('popstate', pop);
    };
  }, []);
  if (!aberto) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm tela-entra" role="dialog" aria-modal="true" onClick={() => setAberto(false)}>
      <div className="moldura relative w-full max-w-[400px] overflow-hidden rounded-[28px] border border-ouro/60 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite px-6 pb-6 pt-8 text-center shadow-brilho" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Fechar" onClick={() => setAberto(false)} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-marfim/50 hover:bg-white/5">
          <X size={18} />
        </button>
        <Mandala className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 opacity-20" />
        <Selo className="mx-auto h-16 w-16" animado />
        <p className="mt-4 font-serif text-[26px] leading-tight text-marfim">Espera{primeiro ? `, ${primeiro}` : ''}!</p>
        <p className="mt-2 text-[15px] leading-snug text-marfim/80">
          Os seus <b className="text-alerta">{nBloqueios} bloqueios</b> já foram encontrados. Fechar esta página não desfaz nenhum deles: só deixa você sem as chaves para destravar cada um.
        </p>
        <div className="mt-5 rounded-2xl bg-white/[.05] px-4 py-3">
          <p className="text-[12px] text-marfim/50 line-through">de {brl(preco.de)}</p>
          <p className="font-serif text-[36px] leading-none text-ouro-claro">{brl(preco.principal)}</p>
          <p className="mt-1 text-[12px] text-marfim/55">mapa completo + 3 bônus · pagamento único</p>
        </div>
        <a
          href={href}
          onClick={(e) => {
            setAberto(false);
            onComprar(e);
          }}
          className="btn-ouro mt-5 w-full"
        >
          <KeyRound size={18} /> Destravar o meu mapa
        </a>
        <button type="button" onClick={() => setAberto(false)} className="mt-4 text-[13px] text-ouro/80 underline-offset-4 hover:underline">
          Continuar vendo o meu diagnóstico
        </button>
      </div>
    </div>,
    document.body,
  );
}

/* ----------------------------- principal ----------------------------- */

function Etapas({ etapa, onIr, onVoltar }: { etapa: 1 | 2; onIr: (e: 1 | 2) => void; onVoltar?: () => void }) {
  const itens = [
    { n: 1 as const, t: 'Diagnóstico', c: 'Diagnóstico' },
    { n: 2 as const, t: 'Como destravar', c: 'Destravar' },
  ];
  return (
    <div className="mx-auto mb-7 flex w-full max-w-[420px] items-center gap-2">
      <button
        type="button"
        aria-label="Voltar"
        onClick={() => (etapa === 2 ? onIr(1) : onVoltar?.())}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[.04] text-ouro/90 transition hover:bg-white/10"
      >
        <ChevronLeft size={20} />
      </button>
      <div className="relative grid min-w-0 flex-1 grid-cols-2 rounded-full border border-white/10 bg-white/[.04] p-1">
        <span
          aria-hidden
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ouro shadow-brilho transition-transform duration-500 ease-out ${etapa === 2 ? 'translate-x-full' : ''}`}
        />
        {itens.map(({ n, t, c }) => {
          const on = etapa === n;
          const feito = etapa > n;
          return (
            <button
              key={n}
              type="button"
              aria-current={on ? 'step' : undefined}
              onClick={() => onIr(n)}
              className={`relative z-10 flex h-8 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 text-[12.5px] font-semibold transition-colors ${on ? 'text-ameixa' : feito ? 'text-ouro' : 'text-marfim/55'}`}
            >
              <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10.5px] font-bold ${on ? 'bg-ameixa/15' : feito ? 'border border-ouro/60' : 'border border-white/25'}`}>{feito ? '✓' : n}</span>
              <span className="truncate min-[370px]:hidden">{c}</span>
              <span className="hidden truncate min-[370px]:inline">{t}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Resultado({ r, onVoltar }: { r: Respostas; onVoltar?: () => void }) {
  const d = useMemo(() => diagnosticar(r), [r]);
  const mc = useMemo(() => mapaCompleto(r), [r]);
  const ni = useMemo(() => nomeIdeal(r), [r]);
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [sticky, setSticky] = useState(false);
  const precoRef = useRef<HTMLDivElement>(null);
  const base = process.env.NEXT_PUBLIC_CHECKOUT_V2 || process.env.NEXT_PUBLIC_CHECKOUT || '';
  const g = r.genero;
  const u = urgencia(mc.anoRef);
  const prob = PROBLEMA[r.area][r.cena] ?? PROBLEMA[r.area][0];
  const resta = useReserva(etapa === 2);

  useEffect(() => {
    if (etapa !== 2) {
      setSticky(false);
      return;
    }
    track('ViewContent', { content_name: PRODUTO_V2, value: preco.principal, currency: 'BRL' });
    const onScroll = () => {
      const pz = precoRef.current?.getBoundingClientRect();
      const vendoPreco = !!pz && pz.top < window.innerHeight && pz.bottom > 0;
      if (vendoPreco) etapaFunil('preco');
      setSticky(window.scrollY > 500 && !vendoPreco);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [etapa]);

  const [rolarPreco, setRolarPreco] = useState(false);
  const ir = (e: 1 | 2) => {
    setEtapa(e);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (e === 2) {
      track('ViewSolucao', {});
      etapaFunil('solucao');
    }
  };
  /** Cadeado: leva direto ao preço (abre a etapa 2 se preciso). */
  const irParaPreco = () => {
    if (etapa === 1) {
      ir(2);
      setRolarPreco(true);
    } else precoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  useEffect(() => {
    if (!rolarPreco || etapa !== 2) return;
    const t = setTimeout(() => {
      precoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setRolarPreco(false);
    }, 120);
    return () => clearTimeout(t);
  }, [rolarPreco, etapa]);

  const comprar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!base) {
      irParaPreco();
      return;
    }
    track('InitiateCheckout', { content_name: PRODUTO_V2, value: preco.principal, currency: 'BRL' });
    etapaFunil('checkout');
    try {
      localStorage.setItem('cdn:v2', String(Date.now()));
    } catch {
      /* ignore */
    }
    window.location.href = comLeitura(destinoCheckout(base, e.currentTarget.href), codificar(r));
  };
  const href = base ? comLeitura(base, codificar(r)) : '#preco';

  const Cta = ({ texto = 'Quero o meu mapa completo', className = '' }: { texto?: string; className?: string }) => (
    <a href={href} onClick={comprar} className={`btn-ouro ${className}`}>
      <KeyRound size={18} /> {texto}
    </a>
  );

  if (etapa === 1)
    return (
      <div className="pb-16">
        <Etapas etapa={1} onIr={ir} onVoltar={onVoltar} />
        <Diagnostico r={r} onSeguir={() => ir(2)} onDestravar={() => ir(2)} />
        <PopupSaida r={r} nBloqueios={d.bloqueios.length} href={href} onComprar={comprar} />
      </div>
    );

  const b1 = d.bloqueios[0];
  const viradas = mc.bussola.viradas;
  const recebe: { titulo: string; tag?: string; itens: string[] }[] = [
    {
      titulo: 'O seu mapa completo',
      itens: [
        `**Os seus ${d.bloqueios.length} bloqueios explicados:** de onde vem cada um e a chave para destravar`,
        '**Os 5 números do seu mapa e o triângulo do seu nome**, com a conta de cada um',
        `**O seu Nome Ideal:** a forma do seu próprio nome que vibra no ${ni.alvo} e onde usar`,
        `**Um capítulo inteiro sobre ${SOBRE[r.area]}**, a área que você escolheu, com o primeiro passo para destravar`,
      ],
    },
    {
      titulo: 'Ritual das 7 Chaves',
      tag: 'Bônus 1',
      itens: ['**7 práticas de 5 minutos**, uma por dia, cada uma ligada a um número do seu mapa', '**No 7º dia**, você volta à situação que marcou no quiz e registra o que mudou'],
    },
    {
      titulo: `Bússola ${mc.anoRef}`,
      tag: 'Bônus 2',
      itens: [
        `**O seu Ano Pessoal ${mc.anoRef}** (${d.ano.n} · ${d.ano.tema}) e o que ele pede de você`,
        ...(viradas.length ? [`**Os seus 3 meses de virada:** ${viradas.map((v) => `${v.mes} (${v.titulo.replace('Mês de ', '')})`).join(', ')}`] : []),
        `**O que pode travar o seu ${mc.anoRef}** e por qual bloqueio começar`,
      ],
    },
    {
      titulo: 'Carta do Meu Nome',
      tag: 'Bônus 3',
      itens: ['**O seu número, o seu potencial e a sua pergunta pessoal** num cartão para salvar no celular'],
    },
  ];

  return (
    <div className="pb-28">
      <Etapas etapa={2} onIr={ir} onVoltar={onVoltar} />
      <Contador resta={resta} className="mb-6" />

      <section className="cascata text-center">
        <p className="rotulo">Etapa 2 · Como destravar</p>
        <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full border border-ouro/40 bg-ouro/10 px-3 py-1 text-[12px] font-semibold text-ouro-claro">
          <Sparkles size={13} /> Edição {mc.anoRef} · {u.curto}
        </p>
        <h1 className="titulo mt-4 text-[28px]">
          {d.primeiro}, o seu nome tem {d.bloqueios.length} {d.bloqueios.length === 1 ? 'bloqueio' : 'bloqueios'}. <span className="ouro-texto">Cada um tem uma chave.</span>
        </h1>
        <p className="texto mt-3">São eles que {gen(prob.faz, g)}. <b className="text-marfim">Não é azar e não é falta de esforço: é um padrão do seu nome.</b> E padrão tem saída.</p>
      </section>
      {/* Problemas → chaves, logo no topo */}
      <Revela className="mt-6">
        <div className="vidro space-y-2.5 px-4 py-5">
          <p className="mb-1 flex items-center justify-between text-[13px] font-bold"><span className="text-alerta">O que te trava</span><span className="text-ouro">A chave no seu mapa</span></p>
          {d.bloqueios.map((b) => (
            <div key={b.titulo} className="flex items-center gap-2.5">
              <span className="flex h-11 min-w-[44px] items-center justify-center rounded-xl border border-alerta-vivo/60 bg-alerta-escuro px-1.5 font-serif text-[15px] text-white">{b.marca}</span>
              <p className="min-w-0 flex-1 break-words text-[13.5px] leading-tight text-marfim/80 [hyphens:auto]" lang="pt-BR">{b.titulo}</p>
              <ArrowRight size={16} className="hidden shrink-0 text-ouro/70 min-[370px]:block" />
              <span className="flex min-w-0 max-w-[50%] shrink-0 items-center gap-1.5 min-[370px]:min-w-[108px] rounded-xl border border-ouro/50 bg-ouro/10 px-2.5 py-2 text-left text-[12.5px] font-bold whitespace-nowrap text-ouro-claro">
                <KeyRound size={13} /> {b.chave.nome}
              </span>
            </div>
          ))}
        </div>
      </Revela>


      {/* Por que nada resolveu: a lógica que leva ao mapa */}
      {b1 && (
        <Revela className="mt-8">
          <div className="vidro px-5 py-6 text-left">
            <h2 className="font-serif text-[25px] leading-tight text-marfim">Por que nada resolveu <span className="text-alerta">até agora?</span></h2>
            <p className="mt-2 text-[16px] leading-snug text-marfim/85">{d.primeiro}, você provavelmente já tentou:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {d.tentativas.map((t) => (
                <span key={t} className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[.04] px-3 py-1.5 text-[13.5px] text-marfim/60 line-through decoration-alerta/70">
                  <X size={13} className="text-alerta" /> {t}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[15px] leading-snug text-marfim/85">E o problema voltou. Essas saídas cuidam do que você sente, mas não do que causa o problema.</p>
            <div className="mt-5">
              {[
                { r: 'O que acontece', t: gen(prob.fato, g), c: 'border-alerta/40 bg-alerta-fundo/70', l: 'text-alerta' },
                { r: 'O que causa', t: b1.titulo, c: 'border-alerta-vivo/60 bg-alerta-fundo', l: 'text-alerta', m: b1.marca },
                { r: 'De onde vem', t: b1.origem, c: 'border-ouro/60 bg-ouro/[.09] shadow-[0_0_30px_-14px_rgba(217,182,120,.9)]', l: 'text-ouro', aqui: true },
              ].map((x, k) => (
                <Fragment key={x.r}>
                  {k > 0 && <ChevronDown size={18} className="mx-auto my-1 text-marfim/35" />}
                  <div className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${x.c}`}>
                    {x.m && <span className="flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-alerta-escuro px-1.5 font-serif text-[16px] text-white">{x.m}</span>}
                    <div className="min-w-0 flex-1">
                      <p className={`text-[12px] font-bold uppercase tracking-[.12em] ${x.l}`}>{x.r}</p>
                      <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-marfim">{x.t}</p>
                    </div>
                    {x.aqui && <span className="shrink-0 rounded-full bg-ouro px-2.5 py-1 text-[11px] font-bold text-ameixa">O mapa age aqui</span>}
                  </div>
                </Fragment>
              ))}
            </div>
            <p className="mt-5 text-[15px] leading-snug text-marfim/75">O que você tentou cuida só do que você sente. O mapa vai direto na origem: <b className="text-marfim">a origem de cada um dos seus {d.bloqueios.length} bloqueios, com a chave de cada um.</b></p>
              <p className="mt-3 text-center font-serif text-[20px] leading-snug text-ouro-claro">Por isso ele resolve onde o resto não resolveu.</p>
          </div>
        </Revela>
      )}

      {/* O mapa como a solução */}
      <Revela className="mt-12">
        <div className="moldura relative overflow-hidden rounded-[30px] border border-ouro/60 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite px-5 pb-7 pt-8 text-center shadow-brilho">
          <Mandala className="absolute -left-20 -top-20 h-60 w-60 opacity-20" />
          <p className="font-serif text-[22px] leading-snug text-marfim">A solução para os seus {d.bloqueios.length} bloqueios se chama:</p>
          <h2 className="mt-2 font-serif text-[32px] leading-[1.1] text-marfim">
            Meu Mapa Numerológico <span className="ouro-texto">Completo</span>
          </h2>
          <p className="mt-1 font-serif text-[16px] italic text-ouro-claro">{SUBTITULO_V2[r.area]} em {mc.anoRef}</p>
          <p className="mx-auto mt-3 max-w-[340px] text-[15.5px] leading-snug text-marfim/80">
            O seu <b className="text-marfim">nome</b> mostra o que trava {TRAVA_OBJ[r.area]}. A sua <b className="text-marfim">data</b> mostra o seu caminho e os meses certos de agir em {mc.anoRef}. O mapa junta os dois e mostra <b className="text-marfim">{d.bloqueios.length === 1 ? 'como destravar o seu bloqueio' : `como destravar cada um dos seus ${d.bloqueios.length} bloqueios`}</b>.
          </p>
          <div className="relative mt-7">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ouro/25 blur-3xl" />
            <Livro nome={mc.nome} numero={d.mapa.caminho.numero} className="w-[170px]" />
          </div>
          <p className="mt-7 font-serif text-[21px] text-marfim">Como ele resolve:</p>
          <ol className="mt-3 space-y-2.5 text-left">
            {[
              { i: Search, t: 'Mostra de onde vem', x: `Os ${d.bloqueios.length} bloqueios do seu nome, explicados em palavras simples, e por que cada um faz isso acontecer com você.` },
              { i: KeyRound, t: 'Entrega a chave de cada um', x: `Uma prática de 5 minutos para cada bloqueio, pensada para ${SOBRE[r.area]}.` },
              { i: Compass, t: 'Mostra o caminho', x: gen(COMO_RESOLVE[r.area], g) },
            ].map(({ i: I, t, x }, k) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl border border-ouro/30 bg-white/[.04] px-4 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ouro text-ameixa font-serif text-[17px]">{k + 1}</span>
                <div>
                  <p className="flex items-center gap-1.5 font-serif text-[17px] leading-tight text-marfim"><I size={15} className="text-ouro" /> {t}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-marfim/75">{x}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 text-left text-[13.5px] leading-snug text-marfim/75">
            <PenLine size={15} className="mt-0.5 shrink-0 text-ouro" /> E ainda: o seu Nome Ideal, a forma do seu nome que vibra no {ni.alvo}, e o que o seu {mc.anoRef} pede de você.
          </p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-ouro-claro">
            <Gift size={15} /> + 3 bônus: Ritual das 7 Chaves, Bússola {mc.anoRef} e Carta do Meu Nome
          </p>
          <Cta className="mt-6 w-full" texto="Quero o meu mapa completo" />
        </div>
      </Revela>

      {/* Sem × com */}
      <Revela className="mt-8">
        <div className="space-y-3 text-left">
          <div className="rounded-[22px] border border-alerta-vivo/50 bg-alerta-fundo px-5 py-4 shadow-[0_0_40px_-20px_rgba(255,77,99,.8)]">
            <p className="font-serif text-[21px] leading-tight text-alerta">Se você fechar esta página:</p>
            <ul className="mt-3 space-y-2.5">
              {[`Os ${d.bloqueios.length} bloqueios continuam ativos`, d.futuro[2] ?? d.futuro[1], u.tipo === 'antes' ? `Você entra em ${mc.anoRef} repetindo o mesmo padrão` : `Você segue o seu ${mc.anoRef} repetindo o mesmo padrão`].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15.5px] leading-snug text-marfim">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-alerta-vivo/25 text-alerta"><X size={13} strokeWidth={3} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-ouro/55 bg-ouro/[.08] px-5 py-4 shadow-[0_0_40px_-22px_rgba(217,182,120,.8)]">
            <p className="font-serif text-[21px] leading-tight text-ouro">Com o seu mapa completo:</p>
            <ul className="mt-3 space-y-2.5">
              {[...d.persona.conquistas, 'Você sabe exatamente o que trava e o que fazer com cada bloqueio'].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15.5px] leading-snug text-marfim">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ouro text-ameixa"><Check size={13} strokeWidth={3} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Revela>

      {/* Página do mapa */}
      {b1 && (
        <Revela className="mt-12">
          <h2 className="titulo text-center text-[26px]">Veja por dentro: <span className="ouro-texto">uma página do seu mapa</span></h2>
          <p className="texto mt-2 text-center">Cada um dos seus {d.bloqueios.length} bloqueios vem explicado assim, com a chave para destravar.</p>
          <div className="relative mx-auto mt-5 max-w-[360px] rotate-[-1deg]">
            <div className="papel overflow-hidden px-5 pb-5 pt-5 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-bold uppercase tracking-[.2em] text-uva">Seus bloqueios · 1 de {d.bloqueios.length}</span>
                <Selo className="h-7 w-7" />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-12 min-w-[48px] items-center justify-center rounded-xl bg-alerta-escuro px-1.5 font-serif text-[22px] text-white">{b1.marca}</span>
                <div>
                  <p className="font-serif text-[21px] leading-tight text-ameixa">{b1.titulo}</p>
                  <p className="text-[11px] text-uva">{b1.origem}</p>
                </div>
              </div>
              <p className="mt-3 text-[13.5px] leading-snug text-ameixa/80">{b1.texto} {b1.sintoma}</p>
              <div className="relative mt-4 overflow-hidden rounded-2xl bg-ameixa px-4 py-4">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-ouro">
                  <KeyRound size={12} /> A chave · {b1.chave.nome}
                </p>
                <p className="mt-2 select-none text-[13px] leading-snug text-marfim/85 blur-[4px]">{b1.chave.pratica}</p>
                <button type="button" onClick={irParaPreco} aria-label="Ver como liberar a chave" className="absolute inset-0 flex items-end justify-center pb-3">
                  <span className="flex items-center gap-1.5 rounded-full bg-ouro px-3 py-1 text-[11px] font-bold text-ameixa shadow-brilho animate-pulsa">
                    <Lock size={12} /> Liberar no mapa completo
                  </span>
                </button>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-[12.5px] text-marfim/50">O mapa completo traz uma página como esta para cada bloqueio.</p>
        </Revela>
      )}

      {/* Nome Ideal (prévia) */}
      <Revela className="mt-12">
        <div className="vidro moldura px-5 py-6 text-center">
          <p className="font-serif text-[19px] text-ouro-claro">E dentro do mapa: o seu Nome Ideal</p>
          <h3 className="mt-3 font-serif text-[24px] leading-tight text-marfim">
            {d.primeiro}, o número ideal para o seu nome é o <span className="ouro-texto">{ni.alvo}</span>.
          </h3>
          <span className="mt-3 inline-block rounded-full border border-ouro/50 bg-ouro/10 px-3 py-1 text-[12px] font-bold uppercase tracking-[.16em] text-ouro-claro">{ni.alvoTema}</span>
          <p className="mt-2 text-[14.5px] leading-snug text-marfim/75">{ni.porque.split('. ')[0]}.</p>
          <div className={`mt-5 flex items-center gap-3 rounded-2xl border px-4 py-3 text-left ${ni.atual.base === ni.alvo ? 'border-ouro/40 bg-ouro/10' : 'border-alerta-vivo/45 bg-alerta-fundo'}`}>
            <div className="min-w-0 flex-1">
              <p className={`text-[12px] font-bold uppercase tracking-[.12em] ${ni.atual.base === ni.alvo ? 'text-ouro' : 'text-alerta-vivo'}`}>Seus dois primeiros nomes</p>
              <p className="mt-0.5 font-serif text-[20px] leading-tight text-marfim">{ni.atual.nome}</p>
            </div>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-[20px] ${ni.atual.base === ni.alvo ? 'bg-ouro text-ameixa' : 'border border-alerta-vivo/60 text-white'}`}>{ni.atual.numero}</span>
          </div>
          {ni.atual.base !== ni.alvo ? (
            <p className="mt-2 text-left text-[13.5px] leading-snug text-marfim/75">
              Se é assim que te chamam ou que você assina, você repete o {ni.atual.numero}, e o {ni.alvo} continua de fora.
            </p>
          ) : (
            <p className="mt-2 text-left text-[13.5px] leading-snug text-marfim/75">
              <b className="text-ouro-claro">Boa notícia:</b> os seus dois primeiros nomes já vibram no {ni.alvo}. Mas quando você assina com o nome completo ou com o sobrenome, essa força se perde.
            </p>
          )}
          <div className="relative mt-4 overflow-hidden rounded-2xl border-2 border-ouro/60 bg-ouro/[.07] px-4 py-5">
            <p className="text-[12px] font-bold uppercase tracking-[.12em] text-ouro">{ni.atual.base === ni.alvo ? 'Onde usar para render mais' : 'O seu Nome Ideal'}</p>
            <p className="mt-2 select-none font-serif text-[26px] text-marfim blur-[7px]" aria-hidden>{(ni.atual.base === ni.alvo ? ni.usos[0] : ni.recomendado.nome).replace(/[^\s.]/g, (c, i: number) => (i === 0 ? c : 'aeinorstlm'[i % 10]))}</p>
            <button type="button" onClick={irParaPreco} aria-label="Ver como liberar o seu Nome Ideal" className="absolute inset-0 flex items-end justify-center pb-3">
              <span className="flex items-center gap-1.5 rounded-full bg-ouro px-3 py-1 text-[11px] font-bold text-ameixa shadow-brilho animate-pulsa">
                <Lock size={12} /> Liberar no mapa completo
              </span>
            </button>
          </div>
          <p className="mt-4 text-[14px] leading-snug text-marfim/75">
            Analisamos {ni.formas.length >= 4 ? `${ni.formas.length} formas do seu nome` : 'as formas do seu nome'}{ni.ajustes.length ? ' e os ajustes na escrita possíveis' : ''}. Você não precisa ir ao cartório: <b className="text-marfim">basta saber qual forma usar.</b>
          </p>
        </div>
      </Revela>

      {/* O que você recebe */}
      <Divisor />
      <section className="text-center">
        <Revela>
          <h2 className="titulo text-[28px]">Tudo o que vem no <span className="ouro-texto">seu mapa</span></h2>
          <p className="mt-2 font-serif text-[19px] text-ouro-claro">{PRODUTO_V2}</p>
          <p className="texto mt-2">Edição {mc.anoRef}. Um mapa pessoal, feito com o seu nome completo e a sua data, para ler no celular e baixar em PDF.</p>
        </Revela>
        <Revela className="mt-8">
          <div className="space-y-3 text-left">
            {recebe.map((g, gi) => (
              <div key={g.titulo} className={`vidro px-5 py-4 ${gi === 0 ? 'border-ouro/40' : ''}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-serif text-[18px] text-marfim">{g.titulo}</p>
                  {g.tag ? <span className="shrink-0 rounded-full bg-ouro/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[.14em] text-ouro-claro">{g.tag}</span> : <span className="shrink-0 rounded-full bg-ouro px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[.14em] text-ameixa-noite">Principal</span>}
                </div>
                <ul className="mt-3 space-y-2 text-[14px] leading-snug text-marfim/85">
                  {g.itens.map((t) => (
                    <li key={t} className="flex gap-2.5 text-marfim/70 [&_b]:font-semibold [&_b]:text-marfim">
                      <Check size={16} className="mt-0.5 shrink-0 text-ouro" />
                      <span><Md t={t} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Revela>
        <Revela className="mt-6">
          <Carta {...mc.carta} />
          <p className="mt-3 text-[12.5px] text-marfim/50">A sua Carta do Meu Nome já está pronta</p>
        </Revela>
        <Revela className="mt-8">
          <Cta className="w-full" />
        </Revela>
      </section>

      {/* Prints */}
      <Revela className="mt-12 text-center">
        <h2 className="titulo text-[26px]">Quem já recebeu o mapa</h2>
        <p className="texto mt-2">Mensagens que chegam todos os dias no WhatsApp da Casa.</p>
        <div className="mt-6">
          <CarrosselPrints />
        </div>
      </Revela>

      {/* Especialista */}
      <Revela className="mt-12">
        <h2 className="titulo mb-5 text-center text-[26px]">Quem está por trás do mapa</h2>
        <CartaoEspecialista bio={BIO_V2} />
      </Revela>

      {/* Preço */}
      <Divisor />
      <div ref={precoRef} id="preco" className="scroll-mt-6">
        <Revela>
          <div className="moldura relative overflow-hidden rounded-[30px] border border-ouro/60 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite px-5 pb-7 pt-8 text-center shadow-brilho">
            <Mandala className="absolute -right-16 -top-16 h-56 w-56 opacity-25" />
            <p className="font-serif text-[19px] text-ouro-claro">Mapa completo + 3 bônus</p>
            <p className="mt-2 font-serif text-[22px] leading-tight text-marfim">{PRODUTO_V2}</p>
            <p className="mt-1 font-serif text-[15px] italic text-ouro-claro">de {mc.nome}</p>
            <div className="mx-auto mt-5 flex max-w-[300px] flex-wrap justify-center gap-1.5">
              {d.bloqueios.map((b) => (
                <span key={b.titulo} className="flex items-center gap-1 rounded-full border border-ouro/40 px-2.5 py-1 text-[11.5px] text-ouro-claro">
                  <KeyRound size={11} /> {b.chave.nome}
                </span>
              ))}
            </div>
            <Avaliacao className="mt-5" />
            <Contador resta={resta} className="mt-4" />
            <p className="mt-5 text-[15px] text-marfim/50 line-through">de {brl(preco.de)}</p>
            <p className="numero-grande text-[56px] text-ouro-claro">{brl(preco.principal)}</p>
            <p className="text-[13px] text-marfim/60">pagamento único · acesso na hora</p>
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
              <b className="text-marfim">Garantia de 7 dias.</b> Se a leitura não fizer sentido para você, peça o reembolso e receba o valor de volta.
            </p>
          </div>
        </Revela>
      </div>

      {/* FAQ */}
      <Revela className="mt-12">
        <h2 className="titulo text-center text-[26px]">Perguntas frequentes</h2>
        <div className="mt-4">
          {FAQ.map(([q, a]) => (
            <Pergunta key={q} q={q} a={a} />
          ))}
        </div>
      </Revela>

      <Revela className="mt-12 text-center">
        <Selo className="mx-auto h-16 w-16" animado />
        <p className="mt-4 font-serif text-[22px] leading-snug text-marfim">
          {d.primeiro}, os seus {d.bloqueios.length} bloqueios já foram encontrados.<br />
          <span className="ouro-texto">{gen('Agora falta destravar.', g)}</span>
        </p>
        <p className="texto mx-auto mt-3 max-w-[340px]">Saber que eles existem e não fazer nada é o caminho mais caro: o padrão continua cobrando, todo mês.</p>
        <Cta className="mt-6 w-full" />
        <button type="button" onClick={() => ir(1)} className="mt-5 text-[13px] text-ouro/80 underline-offset-4 hover:underline">
          Rever o meu diagnóstico
        </button>
        <p className="mx-auto mt-8 max-w-[340px] text-[11.5px] leading-relaxed text-marfim/35">
          A numerologia é apresentada aqui como ferramenta simbólica de autoconhecimento. Ela não substitui orientação profissional financeira, médica ou psicológica.
        </p>
      </Revela>

      <PopupSaida r={r} nBloqueios={d.bloqueios.length} href={href} onComprar={comprar} />

      {/* CTA fixo */}
      <div className={`fixed inset-x-0 bottom-0 z-40 transition duration-500 ${sticky ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}>
        <div className="mx-auto max-w-[480px] px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          <div className="flex items-center gap-3 rounded-[22px] border border-ouro/40 bg-ameixa-noite/90 p-2 pl-4 shadow-cartao backdrop-blur-lg">
            <div className="text-left">
              {resta !== null && resta > 0 ? (
                <p className="font-mono text-[11.5px] leading-none tabular-nums text-alerta-vivo">⏱ {mmss(resta)}</p>
              ) : (
                <p className="text-[11px] leading-none text-marfim/50 line-through">{brl(preco.de)}</p>
              )}
              <p className="font-serif text-[20px] leading-tight text-ouro-claro">{brl(preco.principal)}</p>
            </div>
            <a href={href} onClick={comprar} className="btn-ouro flex-1 !py-3 !text-[15px]">
              Quero o meu mapa
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
