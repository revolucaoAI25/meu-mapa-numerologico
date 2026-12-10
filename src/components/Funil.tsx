'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, Lock, Sparkles } from 'lucide-react';
import { caminhoDeVida, dataValida, expressao, idade, motivacao, normalizarNome, primeiroNome, triangulo, letras as letrasDe, valor, type Data } from '@/lib/numerologia';
import { num, type Area } from '@/lib/numeros';
import { AREAS, AREA_IDS, CENAS, CIVIS, CONSEQUENCIAS, INTENCOES, MESES, codificar, gen, type Civil, type Genero, type Respostas } from '@/lib/quiz';
import { trackCustom } from '@/lib/tracking';
import { especialista, famosos } from '@/config/oferta';
import { ContaAnimada, NomeVogais, NumeroRevelado, Triangulo, useDepois } from './Contas';
import { Estrela, Faiscas, IconeArea, Marca, Selo } from './Simbolos';
import { Resultado } from './Resultado';

type Tela =
  | 'abertura'
  | 'cena'
  | 'micro'
  | 'genero'
  | 'data'
  | 'caminho'
  | 'anitta'
  | 'nome'
  | 'vogais'
  | 'especialista'
  | 'civil'
  | 'consequencia'
  | 'intencao'
  | 'prova'
  | 'analise'
  | 'resultado';

const ORDEM: Tela[] = ['abertura', 'cena', 'micro', 'genero', 'data', 'caminho', 'anitta', 'nome', 'vogais', 'especialista', 'civil', 'consequencia', 'intencao', 'prova', 'analise', 'resultado'];
const CHAVE = 'cdn:quiz';
export const CHAVE_LEITURA = 'cdn:leitura';

type Parcial = Partial<Respostas>;

export function Funil() {
  const [tela, setTela] = useState<Tela>('abertura');
  const [saindo, setSaindo] = useState(false);
  const [r, setR] = useState<Parcial>({});
  const historico = useRef<Tela[]>([]);
  const topo = useRef<HTMLDivElement>(null);

  // Retoma o quiz do mesmo aparelho (ex.: voltou do checkout)
  useEffect(() => {
    try {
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
        trackCustom('QuizEtapa', { etapa: ORDEM.indexOf(prox) });
      }, 330);
    },
    [tela],
  );

  const voltar = () => {
    const ant = historico.current.pop();
    if (!ant) return;
    setSaindo(true);
    setTimeout(() => {
      setTela(ant === 'analise' ? 'prova' : ant);
      setSaindo(false);
    }, 280);
  };

  const g = r.genero;
  const passo = ORDEM.indexOf(tela);
  const mostraProgresso = tela !== 'abertura' && tela !== 'resultado' && tela !== 'analise';

  return (
    <div ref={topo} className="min-h-dvh pb-16">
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
        {tela === 'abertura' && <Abertura onEscolher={(area) => ir('cena', { area })} />}
        {tela === 'cena' && r.area && <TelaCena area={r.area} onEscolher={(cena) => ir('micro', { cena })} />}
        {tela === 'micro' && r.area && r.cena !== undefined && <Micro area={r.area} cena={r.cena} onSeguir={() => ir('genero')} />}
        {tela === 'genero' && <TelaGenero onEscolher={(genero) => ir('data', { genero })} />}
        {tela === 'data' && <TelaData g={g} inicial={r} onPronto={(d) => ir('caminho', d)} />}
        {tela === 'caminho' && r.dia && r.mes && r.ano && <Caminho data={{ dia: r.dia, mes: r.mes, ano: r.ano }} area={r.area!} g={g} onSeguir={() => ir('anitta')} />}
        {tela === 'anitta' && <Anitta onSeguir={() => ir('nome')} />}
        {tela === 'nome' && <TelaNome inicial={r.nome} onPronto={(nome) => ir('vogais', { nome })} />}
        {tela === 'vogais' && r.nome && <Vogais nome={r.nome} g={g} onSeguir={() => ir('especialista')} />}
        {tela === 'especialista' && <Especialista onSeguir={() => ir('civil')} />}
        {tela === 'civil' && <Escolha rotulo="Para contextualizar sua leitura" titulo="Qual é o seu estado civil?" opcoes={CIVIS.map((c) => gen(c.texto, g))} onEscolher={(i) => ir('consequencia', { civil: CIVIS[i].v as Civil })} />}
        {tela === 'consequencia' && r.area && (
          <Escolha rotulo="Sua situação" titulo="Quando isso acontece, o que mais pesa?" opcoes={CONSEQUENCIAS[r.area]} onEscolher={(i) => ir('intencao', { consequencia: i })} />
        )}
        {tela === 'intencao' && r.area && (
          <Escolha
            rotulo="Sua intenção"
            titulo="O que você gostaria de começar nos próximos sete dias?"
            opcoes={INTENCOES[r.area].map((x) => x.texto)}
            onEscolher={(i) => ir('prova', { intencao: i })}
          />
        )}
        {tela === 'prova' && r.area && r.intencao !== undefined && <Prova frase={INTENCOES[r.area][r.intencao].frase} onSeguir={() => ir('analise')} />}
        {tela === 'analise' && completo(r) && <Analise r={r as Respostas} onFim={() => ir('resultado')} />}
        {tela === 'resultado' && completo(r) && <Resultado r={r as Respostas} />}
      </main>
    </div>
  );
}

function completo(r: Parcial): r is Respostas {
  return !!(r.area && r.cena !== undefined && r.genero && r.dia && r.mes && r.ano && r.nome && r.civil && r.consequencia !== undefined && r.intencao !== undefined);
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

/* ------------------------------------------------------------------ telas */

function Abertura({ onEscolher }: { onEscolher: (a: Area) => void }) {
  return (
    <section className="cascata pt-6 text-center">
      <Marca />
      <div className="relative mx-auto mt-7 h-36 w-36">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(242,221,174,.35),transparent_68%)] animate-pulsa" />
        <Selo className="relative h-36 w-36 drop-shadow-[0_0_30px_rgba(217,182,120,.55)]" animado />
      </div>
      <p className="rotulo mt-6">Código do Seu Nome · leitura gratuita</p>
      <h1 className="mt-3 font-serif text-[34px] leading-[1.08] text-marfim">
        Descubra o código numerológico <span className="ouro-texto italic">escondido no seu nome</span>
      </h1>
      <p className="texto mt-4">Que força aparece no seu mapa? O que seus números dizem sobre a maneira como você age, se expressa e faz escolhas?</p>
      <p className="mt-3 text-[15px] text-marfim/65">Veja as letras do seu nome formarem um triângulo e receba sua primeira leitura gratuita.</p>
      <div className="filete mt-7">
        <Estrela className="h-3 w-3" />
      </div>
      <h2 className="mt-4 font-serif text-[22px] leading-snug text-marfim">Em que área da sua vida você mais gostaria de aplicar essa descoberta?</h2>
      <div className="mt-5 space-y-3 text-left">
        {AREA_IDS.map((id) => (
          <button key={id} type="button" className="opcao group" onClick={() => onEscolher(id)}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ouro/40 bg-ameixa text-ouro transition group-hover:scale-110 group-hover:shadow-brilho">
              <IconeArea tipo={AREAS[id].icone} className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-serif text-[20px] text-marfim">{AREAS[id].titulo}</span>
              <span className="block text-[14px] leading-snug text-marfim/65">{AREAS[id].desc}</span>
            </span>
          </button>
        ))}
      </div>
      <Guia className="mt-7" />
      <p className="mt-6 text-[12px] leading-relaxed text-marfim/40">
        Leitura simbólica para autoconhecimento. A numerologia não substitui orientação financeira, médica ou psicológica.
      </p>
      <p className="mt-3 pb-4 text-[12px] text-marfim/40">
        <a href="/termos" className="underline-offset-2 hover:underline">Termos</a> · <a href="/privacidade" className="underline-offset-2 hover:underline">Privacidade</a>
      </p>
    </section>
  );
}

function Guia({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <Retrato className="h-11 w-11" />
      <p className="text-left text-[13px] leading-snug text-marfim/70">
        Leitura guiada por <b className="text-marfim">{especialista.nome || 'nossa especialista'}</b>,<br />
        da Casa dos Números
      </p>
    </div>
  );
}

export function Retrato({ className = '' }: { className?: string }) {
  return especialista.foto ? (
    <span className={`relative block overflow-hidden rounded-full ring-2 ring-ouro/70 ${className}`}>
      <Image src={especialista.foto} alt={especialista.nome || 'Especialista da Casa dos Números'} fill sizes="120px" className="object-cover" />
    </span>
  ) : (
    <Selo className={`rounded-full ring-2 ring-ouro/50 ${className}`} />
  );
}

function TelaCena({ area, onEscolher }: { area: Area; onEscolher: (i: number) => void }) {
  return (
    <Escolha
      rotulo={AREAS[area].titulo}
      titulo="Qual dessas situações mais parece com o que você vive hoje?"
      opcoes={CENAS[area].map((c) => `“${c.texto}”`)}
      onEscolher={onEscolher}
      serif
    />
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

function Micro({ area, cena, onSeguir }: { area: Area; cena: number; onSeguir: () => void }) {
  const c = CENAS[area][cena];
  const pronto = useDepois(1600);
  return (
    <section className="cascata pt-6 text-center">
      <p className="rotulo">Uma primeira observação</p>
      <div className="vidro moldura relative mt-5 px-6 py-8">
        <Estrela className="mx-auto h-5 w-5 text-ouro" />
        <p className="mt-4 font-serif text-[20px] italic leading-snug text-marfim/90">“{c.texto}”</p>
        <div className="mx-auto my-5 h-px w-16 bg-ouro/40" />
        <p className="text-[17px] leading-[1.7] text-marfim/85">{gen(c.micro)}</p>
      </div>
      <p className={`mt-8 font-serif text-[19px] text-ouro-claro transition duration-700 ${pronto ? 'opacity-100' : 'opacity-0'}`}>Agora vamos olhar para uma informação que vem da sua data de nascimento.</p>
      <button type="button" onClick={onSeguir} className={`btn-ouro mt-6 transition duration-700 ${pronto ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        Continuar
      </button>
    </section>
  );
}

function TelaGenero({ onEscolher }: { onEscolher: (g: Genero) => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Para a sua leitura</p>
      <h1 className="titulo mt-3">Como devemos nos referir a você?</h1>
      <p className="texto mt-2">Isso só ajusta a forma de tratamento no texto da sua leitura.</p>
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

/** Data em quatro toques: mês → dia → década → ano. A data se forma no alto e a idade aparece sozinha. */
function TelaData({ g, inicial, onPronto }: { g?: Genero; inicial: Parcial; onPronto: (d: Data) => void }) {
  const [mes, setMes] = useState<number | undefined>(inicial.mes);
  const [dia, setDia] = useState<number | undefined>(inicial.dia);
  const [decada, setDecada] = useState<number | undefined>(inicial.ano ? Math.floor(inicial.ano / 10) * 10 : undefined);
  const [ano, setAno] = useState<number | undefined>(inicial.ano);
  const etapa = !mes ? 0 : !dia ? 1 : !decada ? 2 : !ano ? 3 : 4;
  const hoje = new Date();
  const anoMax = hoje.getFullYear() - 14;
  const diasNoMes = mes ? new Date(2000, mes, 0).getDate() : 31;
  const d = { dia, mes, ano };
  const valida = dataValida(d);
  const erroBissexto = ano && mes === 2 && dia === 29 && !valida;

  const titulos = ['Em que mês você nasceu?', 'Em que dia?', 'Em que década?', 'E o ano?'];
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
    setDecada(undefined);
    setAno(undefined);
  };
  const voltarMes = () => {
    setMes(undefined);
    voltarDia();
  };
  const voltarAno = () => {
    setDecada(undefined);
    setAno(undefined);
  };

  return (
    <section className="pt-4 text-center">
      <p className="rotulo">Sua data de nascimento</p>
      <div className="mt-5 flex items-center justify-center gap-2">
        {casaData(dia, etapa === 1, voltarDia)}
        <span className="font-serif text-[26px] text-ouro/50">/</span>
        {casaData(mes, etapa === 0, voltarMes)}
        <span className="font-serif text-[26px] text-ouro/50">/</span>
        {casaData(ano, etapa >= 2 && etapa < 4, voltarAno, true)}
      </div>
      <p className={`mt-3 h-5 text-[14px] text-ouro-claro transition ${valida ? 'opacity-100' : 'opacity-0'}`}>{valida ? `${idade(d as Data)} anos` : ''}</p>

      {etapa < 4 && (
        <div key={etapa} className="tela-entra">
          <h1 className="titulo mt-4 text-[26px]">{titulos[etapa]}</h1>
          {etapa === 0 && (
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {MESES.map((m, i) => (
                <button key={m} type="button" className="opcao justify-center py-3.5 text-[15px] font-medium text-marfim" onClick={() => setMes(i + 1)}>
                  {m}
                </button>
              ))}
            </div>
          )}
          {etapa === 1 && (
            <div className="mt-6 grid grid-cols-7 gap-2">
              {Array.from({ length: diasNoMes }, (_, i) => i + 1).map((v) => (
                <button key={v} type="button" className="opcao aspect-square justify-center p-0 font-serif text-[18px] text-marfim" onClick={() => setDia(v)}>
                  {v}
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
                <Sparkles size={18} /> Revelar meu primeiro número
              </button>
            </>
          )}
        </div>
      )}
      <p className="mt-8 text-[12px] text-marfim/40">{gen('Usamos a data só para calcular o seu mapa.', g)}</p>
    </section>
  );
}

function Caminho({ data, area, g, onSeguir }: { data: Data; area: Area; g?: Genero; onSeguir: () => void }) {
  const conta = useMemo(() => caminhoDeVida(data), [data]);
  const [fim, setFim] = useState(false);
  const N = num(conta.numero);
  return (
    <section className="pt-4 text-center">
      <p className="rotulo">Sua primeira descoberta</p>
      <h1 className="titulo mt-3 text-[26px]">Todos os algarismos da sua data, somados</h1>
      <div className="vidro mt-6 px-4 py-6">
        <ContaAnimada conta={conta} rotulos={false} ritmo={170} onFim={() => setTimeout(() => setFim(true), 500)} />
      </div>
      <div className={`transition duration-1000 ${fim ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
        <p className="mt-7 font-serif text-[26px] text-marfim">
          Seu Caminho de Vida é <span className="ouro-texto">{conta.numero}</span>.
        </p>
        <p className="mt-1 text-[14px] uppercase tracking-[.2em] text-ouro/80">{N.tema}</p>
        <div className="papel mt-6 px-6 py-6 text-left">
          <p className="text-[16.5px] leading-[1.7] text-ameixa/85">{gen(N.revelacao, g)}</p>
          <p className="mt-3 text-[16.5px] leading-[1.7] text-ameixa/85">{gen(N.area[area], g)}</p>
        </div>
        <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
          Continuar
        </button>
      </div>
    </section>
  );
}

function Anitta({ onSeguir }: { onSeguir: () => void }) {
  const [com2, setCom2] = useState(false);
  const [pele, setPele] = useState(false);
  const nome = com2 ? 'ANITTA' : 'ANITA';
  const conta = expressao(nome);
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Uma demonstração</p>
      <h1 className="titulo mt-3">
        O que muda entre <span className="italic">Anita</span> e <span className="ouro-texto italic">Anitta</span>?
      </h1>
      <div className="relative mx-auto mt-6 w-56">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-ouro/60 shadow-ouro">
          <Image src={famosos.anitta.foto} alt="Anitta" fill sizes="224px" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ameixa-fundo/80 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-0 right-0 font-serif text-[22px] text-marfim">{com2 ? 'Anitta' : 'Anita'}</p>
        </div>
        {famosos.anitta.credito && <p className="mt-1 text-[10px] text-marfim/35">Foto: {famosos.anitta.credito}</p>}
      </div>
      <p className="texto mt-5">
        Larissa contou que escolheu o nome artístico inspirada na personagem de <i>Presença de Anita</i> e acrescentou o segundo T. Toque nessa letra para ver o que ela muda na conta.
      </p>

      <div className="vidro mt-6 px-4 py-6">
        <div className="flex items-end justify-center gap-2">
          {letrasDe(nome).map((l, i) => {
            const novo = com2 && i === 4;
            return (
              <span key={`${nome}-${i}`} className={`flex flex-col items-center ${novo ? 'animate-pop' : ''}`}>
                <span className={`font-serif text-[34px] leading-none ${novo ? 'acesa' : 'text-marfim'}`}>{l}</span>
                <span className={`mt-1.5 flex h-7 w-7 items-center justify-center rounded-full border text-[13px] ${novo ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/40 text-ouro'}`}>{valor(l)}</span>
              </span>
            );
          })}
        </div>
        {!com2 ? (
          <button type="button" onClick={() => setCom2(true)} className="relative mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-ouro bg-ameixa font-serif text-[30px] text-ouro-brilho shadow-brilho animate-pulsa" aria-label="Acrescentar o segundo T">
            +T
          </button>
        ) : null}
        <div className="mt-5 grid grid-cols-2 gap-3 text-[15px]">
          <div className={`rounded-2xl border px-3 py-3 transition ${com2 ? 'border-white/10 opacity-50' : 'border-ouro/50'}`}>
            <p className="font-serif text-[18px]">ANITA</p>
            <p className="text-marfim/70">1 + 5 + 9 + 2 + 1</p>
            <p className="mt-1 font-serif text-[20px] text-ouro-claro">18 → 9</p>
          </div>
          <div className={`relative rounded-2xl border px-3 py-3 transition duration-700 ${com2 ? 'border-ouro bg-ouro/10 shadow-brilho' : 'border-white/10 opacity-40'}`}>
            <p className="font-serif text-[18px]">ANITTA</p>
            <p className="text-marfim/70">1 + 5 + 9 + 2 + 2 + 1</p>
            <p className="mt-1 font-serif text-[20px] text-ouro-claro">{com2 ? `${conta.total} → ${conta.numero}` : '?'}</p>
            {com2 && <Faiscas n={14} />}
          </div>
        </div>
      </div>

      {com2 && (
        <div className="tela-entra">
          <p className="mt-6 text-[17px] leading-relaxed text-marfim/90">
            Uma letra a mais e o número muda de <b className="text-ouro-claro">9</b> para <b className="text-ouro-claro">2</b>. Você acabou de ver por que pedimos que o nome seja escrito letra por letra. Agora vamos fazer essa leitura com o seu.
          </p>

          <button type="button" onClick={() => setPele((v) => !v)} className="vidro mt-6 flex w-full items-center gap-4 px-4 py-4 text-left">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-ouro/50">
              <Image src={famosos.pele.foto} alt="Pelé" fill sizes="64px" className="object-cover" />
            </span>
            <span>
              <span className="rotulo !tracking-[.18em]">Outro exemplo</span>
              <span className="mt-1 block font-serif text-[18px] leading-snug text-marfim">E quando o nome famoso nasce de um apelido?</span>
            </span>
          </button>
          {pele && (
            <div className="papel tela-entra mt-3 px-5 py-5 text-left">
              <p className="text-[15.5px] leading-[1.7] text-ameixa/85">
                Edson Arantes do Nascimento ficou conhecido no mundo inteiro como <b>Pelé</b>, um apelido de infância. Na conta, <b>PELÉ</b> soma 7 + 5 + 3 + 5 = <b>20 → 2</b>. O nome de nascimento chega ao <b>6</b> (96 → 15 → 6).
              </p>
              <p className="mt-2 text-[15.5px] leading-[1.7] text-ameixa/85">
                Curiosidade: a data dele, 23/10/1940, também chega ao <b>2</b>. O apelido que o mundo conheceu repete o número do Caminho de Vida. Nome de nascimento e nome de uso contam partes diferentes de uma mesma história.
              </p>
              {famosos.pele.credito && <p className="mt-2 text-[10px] text-ameixa/40">Foto: {famosos.pele.credito}</p>}
            </div>
          )}
          <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
            Fazer a leitura com o meu nome
          </button>
        </div>
      )}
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
      <h1 className="titulo mt-3">Veja o desenho que as letras do seu nome formam</h1>
      <p className="texto mt-3">Escreva seu nome completo de nascimento, com os sobrenomes. Você vai descobrir o número das suas vogais e acompanhar o triângulo do seu primeiro nome.</p>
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
        <p className="mt-1 text-[12.5px] text-marfim/45">Como está na certidão. Sem abreviar. Acentos não mudam a conta.</p>
        <button type="submit" disabled={!ok} className="btn-ouro mt-6">
          <Sparkles size={18} /> Formar meu triângulo
        </button>
      </form>
    </section>
  );
}

function Vogais({ nome, g, onSeguir }: { nome: string; g?: Genero; onSeguir: () => void }) {
  const mot = useMemo(() => motivacao(nome), [nome]);
  const prim = primeiroNome(nome);
  const tri = useMemo(() => triangulo(prim), [prim]);
  const [fase, setFase] = useState(0); // 0 vogais acendendo, 1 conta, 2 triângulo, 3 fim
  const primeiro = nome.trim().split(/\s+/)[0];
  useEffect(() => {
    const t = setTimeout(() => setFase(1), 400 + mot.partes.length * 260 + 600);
    return () => clearTimeout(t);
  }, [mot.partes.length]);
  const M = num(mot.numero);
  return (
    <section className="pt-4 text-center">
      <p className="rotulo">Momento 1 · As vogais</p>
      <div className="vidro mt-5 px-4 py-6">
        <NomeVogais nome={nome} ativo />
        {fase >= 1 && (
          <div className="mt-5">
            <p className="text-[14px] text-marfim/70">{mot.partes.map((p) => p.rotulo).join(' · ')}</p>
            <ContaAnimada conta={mot} ritmo={110} tamanho="m" onFim={() => setTimeout(() => setFase(2), 900)} />
          </div>
        )}
      </div>
      {fase >= 2 && (
        <div className="tela-entra">
          <p className="mt-5 text-[16px] leading-relaxed text-marfim/85">
            Na convenção que usamos, as vogais formam o número de <b className="text-ouro-claro">Motivação</b>, associado ao que move a pessoa interiormente.
          </p>
          <p className="rotulo mt-8">Momento 2 · O triângulo de {primeiro}</p>
          <p className="mt-2 text-[14px] text-marfim/60">
            {tri.linhas[0].length > 1 ? (
              <>
                Cada casa nasce da soma das duas de cima: {tri.linhas[0][0]} + {tri.linhas[0][1]} = {tri.linhas[0][0] + tri.linhas[0][1]}
                {tri.linhas[0][0] + tri.linhas[0][1] > 9 ? ` → ${tri.linhas[1][0]}` : ''}. Toque nas casas para conferir.
              </>
            ) : (
              'Toque nas casas para conferir.'
            )}
          </p>
          <div className="vidro mt-4 overflow-x-auto px-2 py-6">
            <Triangulo letras={tri.letras} linhas={tri.linhas} onFim={() => setTimeout(() => setFase(3), 400)} />
          </div>
        </div>
      )}
      {fase >= 3 && (
        <div className="tela-entra">
          <div className="papel mt-6 px-6 py-6 text-left">
            <p className="text-[16.5px] leading-[1.7] text-ameixa/85">
              <b>{primeiro}</b>, nas suas vogais apareceu o <b>{mot.numero}</b>, ligado à {M.tema.toLowerCase()}. Uma pergunta para observar esse tema: {gen(M.perguntaVogais, g)}
            </p>
            <p className="mt-3 text-[13.5px] text-ameixa/55">Não precisa responder agora. Só repare.</p>
          </div>
          <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
            Continuar
          </button>
        </div>
      )}
    </section>
  );
}

function Especialista({ onSeguir }: { onSeguir: () => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="rotulo">Por que o meu mapa tem vários números?</p>
      <div className="relative mx-auto mt-6 h-32 w-32">
        <div className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(242,221,174,.3),transparent_70%)] animate-pulsa" />
        <Retrato className="relative h-32 w-32" />
      </div>
      <blockquote className="mt-6">
        <p className="font-serif text-[27px] leading-tight text-marfim">“O lugar em que o número aparece muda a leitura.”</p>
        <p className="texto mt-4 text-left">
          “Uma parte do mapa fala daquilo que move você por dentro. Outra fala da maneira como você pode se apresentar aos outros. É possível, por exemplo, sentir muita vontade de se expressar e, por fora, passar uma impressão reservada. Por isso eu leio o conjunto. É no encontro entre os números que surgem algumas das perguntas mais interessantes.”
        </p>
      </blockquote>
      <p className="mt-5 font-serif text-[18px] text-ouro-claro">{especialista.nome || 'Especialista da Casa dos Números'}</p>
      <p className="text-[13px] text-marfim/55">{especialista.funcao}</p>
      <div className="vidro mt-7 grid grid-cols-2 gap-px overflow-hidden text-left">
        {[
          ['Caminho de Vida', 'vem da data'],
          ['Expressão', 'vem de todas as letras'],
          ['Motivação', 'vem das vogais'],
          ['Personalidade', 'vem das consoantes'],
        ].map(([a, b]) => (
          <div key={a} className="bg-ameixa/40 px-4 py-3">
            <p className="font-serif text-[16px] text-marfim">{a}</p>
            <p className="text-[12.5px] text-marfim/55">{b}</p>
          </div>
        ))}
      </div>
      <button type="button" className="btn-ouro mt-7" onClick={onSeguir}>
        Continuar minha leitura
      </button>
    </section>
  );
}

function Prova({ frase, onSeguir }: { frase: string; onSeguir: () => void }) {
  return (
    <section className="cascata pt-4 text-center">
      <p className="text-[16px] leading-relaxed text-marfim/85">
        Você escolheu <b className="text-ouro-claro">{frase}</b>. Guardamos isso para a parte prática da sua leitura.
      </p>
      <div className="filete mt-7">
        <Estrela className="h-3 w-3" />
      </div>
      <h1 className="titulo mt-5">“O trecho do mapa que ficou comigo.”</h1>
      <Amostra />
      <button type="button" className="btn-ouro mt-8" onClick={onSeguir}>
        <Sparkles size={18} /> Abrir minha leitura pessoal
      </button>
    </section>
  );
}

/** Página real de exemplo do mapa (identificada como amostra) enquanto os depoimentos reais são reunidos. */
export function Amostra() {
  return (
    <div className="relative mx-auto mt-7 max-w-[360px] rotate-[-1.2deg]">
      <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-ouro px-3 py-1 text-[11px] font-bold uppercase tracking-[.18em] text-ameixa shadow-brilho">Página de amostra</span>
      <div className="papel overflow-hidden px-6 pb-6 pt-7 text-left">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-uva">Leitura integrada</span>
          <Selo className="h-7 w-7" />
        </div>
        <p className="mt-3 font-serif text-[22px] leading-tight text-ameixa">Por dentro e por fora</p>
        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-ameixa px-3 py-1 font-serif text-[14px] text-ouro-claro">3 · Motivação</span>
          <span className="rounded-full bg-malva px-3 py-1 font-serif text-[14px] text-ameixa">8 · Personalidade</span>
        </div>
        <p className="mt-3 text-[13.5px] leading-[1.65] text-ameixa/80">
          Na Motivação, o 3 traz a vontade de expressar o que sente e pensa. Na Personalidade, o 8 convida a observar a impressão de firmeza. Em certos momentos, os outros podem ver alguém que já está decidida enquanto, por dentro, você ainda está procurando as palavras.
        </p>
        <p className="mt-3 rounded-xl bg-malva/70 px-3 py-2 text-[13px] italic text-ameixa/85">Em qual desses lugares você mais se reconhece: numa conversa próxima, numa escolha pessoal ou no trabalho?</p>
        <p className="mt-3 text-[10.5px] text-uva">Exemplo: Marina Silva, 05/04/1990</p>
      </div>
    </div>
  );
}

const ETAPAS_ANALISE = ['Somando os algarismos da sua data', 'Separando vogais e consoantes', 'Calculando Expressão e Personalidade', 'Formando o triângulo do seu nome', 'Cruzando os números com as suas respostas', 'Escrevendo a sua leitura'];

function Analise({ r, onFim }: { r: Respostas; onFim: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= ETAPAS_ANALISE.length) {
      const t = setTimeout(onFim, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI((v) => v + 1), 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  const primeiro = r.nome.trim().split(/\s+/)[0];
  const ls = letrasDe(r.nome);
  return (
    <section className="flex min-h-[85dvh] flex-col items-center justify-center text-center">
      <div className="relative h-64 w-64">
        <svg viewBox="0 0 200 200" className="absolute inset-0 animate-gira">
          {ls.slice(0, 24).map((l, k, arr) => {
            const a = (k / arr.length) * Math.PI * 2;
            return (
              <text key={k} x={100 + Math.cos(a) * 88} y={100 + Math.sin(a) * 88 + 4} textAnchor="middle" fontSize="11" fill="#D9B678" opacity=".8" fontFamily="var(--font-serif)">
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
      <p className="rotulo mt-8">Preparando a leitura de {primeiro}</p>
      <ul className="mt-5 space-y-2 text-left">
        {ETAPAS_ANALISE.map((e, k) => (
          <li key={e} className={`flex items-center gap-3 text-[15px] transition duration-500 ${k < i ? 'text-marfim/85' : k === i ? 'text-ouro-claro' : 'text-marfim/25'}`}>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${k < i ? 'border-ouro bg-ouro text-ameixa' : 'border-ouro/40'}`}>{k < i ? '✓' : ''}</span>
            {e}
            {k === i && <span className="animate-pulse">…</span>}
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 text-[12px] text-marfim/40">
        <Lock size={12} /> Seus dados ficam só neste aparelho até a compra.
      </p>
    </section>
  );
}

export { NumeroRevelado };
