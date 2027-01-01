'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, ChevronLeft, Lock, Sparkles } from 'lucide-react';
import { caminhoDeVida, dataValida, expressao, idade, letras as letrasDe, motivacao, normalizarNome, primeiroNome, triangulo, valor, type Data } from '@/lib/numerologia';
import { num, type Area } from '@/lib/numeros';
import { AREAS, CENAS, CONSEQUENCIAS, INTENCOES, MESES, TEMPOS, codificar, gen, type Genero, type Respostas } from '@/lib/quiz';
import { BIO_V2, CAMINHOS_V2, CAMINHO_IDS_V2, NA_AREA, TRAVA_OBJ, caminhoDaArea, type CaminhoV2 } from '@/lib/v2';
import { CAMINHO_PERGUNTA, CRUZA, DEPO_TEXTO, FAMOSOS_PONTE, FAMOSOS_REVELA, PRINTS_V2, VOGAIS_LIGA } from '@/lib/v2conteudo';

const PERGUNTA_FINAL = 'E o que mais dói em tudo isso?';
import { arquetipo, DOM, TRAVA } from '@/lib/diagnostico';
import { trackCustom } from '@/lib/tracking';
import { etapa as etapaFunil, ETAPAS_FUNIL, usarVersao } from '@/lib/funil';

usarVersao('v2');
import { especialista, famosos, prints } from '@/config/oferta';
import { ContaAnimada, NomeVogais, Triangulo } from '../Contas';
import { Estrela, IconeArea, Marca, Selo } from '../Simbolos';
import { CarrosselPrints } from '../Prints';
import { Avaliacao } from '../Prova';
import { CartaoEspecialista, Retrato } from '../Especialista';
export { Retrato };
import dynamic from 'next/dynamic';

// O resultado (diagnóstico + oferta + leitura completa) só aparece no fim: carrega sob demanda
// para a primeira tela abrir mais rápido. O pré-carregamento começa assim que o quiz inicia.
const carregarResultado = () => import('./ResultadoV2');
const Resultado = dynamic(() => carregarResultado().then((m) => m.Resultado), {
  ssr: false,
  loading: () => <div className="flex min-h-[60vh] items-center justify-center"><span className="h-8 w-8 animate-spin rounded-full border-2 border-ouro/30 border-t-ouro" /></div>,
});

type Tela = 'abertura' | 'cena' | 'tempo' | 'genero' | 'data' | 'caminho' | 'famosos' | 'nome' | 'vogais' | 'depoimento' | 'especialista' | 'trava' | 'analise' | 'resultado';

const ORDEM: Tela[] = ['abertura', 'cena', 'tempo', 'genero', 'data', 'caminho', 'famosos', 'nome', 'vogais', 'depoimento', 'especialista', 'trava', 'analise', 'resultado'];
const CHAVE = 'cdn:v2:quiz';
export const CHAVE_LEITURA = 'cdn:leitura';

type Parcial = Partial<Respostas> & { caminho?: CaminhoV2 };

export function FunilV2() {
  const [tela, setTela] = useState<Tela>('abertura');
  const [saindo, setSaindo] = useState(false);
  const [r, setR] = useState<Parcial>({});
  const historico = useRef<Tela[]>([]);

  // pré-carrega o resultado em segundo plano assim que a pessoa começa o quiz
  useEffect(() => {
    if (tela !== 'abertura') carregarResultado();
  }, [tela]);

  // Retoma o resultado no mesmo aparelho (ex.: voltou do checkout)
  useEffect(() => {
    etapaFunil('abertura');
    try {
      // Link com ?novo: começa do zero neste aparelho (ex.: fazer o mapa de outra pessoa).
      const url = new URL(window.location.href);
      if (url.searchParams.has('novo')) {
        localStorage.removeItem(CHAVE);
        localStorage.removeItem(CHAVE_LEITURA);
        sessionStorage.removeItem('cdn_saida');
        url.searchParams.delete('novo');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        return;
      }
      const salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (salvo?.r && salvo?.tela === 'resultado' && completo(salvo.r)) {
        setR(salvo.r);
        setTela('resultado');
      }
    } catch {
      /* ignore */
    }
  }, []);

  const ir = useCallback(
    (prox: Tela, patch: Parcial = {}) => {
      setSaindo(true);
      setTimeout(() => {
        setR((atual) => {
          const novo = { ...atual, ...patch };
          try {
            localStorage.setItem(CHAVE, JSON.stringify({ r: novo, tela: prox }));
            if (prox === 'resultado' && completo(novo)) localStorage.setItem(CHAVE_LEITURA, JSON.stringify({ r: novo, codigo: codificar(novo as Respostas), em: Date.now() }));
          } catch {
            /* modo privado */
          }
          return novo;
        });
        historico.current.push(tela);
        setTela(prox);
        setSaindo(false);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        trackCustom('QuizEtapa', { etapa: ORDEM.indexOf(prox), tela: prox, versao: 'v2' });
        if (ETAPAS_FUNIL.some(([k]) => k === prox)) etapaFunil(prox as never);
      }, 330);
    },
    [tela],
  );

  const voltar = () => {
    let ant = historico.current.pop();
    if (ant === 'analise') ant = historico.current.pop();
    if (!ant && tela === 'resultado') ant = 'trava';
    if (!ant) return;
    setSaindo(true);
    setTimeout(() => {
      setTela(ant!);
      setSaindo(false);
    }, 280);
  };

  const g = r.genero;
  const cam = r.caminho ?? (r.area ? caminhoDaArea(r.area) : undefined);
  const passo = ORDEM.indexOf(tela);
  const mostraProgresso = tela !== 'abertura' && tela !== 'resultado' && tela !== 'analise';

  return (
    <div className="v2 min-h-dvh pb-16">
      {mostraProgresso && (
        <header className="wrap sticky top-0 z-20 flex items-center gap-3 bg-gradient-to-b from-ameixa-fundo via-ameixa-fundo/85 to-transparent pb-4 pt-3">
          <button type="button" onClick={voltar} aria-label="Voltar" className="-ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ouro/80 transition hover:bg-white/5 hover:text-ouro">
            <ChevronLeft size={24} />
          </button>
          <Progresso atual={passo} total={ORDEM.length - 3} />
          <Selo className="h-8 w-8 shrink-0" />
        </header>
      )}
      <main className={`wrap ${saindo ? 'tela-sai' : 'tela-entra'}`} key={tela}>
        {tela === 'abertura' && <Abertura onEscolher={(caminho) => ir('cena', { caminho })} />}
        {tela === 'cena' && cam && (
          <Escolha
            rotulo={CAMINHOS_V2[cam].opcao}
            titulo="Qual dessas frases mais parece com a sua vida hoje?"
            opcoes={CAMINHOS_V2[cam].cenas.map(([a, i]) => `“${gen(CENAS[a][i].texto, g)}”`)}
            serif
            onEscolher={(k) => {
              const [area, cena] = CAMINHOS_V2[cam].cenas[k];
              ir('tempo', { area, cena });
            }}
          />
        )}
        {tela === 'tempo' && r.area && r.cena !== undefined && (
          <Escolha rotulo="Sobre isso" titulo="Há quanto tempo isso se repete na sua vida?" opcoes={TEMPOS} onEscolher={(tempo) => ir('genero', { tempo })} />
        )}
        {tela === 'genero' && <TelaGenero onEscolher={(genero) => ir('data', { genero })} />}
        {tela === 'data' && <TelaData g={g} inicial={r} onPronto={(d) => ir('caminho', d)} />}
        {tela === 'caminho' && r.dia && r.mes && r.ano && <Caminho data={{ dia: r.dia, mes: r.mes, ano: r.ano }} g={g} area={r.area!} onSeguir={() => ir('famosos')} />}
        {tela === 'famosos' && <Famosos g={g} area={r.area!} onSeguir={() => ir('nome')} />}
        {tela === 'nome' && <TelaNome inicial={r.nome} onPronto={(nome) => ir('vogais', { nome })} />}
        {tela === 'vogais' && r.nome && <Vogais nome={r.nome} g={g} area={r.area!} onSeguir={() => ir('depoimento')} />}
        {tela === 'depoimento' && <Depoimento g={g} area={r.area!} onSeguir={() => ir('especialista')} />}
        {tela === 'especialista' && <Especialista onSeguir={() => ir('trava')} />}
        {tela === 'trava' && r.area && (
          <Escolha rotulo="Última pergunta" titulo={PERGUNTA_FINAL} opcoes={CONSEQUENCIAS[r.area].map((c) => gen(c, g))} onEscolher={(i) => ir('analise', { consequencia: i, civil: 1, intencao: (r.cena ?? 0) % INTENCOES[r.area!].length })} />
        )}
        {tela === 'analise' && completo(r) && <Analise r={r} onFim={() => ir('resultado')} />}
        {tela === 'resultado' && completo(r) && <Resultado r={r} onVoltar={voltar} />}
      </main>
    </div>
  );
}

function completo(r: Parcial): r is Respostas {
  return !!(r.area && r.cena !== undefined && r.genero && r.dia && r.mes && r.ano && r.nome && r.consequencia !== undefined && r.civil && r.intencao !== undefined);
}

function Progresso({ atual, total }: { atual: number; total: number }) {
  return (
    <div className="flex flex-1 items-center gap-1" aria-label={`Etapa ${atual} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
          <span className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-ouro-escuro to-ouro-brilho transition-all duration-700 ${i < atual ? 'w-full shadow-[0_0_8px_#FFE9B8]' : 'w-0'}`} />
        </span>
      ))}
    </div>
  );
}


function Escolha({ rotulo, titulo, opcoes, onEscolher, serif = false }: { rotulo: string; titulo: string; opcoes: string[]; onEscolher: (i: number) => void; serif?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <section className="cascata pt-4">
      <p className="rotulo text-center">{rotulo}</p>
      <h1 className="titulo mt-3 text-center">{titulo}</h1>
      <div className="mt-7 space-y-3">
        {opcoes.map((o, i) => (
          <button
            key={i}
            type="button"
            data-on={sel === i}
            className="opcao"
            onClick={() => {
              setSel(i);
              setTimeout(() => onEscolher(i), 260);
            }}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[12px] transition ${sel === i ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/40 text-ouro/70'}`}>
              {sel === i ? '✦' : String.fromCharCode(65 + i)}
            </span>
            <span className={serif ? 'font-serif text-[18px] leading-snug text-marfim' : 'text-[16px] font-medium leading-snug text-marfim'}>{o}</span>
          </button>
        ))}
      </div>
    </section>
  );
}


function TelaGenero({ onEscolher }: { onEscolher: (g: Genero) => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Anotado ✦</p>
      <h1 className="titulo mt-3">Como devemos nos referir a você?</h1>
      <p className="texto mt-2">Só para ajustar o tratamento no seu diagnóstico.</p>
      <div className="mt-8 grid grid-cols-2 gap-3">
        {(
          [
            ['f', 'Feminino', '♀'],
            ['m', 'Masculino', '♂'],
          ] as const
        ).map(([v, t, s]) => (
          <button key={v} type="button" className="opcao flex-col justify-center py-8 text-center" onClick={() => onEscolher(v)}>
            <span className="font-serif text-[40px] text-ouro">{s}</span>
            <span className="font-serif text-[20px] text-marfim">{t}</span>
          </button>
        ))}
      </div>
    </section>
  );
}


/** Data em quatro toques: dia → mês → década → ano. A data se forma no alto e a idade aparece sozinha. */
function TelaData({ g, inicial, onPronto }: { g?: Genero; inicial: Parcial; onPronto: (d: Data) => void }) {
  const [mes, setMes] = useState<number | undefined>(inicial.mes);
  const [dia, setDia] = useState<number | undefined>(inicial.dia);
  const [decada, setDecada] = useState<number | undefined>(inicial.ano ? Math.floor(inicial.ano / 10) * 10 : undefined);
  const [ano, setAno] = useState<number | undefined>(inicial.ano);
  const etapa = !dia ? 0 : !mes ? 1 : !decada ? 2 : !ano ? 3 : 4;
  const hoje = new Date();
  const anoMax = hoje.getFullYear() - 14;
  /** Meses que comportam o dia escolhido (fevereiro aceita 29; o ano confere depois). */
  const cabe = (m: number) => !dia || dia <= new Date(2000, m, 0).getDate();
  const d = { dia, mes, ano };
  const valida = dataValida(d);
  const erroBissexto = ano && mes === 2 && dia === 29 && !valida;

  const titulos = ['Em que dia você nasceu?', 'E o mês?', 'Em que década?', 'E o ano?'];
  const casaData = (v: number | undefined, ativo: boolean, onClick: () => void, largo = false) => (
    <button type="button" onClick={onClick} className={`rounded-xl border px-3 py-2 font-serif text-[30px] transition ${largo ? 'min-w-[96px]' : 'min-w-[62px]'} ${ativo ? 'border-ouro text-ouro-brilho shadow-brilho' : v ? 'border-ouro/40 text-marfim' : 'border-white/10 text-marfim/25'}`}>
      {v ? (largo ? v : String(v).padStart(2, '0')) : largo ? 'aaaa' : etapaLabel(onClick)}
    </button>
  );
  function etapaLabel(f: () => void) {
    return f === voltarDia ? 'dd' : 'mm';
  }
  const voltarDia = () => {
    setDia(undefined);
    voltarMes();
  };
  const voltarMes = () => {
    setMes(undefined);
    setDecada(undefined);
    setAno(undefined);
  };
  const voltarAno = () => {
    setDecada(undefined);
    setAno(undefined);
  };

  return (
    <section className="pt-4 text-center">
      <p className="rotulo">Sua data de nascimento</p>
      <div className="mt-5 flex items-center justify-center gap-2">
        {casaData(dia, etapa === 0, voltarDia)}
        <span className="font-serif text-[26px] text-ouro/50">/</span>
        {casaData(mes, etapa === 1, voltarMes)}
        <span className="font-serif text-[26px] text-ouro/50">/</span>
        {casaData(ano, etapa >= 2 && etapa < 4, voltarAno, true)}
      </div>
      <p className={`mt-3 h-5 text-[14px] text-ouro-claro transition ${valida ? 'opacity-100' : 'opacity-0'}`}>{valida ? `${idade(d as Data)} anos` : ''}</p>

      {etapa < 4 && (
        <div key={etapa} className="tela-entra">
          <h1 className="titulo mt-4 text-[26px]">{titulos[etapa]}</h1>
          {etapa === 0 && (
            <div className="mt-6 grid grid-cols-7 gap-2">
              {Array.from({ length: 31 }, (_, i) => i + 1).map((v) => (
                <button key={v} type="button" className="opcao aspect-square justify-center p-0 font-serif text-[18px] text-marfim" onClick={() => setDia(v)}>
                  {v}
                </button>
              ))}
            </div>
          )}
          {etapa === 1 && (
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {MESES.map((m, i) => (
                <button key={m} type="button" disabled={!cabe(i + 1)} className="opcao justify-center py-3.5 text-[15px] font-medium text-marfim disabled:opacity-25" onClick={() => setMes(i + 1)}>
                  {m}
                </button>
              ))}
            </div>
          )}
          {etapa === 2 && (
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {Array.from({ length: 9 }, (_, i) => 1930 + i * 10)
                .filter((v) => v <= anoMax)
                .map((v) => (
                  <button key={v} type="button" className="opcao justify-center py-4 font-serif text-[20px] text-marfim" onClick={() => setDecada(v)}>
                    {v}s
                  </button>
                ))}
            </div>
          )}
          {etapa === 3 && decada && (
            <div className="mt-6 grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, i) => decada + i)
                .filter((v) => v <= anoMax)
                .map((v) => (
                  <button key={v} type="button" className="opcao justify-center py-3.5 font-serif text-[18px] text-marfim" onClick={() => setAno(v)}>
                    {v}
                  </button>
                ))}
            </div>
          )}
        </div>
      )}

      {etapa === 4 && (
        <div className="tela-entra mt-8">
          {erroBissexto ? (
            <p className="text-[15px] text-ouro-claro">{ano} não teve 29 de fevereiro. Toque no dia para corrigir.</p>
          ) : (
            <>
              <p className="texto">Confira: está tudo certo? Toque em qualquer parte da data para corrigir.</p>
              <button type="button" className="btn-ouro mt-6" disabled={!valida} onClick={() => valida && onPronto(d as Data)}>
                <Sparkles size={18} /> Revelar meu número
              </button>
            </>
          )}
        </div>
      )}
      <p className="mt-8 text-[12px] text-marfim/40">{gen('Usamos a data só para calcular o seu mapa.', g)}</p>
    </section>
  );
}


/* ------------------------------------------------------------------ telas */

function Abertura({ onEscolher }: { onEscolher: (c: CaminhoV2) => void }) {
  const [iniciado, setIniciado] = useState(false);
  useEffect(() => {
    (window as unknown as { __hidratado?: boolean }).__hidratado = true;
    if (window.location.hash === '#perguntas') setIniciado(true);
  }, []);
  const comecar = (ev: { preventDefault(): void }) => {
    ev.preventDefault();
    etapaFunil('comecou');
    setIniciado(true);
    window.scrollTo({ top: 0 });
  };
  return (
    <section className="cascata pt-6 text-center">
      <Marca />
      {!iniciado && (
        <>
          <div className="relative mx-auto mt-7 h-32 w-32">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(242,221,174,.35),transparent_68%)] animate-pulsa" />
            <Selo className="relative h-32 w-32 drop-shadow-[0_0_30px_rgba(217,182,120,.55)]" animado />
          </div>
          <p className="rotulo mt-6">Código do Seu Nome · teste gratuito</p>
          <h1 className="mt-3 font-serif text-[34px] leading-[1.06] text-marfim">
            Descubra a <span className="ouro-texto italic">numerologia do seu nome</span> e da sua{' '}
            <span className="ouro-texto italic whitespace-nowrap">data de nascimento</span>
          </h1>
          <p className="mt-3 font-serif text-[20px] leading-snug text-marfim/90">
            e os <span className="text-alerta">bloqueios</span> que estão travando a sua vida.
          </p>
          <div className="mx-auto mt-5 flex max-w-[340px] flex-wrap items-center justify-center gap-1.5 text-[12.5px]">
            {CAMINHO_IDS_V2.map((id) => (
              <span key={id} className="flex items-center gap-1 rounded-full border border-ouro/35 px-2.5 py-1 text-ouro-claro">
                <IconeArea tipo={CAMINHOS_V2[id].icone} className="h-3.5 w-3.5" /> {CAMINHOS_V2[id].opcao}
              </span>
            ))}
          </div>
          <Avaliacao className="mt-4" linha />
          <div className="mt-7">
            <a href="#perguntas" onClick={comecar} className="btn-ouro inline-flex w-full max-w-[360px] items-center justify-center gap-2">
              Começar meu teste gratuito <ArrowRight size={18} />
            </a>
            <p className="mt-2.5 text-[12.5px] text-marfim/60">Leva 2 minutos · resultado na hora</p>
          </div>
        </>
      )}
      <div id="perguntas" className={`perguntas ${iniciado ? 'block tela-entra' : 'hidden'}`}>
        <div className="filete mt-6">
          <Estrela className="h-3 w-3" />
        </div>
        <p className="rotulo mt-4">Pergunta 1</p>
        <h2 className="mt-2 font-serif text-[22px] leading-snug text-marfim">Qual área da sua vida mais está pesando hoje?</h2>
        <p className="mt-1.5 text-[14px] text-marfim/60">A sua leitura vai ser feita em cima dela.</p>
        <div className="mt-5 space-y-3 text-left">
          {CAMINHO_IDS_V2.map((id) => (
            <button key={id} type="button" className="opcao group" onClick={() => onEscolher(id)}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ouro/40 bg-ameixa text-ouro transition group-hover:scale-110 group-hover:shadow-brilho">
                <IconeArea tipo={CAMINHOS_V2[id].icone} className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-serif text-[19px] leading-tight text-marfim">{CAMINHOS_V2[id].opcao}</span>
                <span className="block text-[14px] leading-snug text-marfim/65">{gen(CAMINHOS_V2[id].desc, undefined)}</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-ouro/60" />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-7 flex items-center justify-center gap-3">
        <Retrato className="h-11 w-11" />
        <p className="text-left text-[13px] leading-snug text-marfim/70">
          Leitura guiada por <b className="text-marfim">{especialista.nome}</b>,<br />
          numeróloga da Casa dos Números
        </p>
      </div>
      <p className="mt-6 text-[12px] leading-relaxed text-marfim/40">Leitura simbólica para autoconhecimento. A numerologia não substitui orientação profissional financeira, médica ou psicológica.</p>
      <p className="mt-3 pb-4 text-[12px] text-marfim/40">
        <a href="/termos" className="underline-offset-2 hover:underline">Termos</a> · <a href="/privacidade" className="underline-offset-2 hover:underline">Privacidade</a>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Caminho({ data, g, area, onSeguir }: { data: Data; g?: Genero; area: Area; onSeguir: () => void }) {
  const conta = useMemo(() => caminhoDeVida(data), [data]);
  const [fim, setFim] = useState(false);
  const N = num(conta.numero);
  const trava = TRAVA[conta.numero];
  return (
    <section className="pt-4 text-center">
      <p className="rotulo">A sua data</p>
      <div className="vidro mt-5 px-4 py-6">
        <ContaAnimada conta={conta} rotulos={false} ritmo={150} onFim={() => setTimeout(() => setFim(true), 450)} />
      </div>
      <div className={`transition duration-1000 ${fim ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
        <p className="mt-6 text-[13px] uppercase tracking-[.22em] text-ouro/80">Caminho de Vida {conta.numero} · {N.tema}</p>
        <p className="mt-2 font-serif text-[32px] leading-tight text-marfim">
          Você é <span className="ouro-texto">{arquetipo(conta.numero, g)}</span>
        </p>
        <div className="mt-6 space-y-3 text-left">
          <div className="flex items-start gap-3 rounded-2xl border border-ouro/40 bg-ouro/[.07] px-4 py-3.5">
            <span className="mt-0.5 text-[18px] text-ouro">☀</span>
            <p className="text-[15px] leading-snug text-marfim/85">
              <span className="block text-[11px] font-bold uppercase tracking-[.2em] text-ouro">Seu dom</span>
              <b className="text-marfim">{DOM[conta.numero]}</b>
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-alerta/40 bg-alerta/[.07] px-4 py-3.5">
            <span className="mt-0.5 text-[18px] text-alerta">☾</span>
            <p className="text-[15px] leading-snug text-marfim/85">
              <span className="block text-[11px] font-bold uppercase tracking-[.2em] text-alerta">Seu lado difícil</span>
              <b className="text-marfim">{gen(trava.titulo, g)}</b>
              <span className="mt-1 block text-[13.5px] text-marfim/65">{gen(trava.texto, g)}</span>
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[.04] px-4 py-3.5">
            <span className="mt-0.5 text-[18px] text-ouro">✦</span>
            <p className="text-[15px] leading-snug text-marfim/85">
              <span className="block text-[11px] font-bold uppercase tracking-[.2em] text-ouro">{`O que o seu número pede ${NA_AREA[area]}`}</span>
              {gen(N.area[area], g)}
            </p>
          </div>
        </div>
        <p className="mt-7 font-serif text-[22px] leading-snug text-marfim">
          Se o seu dom é esse, <span className="text-ouro-claro">{gen(CAMINHO_PERGUNTA[area], g)}</span>
        </p>
        <p className="texto mt-2">A data mostra quem você é. O nome mostra o que está travando {TRAVA_OBJ[area]}, e enquanto isso não for visto, o mesmo problema continua voltando.</p>
        <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
          Descobrir o que trava <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

const ORDEM_FAMOSOS = ['bonner', 'anitta', 'pele', 'silvio'];

function Famosos({ g, area, onSeguir }: { g?: Genero; area: Area; onSeguir: () => void }) {
  const lista = ORDEM_FAMOSOS.map((id) => famosos.find((f) => f.id === id)).filter((f): f is (typeof famosos)[number] => !!f);
  return (
    <section className="pt-4 text-center">
      <div className="cascata">
        <p className="rotulo">Antes de ler o seu nome</p>
        <h1 className="titulo mt-3">
          O seu nome não é só um nome. <span className="ouro-texto italic">É uma vibração.</span>
        </h1>
        <p className="texto mt-3">
          Toda vez que alguém te chama, que você assina ou se apresenta, essa vibração se repete. Na numerologia, ela revela os seus talentos, os bloqueios que voltam sempre e {gen(FAMOSOS_REVELA[area], g)}.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 tela-entra" style={{ animationDelay: '200ms' }}>
        {[
          ['1', 'Entender o que o seu nome vibra'],
          ['2', 'Ver o que ele trava'],
          ['3', 'Escolher a forma que vibra a seu favor'],
        ].map(([n, t]) => (
          <div key={n} className="vidro flex flex-col items-center gap-1.5 px-2 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ouro/50 font-serif text-[14px] text-ouro-claro">{n}</span>
            <span className="text-[11.5px] leading-tight text-marfim/75">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 tela-entra" style={{ animationDelay: '350ms' }}>
        <p className="font-serif text-[20px] leading-snug text-marfim">
          E ninguém precisa ficar preso a ela. <span className="text-ouro-claro">Eles não ficaram.</span>
        </p>
        <p className="texto mt-2 text-[14.5px]">Estes nomes que o Brasil inteiro conhece não são os de batismo. Compare a vibração de cada um:</p>
      </div>
      <div className="mt-7 space-y-3.5">
        {lista.map((f, i) => {
          const de = expressao(f.nascimento).numero;
          const para = expressao(f.nome).numero;
          return (
            <div key={f.id} className="vidro flex items-stretch gap-3.5 overflow-hidden p-2.5 text-left tela-entra" style={{ animationDelay: `${250 + i * 220}ms` }}>
              <div className="relative w-[84px] shrink-0 overflow-hidden rounded-[18px] ring-1 ring-ouro/40">
                <Image src={f.foto} alt={f.nome} fill sizes="84px" className="object-cover object-top" />
              </div>
              <div className="min-w-0 flex-1 py-1 pr-1">
                <div className="flex items-center gap-2">
                  <p className="text-[12.5px] leading-tight text-marfim/45 line-through decoration-marfim/30">{f.nascimento}</p>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-marfim/25 font-serif text-[13px] text-marfim/50">{de}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <p className="font-serif text-[21px] leading-tight text-marfim">{f.nome}</p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-ouro-claro to-ouro font-serif text-[17px] text-ameixa shadow-brilho">{para}</span>
                </div>
                <p className="mt-1.5 text-[13px] leading-snug text-marfim/70">{f.nota}</p>
                <p className="mt-1 text-[9.5px] text-marfim/30">Foto: {f.credito}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="vidro moldura mt-7 px-5 py-6">
        <p className="font-serif text-[21px] leading-snug text-marfim">
          Eles não mudaram quem eram. <span className="text-ouro-claro">Mudaram a vibração que carregavam.</span>
        </p>
        <p className="mt-3 font-serif text-[17px] italic leading-snug text-ouro-claro">{gen(FAMOSOS_PONTE[area], g)}</p>
        <p className="texto mt-2 text-[15px]">
          Você não precisa ir ao cartório para mudar a sua. Primeiro, precisa saber o que ela diz hoje: onde o seu nome te favorece, onde ele te trava e o que ele explica sobre a sua história. Depois, dá para escolher a forma do seu nome que vibra a seu favor, como eles escolheram. <b className="text-marfim">Enquanto você não sabe o que o seu nome vibra, é ele que decide por você.</b>
        </p>
      </div>
      <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
        <Sparkles size={18} /> Ler o meu nome
      </button>
    </section>
  );
}

function TelaNome({ inicial, onPronto }: { inicial?: string; onPronto: (nome: string) => void }) {
  const [nome, setNome] = useState(inicial ?? '');
  const n = normalizarNome(nome);
  const palavras = n.split(' ').filter(Boolean);
  const ok = palavras.length >= 2 && n.replace(/\s/g, '').length >= 5;
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">O seu nome</p>
      <h1 className="titulo mt-3">Escreva o seu nome completo de nascimento</h1>
      <p className="texto mt-3">Como está na certidão, com os sobrenomes. Cada letra vira um número, e uma letra a mais ou a menos muda a conta.</p>
      <form
        className="mt-7"
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) onPronto(nome.trim().replace(/\s+/g, ' '));
        }}
      >
        <input
          autoFocus
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome completo de nascimento"
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="done"
          maxLength={80}
          className="w-full rounded-2xl border border-ouro/40 bg-white/[.06] px-5 py-4 text-center font-serif text-[22px] text-marfim outline-none transition placeholder:font-sans placeholder:text-[16px] placeholder:text-marfim/35 focus:border-ouro focus:shadow-brilho"
        />
        <div className="mt-3 flex min-h-[28px] flex-wrap justify-center gap-1">
          {n
            .replace(/\s/g, '')
            .split('')
            .slice(0, 40)
            .map((l, i) => (
              <span key={i} className="flex h-6 w-5 animate-pop items-center justify-center rounded text-[11px] text-ouro/80">
                {valor(l)}
              </span>
            ))}
        </div>
        <button type="submit" disabled={!ok} className="btn-ouro mt-6">
          <Sparkles size={18} /> Ler o meu nome
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-marfim/40">
          <Lock size={12} /> Fica só neste aparelho.
        </p>
      </form>
    </section>
  );
}

/** As vogais acendem e formam a Motivação; depois o primeiro nome vira triângulo. Pouco texto. */
function Vogais({ nome, g, area, onSeguir }: { nome: string; g?: Genero; area: Area; onSeguir: () => void }) {
  const mot = useMemo(() => motivacao(nome), [nome]);
  const prim = primeiroNome(nome);
  const tri = useMemo(() => triangulo(prim), [prim]);
  const [fase, setFase] = useState(0);
  const primeiro = nome.trim().split(/\s+/)[0].replace(/^./, (c) => c.toUpperCase());
  useEffect(() => {
    const t = setTimeout(() => setFase(1), 400 + mot.partes.length * 260 + 500);
    return () => clearTimeout(t);
  }, [mot.partes.length]);
  const M = num(mot.numero);
  const faltam = useMemo(() => {
    const vs = new Set(letrasDe(nome).map(valor));
    return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !vs.has(n));
  }, [nome]);
  return (
    <section className="pt-4 text-center">
      <p className="rotulo">As vogais do seu nome</p>
      <div className="vidro mt-5 px-4 py-6">
        <NomeVogais nome={nome} ativo />
        {fase >= 1 && (
          <div className="mt-4">
            <ContaAnimada conta={mot} ritmo={100} tamanho="m" onFim={() => setTimeout(() => setFase(2), 700)} />
          </div>
        )}
      </div>
      {fase >= 2 && (
        <div className="tela-entra">
          <p className="mt-5 font-serif text-[22px] leading-snug text-marfim">
            Motivação <span className="ouro-texto">{mot.numero}</span> · {M.tema}
          </p>
          <p className="mt-1 text-[15px] text-marfim/70">O que move você por dentro: {gen(M.porDentro, g)}.</p>
          <p className="mx-auto mt-3 max-w-[340px] rounded-2xl border border-ouro/30 bg-ouro/[.06] px-4 py-3 text-[14.5px] leading-snug text-marfim/85">{VOGAIS_LIGA[area]}</p>
          <p className="rotulo mt-8">O triângulo de {primeiro}</p>
          <p className="mt-2 text-[13.5px] text-marfim/55">Cada casa nasce da soma das duas de cima. Toque para conferir.</p>
          <div className="vidro mt-4 overflow-x-auto px-2 py-6">
            <Triangulo letras={tri.letras} linhas={tri.linhas} ritmo={300} onFim={() => setTimeout(() => setFase(3), 300)} />
          </div>
        </div>
      )}
      {fase >= 3 && (
        <div className="tela-entra">
          <div className="mt-6 rounded-[22px] border border-alerta-vivo/45 bg-alerta-fundo px-5 py-5 shadow-[0_0_40px_-18px_rgba(255,77,99,.7)]">
            <p className="flex items-center justify-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[.2em] text-alerta">
              <AlertTriangle size={13} /> Bloqueios ativos no seu nome
            </p>
            <p className="mt-2 font-serif text-[21px] leading-snug text-marfim">
              {faltam.length ? (
                <>
                  {faltam.length === 1 ? 'Um número ' : `${faltam.length} números `}
                  <span className="text-alerta">{faltam.length === 1 ? 'falta' : 'faltam'} no seu nome</span>
                </>
              ) : (
                <>
                  O seu nome e o seu triângulo <span className="text-alerta">guardam pontos de bloqueio.</span>
                </>
              )}
            </p>
            {faltam.length > 0 && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {faltam.map((n) => (
                  <span key={n} className="flex h-[58px] w-[52px] flex-col items-center justify-center rounded-xl border border-alerta-vivo/70 bg-alerta-escuro shadow-[0_0_18px_rgba(255,77,99,.45)]">
                    <span className="font-serif text-[26px] leading-none text-white">{n}</span>
                    <span className="mt-1 text-[8px] font-bold uppercase tracking-wider text-alerta">ausente</span>
                  </span>
                ))}
              </div>
            )}
            <p className="mt-4 text-[15px] leading-snug text-marfim/80">
              {faltam.length ? `Cada número que falta é uma energia que você precisa buscar fora. É aí que trava ${TRAVA_OBJ[area]}, e é por isso que o mesmo problema volta, ` : 'São esses pontos que fazem o mesmo problema voltar, '}
              <b className="text-marfim">por mais que você se esforce.</b>
            </p>
          </div>
          <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
            Continuar
          </button>
        </div>
      )}
    </section>
  );
}

function Depoimento({ g, area, onSeguir }: { g?: Genero; area: Area; onSeguir: () => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Quem já fez o mapa</p>
      <h1 className="titulo mt-3 text-[27px]">{gen('Você não é a única pessoa que se reconhece nos números', g)}</h1>
      <Avaliacao className="mt-3" mapas />
      <div className="mt-6">
        <CarrosselPrints itens={PRINTS_V2[area] ?? prints.slice(0, 5)} intervalo={3500} />
      </div>
      <p className="texto mt-6">{gen(DEPO_TEXTO[area], g)}</p>
      <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
        Continuar minha leitura
      </button>
    </section>
  );
}

function Especialista({ onSeguir }: { onSeguir: () => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Quem conduz a sua leitura</p>
      <div className="mt-5">
        <CartaoEspecialista bio={BIO_V2} />
      </div>
      <p className="texto mt-6">Antes de fechar o seu diagnóstico, só mais uma pergunta.</p>
      <button type="button" className="btn-ouro mt-5" onClick={onSeguir}>
        Responder
      </button>
    </section>
  );
}

function Analise({ r, onFim }: { r: Respostas; onFim: () => void }) {
  const ls = letrasDe(r.nome);
  const etapas = ['Somando os algarismos da sua data', `Convertendo as ${ls.length} letras do seu nome`, 'Separando vogais e consoantes', 'Procurando números ausentes', 'Montando o triângulo do nome completo', CRUZA[r.area], 'Medindo o que isso já está te custando'];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= etapas.length) {
      const t = setTimeout(onFim, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI((v) => v + 1), 850);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  const primeiro = r.nome.trim().split(/\s+/)[0];
  return (
    <section className="flex min-h-[85dvh] flex-col items-center justify-center text-center">
      <div className="relative h-64 w-64">
        <svg viewBox="0 0 200 200" className="absolute inset-0 animate-gira">
          {ls.slice(0, 24).map((l, k, arr) => {
            const a = (k / arr.length) * Math.PI * 2;
            return (
              <text key={k} x={Math.round((100 + Math.cos(a) * 88) * 100) / 100} y={Math.round((104 + Math.sin(a) * 88) * 100) / 100} textAnchor="middle" fontSize="11" fill="#D9B678" opacity=".8" fontFamily="var(--font-serif)">
                {l}
              </text>
            );
          })}
        </svg>
        <svg viewBox="0 0 200 200" className="absolute inset-0 animate-giraInv">
          <circle cx="100" cy="100" r="70" fill="none" stroke="#D9B678" strokeWidth=".6" strokeDasharray="3 5" opacity=".7" />
          <polygon points="100,38 154,131 46,131" fill="none" stroke="#D9B678" strokeWidth=".7" opacity=".6" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Selo className="h-24 w-24 drop-shadow-[0_0_24px_rgba(217,182,120,.7)]" />
        </div>
      </div>
      <p className="rotulo mt-8">Diagnóstico de {primeiro}</p>
      <ul className="mt-5 space-y-2 text-left">
        {etapas.map((e, k) => (
          <li key={e} className={`flex items-center gap-3 text-[15px] transition duration-500 ${k < i ? 'text-marfim/85' : k === i ? 'text-ouro-claro' : 'text-marfim/25'}`}>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${k < i ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/40'}`}>{k < i ? '✓' : ''}</span>
            {e}
            {k === i && <span className="animate-pulse">…</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
