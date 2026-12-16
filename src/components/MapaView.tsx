'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Download, Image as ImageIcon, KeyRound, Smartphone } from 'lucide-react';
import { ajustesPara, mapaCompleto, nomeDeUso, nomeIdeal, primeiroBonito } from '@/lib/leitura';
import { NomeIdealView } from './NomeIdeal';
import { AREAS, AREA_IDS, CENAS, INTENCOES, codificar, type Genero, type Respostas } from '@/lib/quiz';
import { dataValida, sequencias, triangulo } from '@/lib/numerologia';
import { marca, preco } from '@/config/oferta';
import { calendarioDetalhado, DIA_PESSOAL, diasDoAno, resumoDias, type CategoriaDia } from '@/lib/calendario';
import { Triangulo } from './Contas';
import { Carta, ContaLinha, DiagramaMapa, Livro, Md, Revela } from './Resultado';
import { Estrela, Selo } from './Simbolos';

const ler = <T,>(k: string, d: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null') ?? d;
  } catch {
    return d;
  }
};
const gravar = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* sem armazenamento */
  }
};

const COR_DIA: Record<CategoriaDia, string> = {
  ouro: 'bg-ouro text-ameixa',
  inicio: 'bg-[#cbb7e0] text-ameixa',
  base: 'bg-[#e4d6bc] text-ameixa',
  soltar: 'bg-[#f1c9d1] text-[#8E1F35]',
  pausa: 'bg-white/[.12] text-marfim/70',
  mostrar: 'bg-white/[.04] text-marfim/80',
  parceria: 'bg-white/[.04] text-marfim/80',
  movimento: 'bg-white/[.04] text-marfim/80',
  cuidado: 'bg-white/[.04] text-marfim/80',
};

function Titulo({ rotulo, children, id }: { rotulo: string; children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="scroll-mt-6 pt-14 text-center">
      <div className="filete opacity-80">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-ouro/60" />
        <Estrela className="h-3 w-3" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-ouro/60" />
      </div>
      <p className="rotulo mt-4">{rotulo}</p>
      <h2 className="titulo mt-2 text-[27px]">{children}</h2>
    </div>
  );
}

/* ---------- Formulário (quando o pedido chegou sem a leitura) ---------- */

export function FormLeitura({ nomeInicial = '', onPronto }: { nomeInicial?: string; onPronto: (r: Respostas) => void }) {
  const [nome, setNome] = useState(nomeInicial);
  const [data, setData] = useState('');
  const [genero, setGenero] = useState<Genero | ''>('');
  const [area, setArea] = useState<Respostas['area'] | ''>('');
  const [cena, setCena] = useState<number | null>(null);
  const [intencao, setIntencao] = useState<number | null>(null);
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data);
  const d = m ? { dia: +m[1], mes: +m[2], ano: +m[3] } : null;
  const ok = nome.trim().split(/\s+/).length >= 2 && d && dataValida(d) && genero && area && cena !== null && intencao !== null;
  const mascara = (v: string) => {
    const x = v.replace(/\D/g, '').slice(0, 8);
    return [x.slice(0, 2), x.slice(2, 4), x.slice(4)].filter(Boolean).join('/');
  };
  const chip = (on: boolean) => `rounded-2xl border px-3 py-2.5 text-left text-[14px] transition ${on ? 'border-ouro bg-ouro/15 text-marfim' : 'border-white/10 bg-white/[.03] text-marfim/75'}`;
  return (
    <div className="vidro space-y-5 px-5 py-6 text-left">
      <p className="texto text-[15px]">Para calcular o seu mapa, confirme os dados abaixo. Eles ficam só neste aparelho.</p>
      <label className="block">
        <span className="rotulo">Nome completo de nascimento</span>
        <input value={nome} onChange={(e) => setNome(e.target.value)} className="mt-2 w-full rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[17px] text-marfim outline-none focus:border-ouro" placeholder="Ex.: Marina Silva" />
      </label>
      <label className="block">
        <span className="rotulo">Data de nascimento</span>
        <input inputMode="numeric" value={data} onChange={(e) => setData(mascara(e.target.value))} className="mt-2 w-full rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[17px] text-marfim outline-none focus:border-ouro" placeholder="dd/mm/aaaa" />
      </label>
      <div>
        <span className="rotulo">Como prefere ser tratad{genero === 'm' ? 'o' : 'a'}?</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(['f', 'm'] as const).map((g) => (
            <button key={g} type="button" onClick={() => setGenero(g)} className={chip(genero === g)}>
              {g === 'f' ? 'Feminino' : 'Masculino'}
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className="rotulo">Área para aplicar a leitura</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {AREA_IDS.map((a) => (
            <button key={a} type="button" onClick={() => { setArea(a); setCena(null); setIntencao(null); }} className={chip(area === a)}>
              {AREAS[a].titulo}
            </button>
          ))}
        </div>
      </div>
      {area && (
        <>
          <div>
            <span className="rotulo">O que mais parece com o que você vive</span>
            <div className="mt-2 space-y-2">
              {CENAS[area].map((c, i) => (
                <button key={i} type="button" onClick={() => setCena(i)} className={`w-full ${chip(cena === i)}`}>“{c.texto}”</button>
              ))}
            </div>
          </div>
          <div>
            <span className="rotulo">O que você quer começar</span>
            <div className="mt-2 space-y-2">
              {INTENCOES[area].map((c, i) => (
                <button key={i} type="button" onClick={() => setIntencao(i)} className={`w-full ${chip(intencao === i)}`}>{c.texto}</button>
              ))}
            </div>
          </div>
        </>
      )}
      <button
        type="button"
        disabled={!ok}
        onClick={() => ok && d && onPronto({ nome: nome.trim(), ...d, genero: genero as Genero, area: area as Respostas['area'], cena: cena!, intencao: intencao!, consequencia: 0, civil: 1 })}
        className="btn-ouro w-full disabled:opacity-40"
      >
        Calcular meu mapa
      </button>
    </div>
  );
}

/* ---------- Mapa completo ---------- */

export function MapaView({ r, bumps = [], token, avisoBumps = false }: { r: Respostas; bumps?: string[]; token?: string; avisoBumps?: boolean }) {
  const mc = useMemo(() => mapaCompleto(r), [r]);
  const ni = useMemo(() => nomeIdeal(r), [r]);
  const codigo = useMemo(() => codificar(r), [r]);
  const tri = useMemo(() => triangulo(r.nome), [r.nome]);
  const seqs = useMemo(() => sequencias(tri.linhas), [tri]);
  const [feitas, setFeitas] = useState<number[]>([]);
  const [prioridade, setPrioridade] = useState('');
  const [uso, setUso] = useState('');
  const chaveLocal = `cdn:chaves:${codigo}`;
  useEffect(() => {
    setFeitas(ler<number[]>(chaveLocal, []));
    setPrioridade(ler<string>(`cdn:prioridade:${codigo}`, ''));
  }, [chaveLocal, codigo]);
  const marcar = (d: number) => {
    const novo = feitas.includes(d) ? feitas.filter((x) => x !== d) : [...feitas, d];
    setFeitas(novo);
    gravar(chaveLocal, novo);
  };
  const q = token ? `t=${encodeURIComponent(token)}` : `r=${encodeURIComponent(codigo)}`;
  const linhasUso = uso.trim().split(/\s+/).filter(Boolean).length >= 1 ? nomeDeUso(r.nome, uso, r.genero) : null;
  const [C, E, M, P, A] = mc.resumo;
  const temNomeUso = bumps.includes('nome-de-uso');
  const temCalendario = bumps.includes('calendario');
  const temDias = bumps.includes('dias-de-ouro');
  const calDet = useMemo(() => calendarioDetalhado(mc.data, mc.anoRef), [mc]);
  const dias = useMemo(() => (temDias ? diasDoAno(mc.data, mc.anoRef) : []), [mc, temDias]);
  const rd = useMemo(() => (temDias ? resumoDias(dias) : null), [dias, temDias]);
  const [mesDias, setMesDias] = useState(0);

  return (
    <div className="pb-24">
      {/* Topo */}
      <section className="cascata pt-6 text-center">
        <Selo className="mx-auto h-16 w-16" animado />
        <p className="rotulo mt-4">{marca.produto}</p>
        <h1 className="titulo mt-3">
          Seu mapa está pronto, <span className="ouro-texto">{mc.primeiro}</span>
        </h1>
        <p className="texto mt-3 text-[15px]">
          {mc.nome} · {String(mc.data.dia).padStart(2, '0')}/{String(mc.data.mes).padStart(2, '0')}/{mc.data.ano} · {mc.idade} anos
        </p>
        <div className="mt-6 grid gap-2.5">
          <a href="#mapa" className="btn-ouro"><Smartphone size={18} /> Ler no celular</a>
          <a href={`/api/pdf?${q}`} className="btn-vidro"><Download size={18} /> Baixar meu PDF</a>
          <a href="#chaves" className="btn-vidro"><KeyRound size={18} /> Começar minhas 7 chaves</a>
        </div>
      </section>

      <Revela className="mt-10 flex justify-center">
        <Livro nome={mc.nome} numero={C.numero} className="w-[200px]" />
      </Revela>

      {/* Resumo */}
      <div id="mapa" className="scroll-mt-4" />
      <Titulo rotulo="Capítulo 1">Seu mapa em uma página</Titulo>
      <Revela className="mt-6">
        <DiagramaMapa c={C.numero} m={M.numero} p={P.numero} e={E.numero} a={A.numero} liberado />
      </Revela>
      <div className="mt-4 grid grid-cols-5 gap-1.5">
        {mc.resumo.map((x) => (
          <div key={x.rotulo} className="vidro !rounded-2xl px-1 py-3 text-center">
            <p className="numero-grande text-[30px] text-ouro-claro">{x.numero}</p>
            <p className="mt-1 text-[8.5px] font-bold uppercase leading-tight tracking-[.04em] text-ouro">{x.rotulo.replace('Personalidade', 'Persona\u00ADlidade')}</p>
          </div>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
        {[
          { r: 'Maturidade', x: mc.extras.maturidade },
          { r: 'Dia de nascimento', x: mc.extras.dia },
        ].map(({ r: rot, x }) => (
          <div key={rot} className="vidro flex items-center gap-3 !rounded-2xl px-3 py-2.5">
            <span className="numero-grande text-[26px] text-ouro-claro">{x.numero}</span>
            <span className="min-w-0">
              <span className="block text-[9px] font-bold uppercase tracking-[.08em] text-ouro">{rot}</span>
              <span className="block truncate text-[12.5px] text-marfim/70">{x.titulo}</span>
            </span>
          </div>
        ))}
      </div>
      <Revela className="mt-6">
        <div className="vidro space-y-3 px-5 py-6">
          {mc.capitulos[0].paragrafos.map((p, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-[21px] leading-snug text-marfim' : 'texto text-[15.5px]'}>
              <Md t={p} />
            </p>
          ))}
        </div>
      </Revela>

      {/* Bloqueios e chaves */}
      <section>
        <Titulo rotulo="Seus bloqueios" id="bloqueios">
          Os seus {mc.bloqueios.length} bloqueios e as chaves
        </Titulo>
        <div className="space-y-4">
          {mc.bloqueios.map((b, i) => (
            <Revela key={b.titulo}>
              <article className="overflow-hidden rounded-[24px] border border-alerta-vivo/40 bg-gradient-to-b from-alerta-fundo to-ameixa-noite">
                <div className="px-5 pb-4 pt-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 min-w-[56px] items-center justify-center rounded-2xl border border-alerta-vivo/60 bg-alerta-escuro px-2 font-serif text-[24px] text-white">{b.marca}</span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.2em] text-alerta">Bloqueio {i + 1}</p>
                      <h3 className="font-serif text-[21px] leading-tight text-marfim">{b.titulo}</h3>
                      <p className="text-[12px] text-marfim/50">{b.origem}</p>
                    </div>
                  </div>
                  <p className="texto mt-4 text-[15.5px]">{b.texto}</p>
                  <p className="mt-2 text-[15px] font-medium leading-snug text-marfim">{b.sintoma}</p>
                </div>
                <div className="papel !rounded-none px-5 py-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-uva">⚿ A chave · {b.chave.nome}</p>
                  <p className="mt-1.5 text-[15px] leading-snug text-ameixa/85">{b.chave.pratica}</p>
                </div>
              </article>
            </Revela>
          ))}
        </div>
      </section>

      {/* O que falta no nome */}
      <Titulo rotulo="Capítulo 2" id="grade">O que falta no seu nome</Titulo>
      <Revela className="mt-6">
        <div className="vidro px-5 py-6">
          <p className="texto text-[15px]">Cada letra do seu nome vale um número de 1 a 9. O que aparece muito é força natural. O que <b className="text-alerta">não aparece</b> é uma lição: uma energia que não veio pronta.</p>
          <div className="mx-auto mt-5 grid max-w-[280px] grid-cols-3 gap-2">
            {[3, 6, 9, 2, 5, 8, 1, 4, 7].map((n) => {
              const q = mc.grade.contagem[n];
              return (
                <div key={n} className={`flex aspect-square flex-col items-center justify-center rounded-2xl border ${q ? 'border-ouro/40 bg-white/[.04]' : 'border-alerta-vivo/60 bg-alerta-fundo'}`}>
                  <span className={`numero-grande text-[26px] leading-none ${q ? 'text-ouro-claro' : 'text-alerta'}`}>{q ? String(n).repeat(Math.min(q, 4)) : n}</span>
                  <span className={`mt-1 text-[10px] font-bold uppercase tracking-[.1em] ${q ? 'text-marfim/45' : 'text-alerta'}`}>{q ? `${q}×` : 'falta'}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-6 space-y-2.5">
            {mc.grade.planos.map((pl) => {
              const fraco = pl.nome === mc.grade.planoFraco;
              return (
                <div key={pl.nome}>
                  <div className="flex justify-between text-[13px]">
                    <span className="font-semibold text-marfim">{pl.nome}</span>
                    <span className={fraco ? 'font-bold text-alerta' : 'text-marfim/55'}>{pl.pct}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-white/10">
                    <div className={`h-2 rounded-full ${fraco ? 'bg-alerta-vivo' : 'bg-ouro'}`} style={{ width: `${Math.max(3, pl.pct)}%` }} />
                  </div>
                </div>
              );
            })}
            <p className="pt-1 text-[13.5px] leading-snug text-marfim/70">
              Mais forte: <b className="text-ouro-claro">{mc.grade.planoForte}</b>. Mais fraco: <b className="text-alerta">{mc.grade.planoFraco}</b> (dificuldade para {mc.grade.planos.find((x) => x.nome === mc.grade.planoFraco)?.fraco}).
            </p>
          </div>
        </div>
      </Revela>
      <div className="mt-4 space-y-3">
        {mc.grade.licoes.map((l) => (
          <Revela key={l.n}>
            <div className="rounded-[22px] border border-alerta-vivo/40 bg-gradient-to-b from-alerta-fundo to-ameixa-noite px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alerta-escuro font-serif text-[20px] text-white">{l.n}</span>
                <h3 className="font-serif text-[19px] leading-tight text-marfim">Falta o {l.n} · {l.titulo}</h3>
              </div>
              <p className="texto mt-3 text-[15px]">{l.texto} {l.sintoma}</p>
              <p className="mt-2 text-[14px] leading-snug text-ouro-claro/90">
                <b>Para desenvolver ({l.chave.nome}):</b> <span className="text-marfim/75">{l.chave.pratica}</span>
              </p>
            </div>
          </Revela>
        ))}
      </div>

      {/* Capítulos numéricos */}
      {mc.capitulos.slice(1, 6).map((c, i) => (
        <section key={c.id}>
          <Titulo rotulo={`Capítulo ${i + 3}`} id={c.id}>
            {c.titulo}
          </Titulo>
          <Revela className="mt-6">
            <div className="vidro relative overflow-hidden px-5 pb-6 pt-6">
              <div className="flex items-center gap-4">
                <span className="halo flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-ouro/60 bg-ameixa">
                  <span className="numero-grande text-[44px] text-ouro-claro">{c.numero}</span>
                </span>
                <p className="text-[14px] leading-snug text-marfim/70">{c.subtitulo}</p>
              </div>
              {c.conta && (
                <div className="mt-5 rounded-2xl bg-white/[.03] px-3 py-3">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-ouro/80">A conta</p>
                  <ContaLinha conta={c.conta} />
                </div>
              )}
              <div className="mt-5 space-y-3">
                {c.paragrafos.map((p, k) => (
                  <p key={k} className="texto text-[15.5px]">
                    <Md t={p} />
                  </p>
                ))}
              </div>
              {c.lista && (
                <ul className="mt-4 space-y-2">
                  {c.lista.map((p) => (
                    <li key={p} className="rounded-2xl bg-malva/10 px-4 py-3 font-serif text-[15.5px] italic text-malva">{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Revela>
        </section>
      ))}

      {/* Maturidade e dia */}
      <Titulo rotulo="Capítulo 8" id="maturidade">Maturidade e Dia de nascimento</Titulo>
      <div className="mt-6 space-y-3">
        {[
          { r: 'Número de Maturidade', x: mc.extras.maturidade },
          { r: 'Dia de nascimento', x: mc.extras.dia },
        ].map(({ r: rot, x }) => (
          <Revela key={rot}>
            <div className="vidro flex gap-4 px-5 py-5">
              <span className="halo flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ouro/60 bg-ameixa">
                <span className="numero-grande text-[34px] text-ouro-claro">{x.numero}</span>
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-ouro/80">{rot}</p>
                <p className="text-[11.5px] text-marfim/45">{x.conta}</p>
                <h3 className="mt-1 font-serif text-[20px] leading-tight text-marfim">{x.titulo}</h3>
                <p className="texto mt-1.5 text-[15px]">{x.texto}</p>
              </div>
            </div>
          </Revela>
        ))}
      </div>

      {/* Ciclos de vida */}
      <Titulo rotulo="Capítulo 9" id="ciclos">Seus ciclos de vida</Titulo>
      <Revela className="mt-6">
        <div className="vidro px-4 py-6">
          <p className="texto px-1 text-[15px]">A vida tem quatro grandes períodos, calculados pela sua data. Cada um tem um <b className="text-ouro-claro">Pináculo</b> (o que a vida pede) e um <b className="text-ouro-claro">Desafio</b> (o que testa você).</p>
          <div className="mt-5 grid grid-cols-4 gap-1.5">
            {mc.ciclos.periodos.map((p, i) => (
              <div key={i} className={`rounded-2xl border px-1 py-3 text-center ${p.atual ? 'border-ouro bg-ouro/15 shadow-brilho' : p.ausente ? 'border-alerta-vivo/50 bg-alerta-fundo' : 'border-white/10 bg-white/[.03]'}`}>
                <p className={`text-[8.5px] font-bold uppercase tracking-[.06em] ${p.atual ? 'text-ouro' : 'text-marfim/45'}`}>{p.atual ? 'Você aqui' : `${i + 1}º`}</p>
                <p className={`numero-grande mt-1 text-[30px] leading-none ${p.ausente ? 'text-alerta' : 'text-ouro-claro'}`}>{p.n}</p>
                <p className="mt-1.5 text-[10.5px] leading-tight text-marfim/60">{p.ate === null ? `${p.de}+ anos` : `${p.de}–${p.ate} anos`}</p>
                <p className="text-[9.5px] text-marfim/40">{p.anoAte === null ? `desde ${p.anoDe}` : `${p.anoDe}–${String(p.anoAte).slice(2)}`}</p>
                <p className="mt-1 text-[9.5px] text-marfim/55">Desafio {p.desafio.n}</p>
              </div>
            ))}
          </div>
          {(() => {
            const at = mc.ciclos.periodos.find((p) => p.atual)!;
            return (
              <div className="mt-5 space-y-3 px-1">
                <p className="font-serif text-[20px] leading-tight text-marfim">Você está na {mc.ciclos.fase.nome}</p>
                <p className="texto text-[15px]">{mc.ciclos.fase.texto}</p>
                <div className="rounded-2xl bg-white/[.04] px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-ouro/80">O que este período pede · Pináculo {at.n}</p>
                  <p className="mt-1 text-[15px] leading-snug text-marfim/85">{at.pede.replace(/^./, (c) => c.toUpperCase())}.</p>
                </div>
                <div className="rounded-2xl bg-white/[.04] px-4 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-ouro/80">O seu desafio agora · Desafio {at.desafio.n}</p>
                  <p className="mt-1 text-[15px] leading-snug text-marfim/85">{at.desafio.texto.replace(/^./, (c) => c.toUpperCase())}.</p>
                </div>
                {mc.ciclos.liga.texto && (
                  <div className={`rounded-2xl border px-4 py-3 ${mc.ciclos.liga.forte ? 'border-alerta-vivo/60 bg-alerta-fundo' : 'border-white/10 bg-white/[.03]'}`}>
                    <p className={`text-[10px] font-bold uppercase tracking-[.16em] ${mc.ciclos.liga.forte ? 'text-alerta' : 'text-ouro/80'}`}>{mc.ciclos.liga.forte ? 'Atenção' : 'Ligação com o seu bloqueio'}</p>
                    <p className="mt-1 text-[15px] leading-snug text-marfim/85">{mc.ciclos.liga.texto}</p>
                  </div>
                )}
                {mc.ciclos.proximo && <p className="font-serif text-[15.5px] italic text-malva">{mc.ciclos.proximo}</p>}
              </div>
            );
          })()}
        </div>
      </Revela>

      {/* Triângulo */}
      <Titulo rotulo="Capítulo 10" id="triangulo">Triângulo do nome completo</Titulo>
      <Revela className="mt-6">
        <div className="vidro px-3 pb-6 pt-6">
          <p className="texto px-2 text-center text-[14.5px]">
            Cada letra recebe o seu valor na tabela pitagórica. Cada casa da linha de baixo é a soma das duas de cima, reduzida a um algarismo. Toque numa casa para conferir.
          </p>
          <div className="mt-5 overflow-x-auto pb-2">
            <div className="mx-auto w-max px-2">
              <Triangulo letras={tri.letras} linhas={tri.linhas} compacto animar={false} />
            </div>
          </div>
          <p className="mt-4 px-2 text-center text-[14.5px] text-marfim/80">
            A ponta do seu triângulo é o <b className="text-ouro-claro">{tri.linhas.at(-1)?.[0]}</b>, depois de {tri.linhas.length} linhas.
          </p>
          {seqs.length > 0 && (
            <p className="mx-2 mt-3 rounded-2xl bg-malva/10 px-4 py-3 text-[14px] leading-relaxed text-malva">
              No seu triângulo, {seqs.slice(0, 3).map((s) => `o ${s.numero} aparece ${s.tamanho} vezes seguidas (linha ${s.linha + 1})`).join('; ')}. Na tradição do triângulo, repetições seguidas são lidas como um tema que pede atenção: observe se o assunto desse número aparece como excesso ou como bloqueio na sua rotina.
            </p>
          )}
        </div>
      </Revela>

      {/* Leitura integrada */}
      <Titulo rotulo="Capítulo 11" id="integrada">Leitura integrada</Titulo>
      <Revela className="mt-6">
        <div className="vidro space-y-3.5 px-5 py-6">
          {mc.capitulos[6].paragrafos.map((p, k) => (
            <p key={k} className="texto text-[15.5px]">
              <Md t={p} />
            </p>
          ))}
        </div>
      </Revela>

      {/* Nome Ideal */}
      <Titulo rotulo="Capítulo 12" id="nome-ideal">Seu Nome Ideal</Titulo>
      <Revela className="mt-6">
        <NomeIdealView ni={ni} g={r.genero} />
      </Revela>

      {/* 7 chaves */}
      <Titulo rotulo="Bônus 1" id="chaves">Ritual das 7 Chaves</Titulo>
      <p className="texto mt-3 text-center text-[14.5px]">Uma prática de cerca de cinco minutos por dia. Marque cada chave quando fizer.</p>
      <div className="mt-6 space-y-3">
        {mc.chaves.map((c) => {
          const ok = feitas.includes(c.dia);
          return (
            <Revela key={c.dia}>
              <div className={`rounded-[22px] border px-4 py-4 transition ${ok ? 'border-ouro/70 bg-ouro/10' : 'border-white/10 bg-white/[.03]'}`}>
                <div className="flex items-start gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-serif text-[17px] ${ok ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/50 text-ouro-claro'}`}>{ok ? <Check size={18} /> : c.dia}</span>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[.2em] text-ouro/80">Dia {c.dia}</p>
                    <p className="font-serif text-[18px] leading-tight text-marfim">{c.titulo}</p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-marfim/75">{c.texto}</p>
                    <p className="mt-2 font-serif text-[15px] italic text-malva">“{c.pergunta}”</p>
                    <button type="button" onClick={() => marcar(c.dia)} className={`mt-3 rounded-full border px-4 py-1.5 text-[13px] ${ok ? 'border-ouro/60 text-ouro' : 'border-white/20 text-marfim/70'}`}>
                      {ok ? 'Feita ✓' : 'Marcar como feita'}
                    </button>
                  </div>
                </div>
              </div>
            </Revela>
          );
        })}
      </div>

      {/* Bússola */}
      <Titulo rotulo="Bônus 2" id="bussola">Bússola do Ano Pessoal {mc.bussola.ano}</Titulo>
      <Revela className="mt-6">
        <div className="vidro px-5 py-6">
          <div className="flex items-center gap-4">
            <span className="relative flex h-20 w-20 shrink-0 items-center justify-center">
              <svg viewBox="0 0 80 80" className="absolute inset-0 animate-giraLento">
                <circle cx="40" cy="40" r="37" fill="none" stroke="#D9B678" strokeOpacity=".55" strokeDasharray="2 4" />
                <path d="M40 4 L44 40 L40 76 L36 40Z" fill="#D9B678" fillOpacity=".35" />
              </svg>
              <span className="numero-grande relative text-[36px] text-ouro-claro">{A.numero}</span>
            </span>
            <p className="font-serif text-[19px] leading-snug text-marfim">{mc.bussola.tema}</p>
          </div>
          {mc.capitulos[5].conta && (
            <div className="mt-4 rounded-2xl bg-white/[.03] px-3 py-3">
              <ContaLinha conta={mc.capitulos[5].conta} />
            </div>
          )}
          <div className="mt-4 space-y-3">
            {mc.bussola.texto.map((t, i) => (
              <p key={i} className="texto text-[15px]">{t}</p>
            ))}
          </div>
          {mc.bussola.foco && (
            <p className="mt-5 rounded-2xl border border-ouro/25 bg-ouro/[.06] px-4 py-3 text-[15px] leading-relaxed text-marfim/90" dangerouslySetInnerHTML={{ __html: mc.bussola.foco.replace(/\*\*(.+?)\*\*/g, '<strong class="text-ouro-claro">$1</strong>') }} />
          )}
          <p className="rotulo mt-5">Seus 3 meses de virada em {mc.bussola.ano}</p>
          <div className="mt-2 space-y-2">
            {mc.bussola.viradas.map((v) => (
              <div key={v.titulo} className="flex gap-3 rounded-2xl bg-white/[.03] px-3 py-3">
                <span className="w-[86px] shrink-0 font-serif text-[16px] text-ouro-claro">{v.mes}</span>
                <span className="text-[14px] text-marfim/85"><strong className="text-marfim">{v.titulo}.</strong> {v.texto}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-alerta/30 bg-alerta-fundo/60 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-alerta">O que pode travar o seu {mc.bussola.ano}</p>
            <p className="mt-1 text-[15px] text-marfim/90">{mc.bussola.armadilha}</p>
          </div>
          <p className="rotulo mt-5">Três perguntas para os próximos 30 dias</p>
          <ol className="mt-2 space-y-2">
            {mc.bussola.perguntas.map((p, i) => (
              <li key={p} className="flex gap-3 text-[15px] text-marfim/85">
                <span className="font-serif text-ouro">{i + 1}.</span>
                {p}
              </li>
            ))}
          </ol>
          <label className="mt-5 block">
            <span className="rotulo">Minha prioridade</span>
            <textarea
              value={prioridade}
              onChange={(e) => {
                setPrioridade(e.target.value);
                gravar(`cdn:prioridade:${codigo}`, e.target.value);
              }}
              rows={2}
              className="mt-2 w-full rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[15px] text-marfim outline-none focus:border-ouro"
              placeholder="Escreva aqui. Fica guardado neste aparelho."
            />
          </label>
        </div>
      </Revela>

      {/* Carta */}
      <Titulo rotulo="Bônus 3" id="carta">Carta do Meu Nome</Titulo>
      <Revela className="mt-6 text-center">
        <Carta {...mc.carta} />
        <a href={`/api/carta?${q}`} className="btn-vidro mx-auto mt-5 max-w-[300px]">
          <ImageIcon size={18} /> Salvar a carta no celular
        </a>
      </Revela>

      {/* Complementos */}
      {temNomeUso && (
        <>
          <Titulo rotulo="Complemento" id="nome-de-uso">Meu Nome de Uso</Titulo>
          <Revela className="mt-6">
            <div className="vidro px-5 py-6">
              <p className="texto text-[15px]">Teste qualquer nome antes de usar: apelido, nome profissional, nome de casada ou o nome do seu negócio. Você vê os 3 números dele ao lado dos do seu nome de nascimento e, se ele não vibrar no seu {ni.alvo}, o ajuste na escrita que leva até lá.</p>
              <input value={uso} onChange={(e) => setUso(e.target.value)} placeholder="Ex.: Mari Silva Costa" className="mt-4 w-full rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[17px] text-marfim outline-none focus:border-ouro" />
              {linhasUso && (
                <div className="mt-5 space-y-4">
                  {linhasUso.map((l) => (
                    <div key={l.rotulo} className="rounded-2xl bg-white/[.03] px-4 py-4">
                      <p className="rotulo">{l.rotulo}</p>
                      <div className="mt-2 flex items-center justify-around text-center">
                        <div>
                          <p className="numero-grande text-[34px] text-marfim/80">{l.nascimento.numero}</p>
                          <p className="text-[11px] text-marfim/50">nascimento</p>
                        </div>
                        <span className="text-ouro">→</span>
                        <div>
                          <p className="numero-grande text-[34px] text-ouro-claro">{l.uso.numero}</p>
                          <p className="text-[11px] text-marfim/50">nome de uso</p>
                        </div>
                      </div>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-marfim/80">{l.texto}</p>
                    </div>
                  ))}
                </div>
              )}
              {linhasUso && (() => {
                const e = linhasUso[0].uso.numero;
                const base = e > 9 ? ((e - 1) % 9) + 1 : e;
                const aj = base === ni.alvo ? [] : ajustesPara(uso, ni.alvo);
                return (
                  <div className={`mt-4 rounded-2xl border px-4 py-4 ${base === ni.alvo ? 'border-ouro/50 bg-ouro/10' : 'border-alerta-vivo/40 bg-alerta-fundo'}`}>
                    <p className="text-[14.5px] leading-snug text-marfim/90">
                      {base === ni.alvo ? <>Este nome vibra no <b className="text-ouro-claro">{ni.alvo}</b>, o seu número ideal. Pode usar com intenção.</> : <>Este nome vibra no <b>{e}</b>, e não no seu número ideal, o <b className="text-ouro-claro">{ni.alvo}</b>.</>}
                    </p>
                    {aj.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {aj.map((a) => (
                          <li key={a.para} className="flex flex-wrap items-center gap-2 rounded-xl bg-white/[.04] px-3 py-2">
                            <span className="font-serif text-[18px] text-marfim">{a.para}</span>
                            <span className="rounded-full bg-ouro px-2 py-0.5 text-[12px] font-bold text-ameixa">{a.numero}</span>
                            <span className="text-[12.5px] text-marfim/60">{a.como}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {base !== ni.alvo && !aj.length && <p className="mt-2 text-[13px] text-marfim/65">Nenhum ajuste simples de grafia chega ao {ni.alvo}. Teste outra forma ou um nome com {ni.letrasAlvo.join(', ')}.</p>}
                  </div>
                );
              })()}
              {linhasUso && (
                <a href={`/api/pdf?${q}&uso=${encodeURIComponent(uso)}`} className="btn-vidro mt-5">
                  <Download size={18} /> Baixar meu mapa com esta comparação
                </a>
              )}
            </div>
          </Revela>
        </>
      )}
      {temCalendario && (
        <>
          <Titulo rotulo="Complemento" id="calendario">Meu Calendário Numerológico {mc.anoRef}</Titulo>
          <p className="texto mt-3 text-center text-[14.5px]">Mês Pessoal = Ano Pessoal + mês, reduzido a um algarismo.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {mc.calendario.map((m) => (
              <Revela key={`${m.mes}${m.ano}`}>
                <div className="h-full rounded-[22px] border border-ouro/20 bg-white/[.03] px-4 py-4">
                  <div className="flex items-baseline justify-between">
                    <p className="font-serif text-[16px] text-marfim">{m.mes}</p>
                    <p className="text-[11px] text-marfim/45">{m.ano}</p>
                  </div>
                  <p className="numero-grande mt-1 text-[34px] text-ouro-claro">{m.numero}</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[.14em] text-ouro">{calDet.find((c) => c.nome === m.mes)?.tema.nome}</p>
                  <p className="mt-1 text-[13px] leading-snug text-marfim/75">{calDet.find((c) => c.nome === m.mes)?.tema.foco || m.tema}</p>
                  <p className="mt-2 text-[12px] leading-snug text-[#9fd0b4]">Faça: {calDet.find((c) => c.nome === m.mes)?.tema.fazer[0]}</p>
                  <p className="mt-1 text-[12px] leading-snug text-[#f0a9b6]">Evite: {calDet.find((c) => c.nome === m.mes)?.tema.evitar}</p>
                  <p className="mt-2 text-[12.5px] italic leading-snug text-malva">{m.pergunta}</p>
                </div>
              </Revela>
            ))}
          </div>
        </>
      )}
      {temDias && rd && (
        <>
          <Titulo rotulo="Complemento" id="dias-de-ouro">Meus Dias de Ouro {mc.anoRef}</Titulo>
          <p className="texto mt-3 text-center text-[14.5px]">Dia Pessoal = Mês Pessoal + dia, reduzido a um algarismo. Use os dias como bússola.</p>
          <div className="mt-5 grid grid-cols-4 gap-2 text-center">
            {([['Dias de Ouro', rd.ouro], ['começar', rd.inicio], ['organizar', rd.base], ['soltar', rd.soltar]] as [string, number][]).map(([t, n]) => (
              <div key={t} className="rounded-2xl bg-white/[.04] py-3">
                <p className="numero-grande text-[26px] text-ouro-claro">{n}</p>
                <p className="text-[11px] text-marfim/55">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {([8, 1, 4, 9, 7] as const).map((n) => (
              <div key={n} className="flex items-center gap-3 rounded-2xl bg-white/[.03] px-3 py-2.5">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-serif text-[17px] ${COR_DIA[DIA_PESSOAL[n].cat]}`}>{n}</span>
                <p className="text-[13px] leading-snug text-marfim/80"><b className="text-marfim">{DIA_PESSOAL[n].nome}.</b> {DIA_PESSOAL[n].uso}</p>
              </div>
            ))}
          </div>
          {rd.duplos.length > 0 && (
            <div className="mt-4 rounded-2xl border border-ouro/40 bg-ouro/10 px-4 py-4">
              <p className="rotulo">Seus Dias de Ouro duplos</p>
              <p className="mt-1 text-[13px] text-marfim/70">Dia de Ouro dentro de um mês 8 ou 1: os dias mais fortes do seu ano para dinheiro.</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {rd.duplos.map((d) => (
                  <span key={`${d.mes}-${d.dia}`} className="rounded-lg bg-ouro px-2 py-1 text-[12.5px] font-bold text-ameixa">{String(d.dia).padStart(2, '0')}/{String(d.mes).padStart(2, '0')}</span>
                ))}
              </div>
            </div>
          )}
          <div className="mt-5 flex gap-1.5 overflow-x-auto pb-1">
            {dias.map((m, i) => (
              <button key={m.mes} onClick={() => setMesDias(i)} className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] ${i === mesDias ? 'bg-ouro text-ameixa' : 'bg-white/[.05] text-marfim/70'}`}>{m.nome.slice(0, 3)}</button>
            ))}
          </div>
          {dias[mesDias] && (
            <div className="mt-3 rounded-[22px] border border-ouro/20 bg-white/[.03] p-3">
              <div className="flex items-baseline justify-between px-1">
                <p className="font-serif text-[18px] text-marfim">{dias[mesDias].nome}</p>
                <p className="text-[11px] uppercase tracking-[.12em] text-ouro">Mês {dias[mesDias].numeroMes}</p>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1 text-center">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, k) => (
                  <p key={k} className="text-[10.5px] font-bold text-marfim/40">{d}</p>
                ))}
                {Array.from({ length: dias[mesDias].inicioSemana }, (_, k) => <span key={`v${k}`} />)}
                {dias[mesDias].dias.map((d) => (
                  <div key={d.dia} className={`rounded-lg py-1 ${COR_DIA[d.cat]} ${d.duplo ? 'ring-2 ring-marfim' : ''}`}>
                    <p className="text-[13px] font-bold leading-none">{d.dia}</p>
                    <p className="mt-0.5 text-[9.5px] leading-none opacity-70">{d.numero}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <a href={`/api/pdf?${q}#dias`} className="btn-vidro mt-5"><Download size={18} /> Baixar os 12 meses em PDF</a>
        </>
      )}
      {avisoBumps && (
        <p className="mt-14 rounded-2xl border border-ouro/20 bg-white/[.03] px-5 py-4 text-center text-[14px] leading-relaxed text-marfim/70">
          Comprou {preco.bumps.map((b, i) => (<span key={b.id}>{i ? (i === preco.bumps.length - 1 ? ' ou ' : ', ') : ''}<b className="text-marfim">{b.nome}</b></span>))}? Os complementos chegam no seu e-mail, com um link próprio.
        </p>
      )}

      <div className="mt-16 text-center">
        <BookOpen className="mx-auto text-ouro" size={26} />
        <p className="mt-3 font-serif text-[20px] text-marfim">Volte quando quiser, {primeiroBonito(r.nome)}.</p>
        <p className="mt-1 text-[13.5px] text-marfim/55">O link do seu e-mail sempre abre este mapa.</p>
        <p className="mx-auto mt-8 max-w-[340px] text-[11.5px] leading-relaxed text-marfim/35">A numerologia é apresentada aqui como ferramenta simbólica de autoconhecimento. Ela não substitui orientação profissional financeira, médica ou psicológica.</p>
      </div>
    </div>
  );
}

