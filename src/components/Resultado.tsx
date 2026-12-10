'use client';

import Image from 'next/image';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Check, ChevronDown, Download, KeyRound, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { mapaCompleto } from '@/lib/leitura';
import { codificar, gen, AREAS, type Respostas } from '@/lib/quiz';
import { brl, marca, preco } from '@/config/oferta';
import { diagnosticar } from '@/lib/diagnostico';
import { comLeitura, destinoCheckout, track } from '@/lib/tracking';
import type { Conta } from '@/lib/numerologia';
import { Estrela, Faiscas, Mandala, Selo } from './Simbolos';
import { CartaoEspecialista } from './Especialista';
import { CarrosselPrints } from './Prints';
import { Diagnostico } from './Diagnostico';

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
  ['O que são esses bloqueios?', 'São pontos do seu mapa que a numerologia associa a padrões repetidos: números que faltam no nome, sequências no triângulo e conflitos entre posições. O mapa explica cada um e traz uma prática para trabalhar.'],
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
  const d = useMemo(() => diagnosticar(r), [r]);
  const mc = useMemo(() => mapaCompleto(r), [r]);
  const [sticky, setSticky] = useState(false);
  const ofertaRef = useRef<HTMLDivElement>(null);
  const precoRef = useRef<HTMLDivElement>(null);
  const base = process.env.NEXT_PUBLIC_CHECKOUT || '';
  const g = r.genero;

  useEffect(() => {
    track('ViewContent', { content_name: marca.produto, value: preco.principal, currency: 'BRL' });
    const onScroll = () => {
      const o = ofertaRef.current?.getBoundingClientRect();
      const pz = precoRef.current?.getBoundingClientRect();
      const passou = !!o && o.top < window.innerHeight * 0.6;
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

  const Cta = ({ texto = 'Quero destravar o meu mapa', className = '' }: { texto?: string; className?: string }) => (
    <a href={href} onClick={comprar} className={`btn-ouro ${className}`}>
      <KeyRound size={18} /> {texto}
    </a>
  );

  const destravar = d.bloqueios.map((b) => ({ marca: b.marca, t: b.titulo, sub: b.tipo === 'ausente' ? `A lição do ${b.n} e como trabalhar a falta dele` : b.tipo === 'sequencia' ? `O que a sequência ${b.marca} pede de você` : b.tipo === 'caminho' ? `Como o Caminho ${b.n} vira força, não peso` : b.tipo === 'tensao' ? 'Como alinhar o que você sente com o que mostra' : 'Como equilibrar o excesso' }));

  const conteudo = [
    ['Os 5 números do seu mapa', 'Caminho, Expressão, Motivação, Personalidade e Ano Pessoal, com as contas.'],
    ['Seus bloqueios, um por um', 'Números ausentes, sequências do triângulo e conflitos, com a explicação de cada.'],
    ['Triângulo do nome completo', 'O desenho inteiro do seu nome, linha por linha.'],
    [`Plano para ${AREAS[r.area].titulo.toLowerCase()}`, 'A leitura aplicada à área que você escolheu, com práticas para começar.'],
  ];

  return (
    <div className="pb-28">
      <Diagnostico r={r} />

      <div ref={ofertaRef} className="mt-8 scroll-mt-6">
        <Revela className="flex justify-center">
          <Cta texto="Ver como destravar" className="w-full" />
        </Revela>
      </div>

      <Divisor />

      {/* Produto */}
      <section className="text-center">
        <Revela>
          <p className="rotulo">{marca.produto}</p>
          <h2 className="titulo mt-4 text-[28px]">
            {d.primeiro}, o seu mapa completo mostra <span className="ouro-texto">como destravar cada bloqueio.</span>
          </h2>
        </Revela>
        <Revela className="relative mt-9">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ouro/20 blur-3xl" />
          <Livro nome={mc.nome} numero={d.mapa.caminho.numero} className="w-[200px]" />
          <p className="mt-4 text-[12.5px] text-marfim/50">Feito com o seu nome e a sua data · celular + PDF</p>
        </Revela>
      </section>

      {/* O que você vai destravar */}
      <Revela className="mt-10">
        <div className="vidro px-5 py-6">
          <p className="rotulo">O que você vai destravar</p>
          <ul className="mt-4 space-y-3">
            {destravar.map((x) => (
              <li key={x.t} className="flex items-center gap-3.5">
                <span className="flex h-11 min-w-[44px] items-center justify-center rounded-xl border border-alerta/50 bg-alerta-escuro/40 px-1.5 font-serif text-[16px] text-white">{x.marca}</span>
                <div className="text-left">
                  <p className="font-serif text-[17px] leading-tight text-marfim">{x.t}</p>
                  <p className="text-[13px] leading-snug text-marfim/60">{x.sub}</p>
                </div>
                <span className="ml-auto text-ouro">
                  <KeyRound size={17} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Revela>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {conteudo.map(([t, x], i) => (
          <Revela key={t} atraso={i * 70}>
            <div className="h-full rounded-[20px] border border-ouro/20 bg-white/[.03] px-3.5 py-4 text-left">
              <Check size={16} className="text-ouro" />
              <p className="mt-2 font-serif text-[15.5px] leading-tight text-marfim">{t}</p>
              <p className="mt-1 text-[12px] leading-snug text-marfim/55">{x}</p>
            </div>
          </Revela>
        ))}
      </div>

      {/* Especialista */}
      <Revela className="mt-12">
        <p className="rotulo mb-4 text-center">Quem preparou o método</p>
        <CartaoEspecialista />
      </Revela>

      {/* Prints */}
      <Revela className="mt-12 text-center">
        <p className="rotulo">Quem já recebeu o mapa</p>
        <h2 className="titulo mt-3 text-[26px]">O que chega no WhatsApp da Casa</h2>
        <div className="mt-6">
          <CarrosselPrints />
        </div>
      </Revela>

      {/* Bônus */}
      <Divisor />
      <Revela className="text-center">
        <p className="rotulo">Incluídos hoje</p>
        <h2 className="titulo mt-3 text-[26px]">+ 3 bônus para colocar em prática</h2>
      </Revela>
      <div className="mt-6 space-y-3">
        <Revela>
          <div className="vidro flex items-center gap-4 px-4 py-4 text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ouro/50 text-ouro"><KeyRound size={20} /></span>
            <div>
              <p className="font-serif text-[18px] text-marfim">Ritual das 7 Chaves</p>
              <p className="text-[13px] leading-snug text-marfim/60">7 práticas de 5 minutos, uma por dia, para trabalhar o seu mapa.</p>
            </div>
          </div>
        </Revela>
        <Revela>
          <div className="vidro flex items-center gap-4 px-4 py-4 text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ouro/50 font-serif text-[20px] text-ouro-claro">{d.ano.n}</span>
            <div>
              <p className="font-serif text-[18px] text-marfim">Bússola do Ano Pessoal {mc.anoRef}</p>
              <p className="text-[13px] leading-snug text-marfim/60">O tema do seu ciclo e o que priorizar nos próximos 30 dias.</p>
            </div>
          </div>
        </Revela>
        <Revela>
          <div className="vidro px-4 pb-5 pt-4 text-left">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ouro/50 text-ouro"><Sparkles size={20} /></span>
              <div>
                <p className="font-serif text-[18px] text-marfim">Carta do Meu Nome</p>
                <p className="text-[13px] leading-snug text-marfim/60">Um cartão para salvar no celular. O seu já está pronto:</p>
              </div>
            </div>
            <div className="mt-4">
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
            <p className="rotulo">Mapa completo + 3 bônus</p>
            <p className="mt-2 font-serif text-[22px] leading-tight text-marfim">{marca.produto}</p>
            <p className="mt-1 font-serif text-[15px] italic text-ouro-claro">de {mc.nome}</p>
            <ul className="mx-auto mt-5 max-w-[320px] space-y-2 text-left text-[14.5px] text-marfim/85">
              {[`Os seus ${d.bloqueios.length} bloqueios e a chave de cada um`, 'Os 5 números com as contas', 'Triângulo do nome completo', `Plano para ${AREAS[r.area].titulo.toLowerCase()}`, 'Ritual das 7 Chaves', `Bússola do Ano Pessoal ${mc.anoRef}`, 'Carta do Meu Nome'].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-ouro" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-marfim/50 line-through">de {brl(preco.de)}</p>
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
          {d.primeiro}, os seus {d.bloqueios.length} bloqueios já foram encontrados.<br />
          <span className="ouro-texto">{gen('Agora falta destravar.', g)}</span>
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
              Destravar meu mapa
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
