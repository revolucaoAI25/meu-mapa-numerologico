// Diagnóstico visual da prévia: arquétipo, dom, travas, números ausentes (lições) e planos de expressão.
// Mesma convenção de src/lib/numerologia.ts. Textos curtos, para ler em segundos.
import { anoPessoal, calcularMapa, letras, sequencias, triangulo, valor, type Mapa } from './numerologia';
import { num, ANOS, type Area } from './numeros';
import { CENAS, CONSEQUENCIA_FRASE, gen, type Genero, type Respostas } from './quiz';

const ARQ: Record<number, [string, string]> = {
  1: ['O Pioneiro', 'A Pioneira'],
  2: ['O Diplomata', 'A Diplomata'],
  3: ['O Comunicador', 'A Comunicadora'],
  4: ['O Construtor', 'A Construtora'],
  5: ['O Desbravador', 'A Desbravadora'],
  6: ['O Guardião', 'A Guardiã'],
  7: ['O Sábio', 'A Sábia'],
  8: ['O Realizador', 'A Realizadora'],
  9: ['O Humanitário', 'A Humanitária'],
  11: ['O Visionário', 'A Visionária'],
  22: ['O Mestre Construtor', 'A Mestra Construtora'],
  33: ['O Mestre do Cuidado', 'A Mestra do Cuidado'],
};
export const arquetipo = (n: number, g?: Genero) => ARQ[n][g === 'f' ? 1 : 0];

/** Alma (Motivação) em uma palavra, para "com alma de …". */
const ALMA: Record<number, [string, string]> = {
  1: ['líder', 'líder'],
  2: ['conciliador', 'conciliadora'],
  3: ['artista', 'artista'],
  4: ['estrategista', 'estrategista'],
  5: ['aventureiro', 'aventureira'],
  6: ['cuidador', 'cuidadora'],
  7: ['pesquisador', 'pesquisadora'],
  8: ['empreendedor', 'empreendedora'],
  9: ['idealista', 'idealista'],
  11: ['intuitivo', 'intuitiva'],
  22: ['visionário prático', 'visionária prática'],
  33: ['mestre', 'mestra'],
};
export const alma = (n: number, g?: Genero) => ALMA[n][g === 'f' ? 1 : 0];

/** O dom do Caminho de Vida, em uma linha. */
export const DOM: Record<number, string> = {
  1: 'Abrir caminhos onde ninguém começou',
  2: 'Unir pessoas e fechar acordos',
  3: 'Transformar ideias em palavras que encantam',
  4: 'Construir com método o que dura',
  5: 'Se reinventar quando tudo muda',
  6: 'Criar harmonia e cuidar do que importa',
  7: 'Enxergar o que os outros não veem',
  8: 'Transformar esforço em resultado',
  9: 'Inspirar pessoas e fechar ciclos',
  11: 'Uma intuição que antecipa caminhos',
  22: 'Tirar grandes projetos do papel',
  33: 'Ensinar e acolher com generosidade',
};

/** A trava do Caminho (o excesso do próprio dom). */
export const TRAVA: Record<number, { titulo: string; texto: string }> = {
  1: { titulo: 'Querer resolver tudo sozinh{o|a}', texto: 'O mesmo impulso que abre caminhos faz você carregar o que poderia dividir.' },
  2: { titulo: 'Adiar decisões para não desagradar', texto: 'Você enxerga todos os lados e, às vezes, esquece de escolher o seu.' },
  3: { titulo: 'Começar muito e concluir pouco', texto: 'Ideias sobram. O que falta é um fio que leve uma delas até o fim.' },
  4: { titulo: 'Esperar a hora perfeita', texto: 'O cuidado com a base pode virar rigidez e atrasar o primeiro passo.' },
  5: { titulo: 'Trocar de rota antes da colheita', texto: 'A vontade de mudar chega antes do resultado aparecer.' },
  6: { titulo: 'Cuidar de todos e se deixar por último', texto: 'Seu tempo e seu dinheiro vão primeiro para os outros.' },
  7: { titulo: 'Pensar demais e agir de menos', texto: 'Sempre parece faltar uma informação antes de começar.' },
  8: { titulo: 'Cobrança alta e medo de perder', texto: 'A exigência que gera resultado também tira o prazer da conquista.' },
  9: { titulo: 'Doar muito e receber pouco', texto: 'Você dá valor a todos, menos ao próprio trabalho.' },
  11: { titulo: 'Sentir tudo antes de acontecer', texto: 'A intuição forte vira ansiedade quando não tem onde pousar.' },
  22: { titulo: 'Carregar o mundo nas costas', texto: 'A visão é grande e o peso, solitário.' },
  33: { titulo: 'Esquecer de si cuidando dos outros', texto: 'Quem acolhe todo mundo raramente pede colo.' },
};

/** Números ausentes no nome (lições). */
export const LICAO: Record<number, { titulo: string; texto: string }> = {
  1: { titulo: 'Autoconfiança', texto: 'Dificuldade de se colocar em primeiro lugar e cobrar o que vale.' },
  2: { titulo: 'Cooperação', texto: 'Tendência a fazer tudo sozinh{o|a} e a perder a paciência com os outros.' },
  3: { titulo: 'Expressão', texto: 'O que você sente e sabe nem sempre chega às palavras.' },
  4: { titulo: 'Constância', texto: 'Planos que começam fortes e perdem o ritmo no meio.' },
  5: { titulo: 'Mudança', texto: 'Apego ao conhecido, mesmo quando ele já não serve.' },
  6: { titulo: 'Equilíbrio afetivo', texto: 'Dificuldade de pedir ajuda e aceitar cuidado.' },
  7: { titulo: 'Confiança interior', texto: 'Pouco espaço para ouvir a própria intuição.' },
  8: { titulo: 'Dinheiro e poder', texto: 'Relação travada com dinheiro: cobrar, receber e guardar.' },
  9: { titulo: 'Desapego', texto: 'Dificuldade de encerrar ciclos e abrir espaço para o novo.' },
};

/** Planos de expressão (agrupamento clássico dos valores das letras). */
export const PLANOS = [
  { id: 'fisico', nome: 'Físico', numeros: [4, 5], forte: 'ação concreta e mão na massa', fraco: 'transformar planos em rotina' },
  { id: 'mental', nome: 'Mental', numeros: [1, 8], forte: 'decisão, lógica e estratégia', fraco: 'se posicionar e negociar' },
  { id: 'emocional', nome: 'Emocional', numeros: [2, 3, 6], forte: 'sensibilidade e vínculos', fraco: 'expressar o que sente' },
  { id: 'intuitivo', nome: 'Intuitivo', numeros: [7, 9], forte: 'intuição e visão ampla', fraco: 'confiar no próprio sentir' },
] as const;


/** Sequências de três ou mais números iguais no triângulo do nome (leitura de bloqueio). */
export const SEQUENCIA: Record<number, { titulo: string; texto: string }> = {
  1: { titulo: 'Esperar aprovação para agir', texto: 'Você sabe o que quer, mas espera alguém validar antes de dar o passo.' },
  2: { titulo: 'Medo de desagradar', texto: 'Pedidos, cobranças e acordos travam para não criar atrito.' },
  3: { titulo: 'Energia espalhada', texto: 'Muitas frentes abertas ao mesmo tempo, e pouco chega ao fim.' },
  4: { titulo: 'Esforço sem retorno', texto: 'Trabalho pesado que não vira ganho do mesmo tamanho.' },
  5: { titulo: 'Instabilidade', texto: 'Mudanças bruscas interrompem justamente o que estava dando certo.' },
  6: { titulo: 'Carregar o peso dos outros', texto: 'Problemas da família e de quem está perto, inclusive os financeiros, acabam no seu colo.' },
  7: { titulo: 'Carregar tudo em silêncio', texto: 'Dificuldade de pedir ajuda; você resolve sozinh{o|a} e se isola.' },
  8: { titulo: 'Dinheiro que vem e vai', texto: 'O ganho chega, mas não se fixa: entra e logo sai.' },
  9: { titulo: 'Ciclos que não fecham', texto: 'Perdas e recomeços que se repetem antes da colheita.' },
};

/** Excesso do número dominante (quando o nome tem todos os números). */
const EXCESSO: Record<number, string> = {
  1: 'Excesso de 1: a independência vira solidão na hora de decidir.',
  2: 'Excesso de 2: sensibilidade demais à opinião alheia.',
  3: 'Excesso de 3: muitas ideias, pouco foco para concluir.',
  4: 'Excesso de 4: rigidez e trabalho demais para o resultado que volta.',
  5: 'Excesso de 5: inquietação que troca de caminho antes da colheita.',
  6: 'Excesso de 6: responsabilidade pelos outros acima de você.',
  7: 'Excesso de 7: análise demais e ação de menos.',
  8: 'Excesso de 8: cobrança alta e tensão constante com dinheiro.',
  9: 'Excesso de 9: doação demais e pouco retorno.',
};

/** O que o Ano Pessoal pede e o risco de atravessá-lo com os bloqueios. */
export const JANELA: Record<number, string> = {
  1: 'Ano de plantio: o que você começa agora dá o tom dos próximos 9 anos. Começar travad{o|a} é repetir o ciclo anterior.',
  2: 'Ano de parcerias e acordos. Bloqueios de valor fazem você aceitar menos do que merece justamente agora.',
  3: 'Ano de se mostrar. Se a expressão está travada, as portas deste ano passam sem você.',
  4: 'Ano de construir bases. Esforço sem direção vira cansaço, não patrimônio.',
  5: 'Ano de mudanças. Sem clareza, a mudança acontece com você, e não por escolha sua.',
  6: 'Ano de responsabilidades. O risco é carregar o peso de todos e de novo ficar por último.',
  7: 'Ano de pausa e revisão: o melhor momento para entender os seus bloqueios antes do próximo ciclo.',
  8: 'Ano de colheita financeira. Com o dinheiro travado, a colheita escapa entre os dedos.',
  9: 'Ano de encerramento. O que você não fechar agora segue com você para o próximo ciclo.',
};

/** Qual lição pesa mais em cada área (ordem de prioridade). */
const PRIORIDADE: Record<Area, number[]> = {
  dinheiro: [8, 4, 1, 5, 6, 2, 3, 7, 9],
  reconhecimento: [1, 8, 3, 2, 4, 6, 5, 7, 9],
  projetos: [4, 1, 5, 8, 3, 7, 2, 6, 9],
  recomeco: [5, 9, 1, 7, 4, 8, 3, 2, 6],
};

export type Diagnostico = {
  primeiro: string;
  mapa: Mapa;
  arquetipo: string;
  alma: string;
  dom: string;
  palavras: string[];
  trava: { titulo: string; texto: string };
  contagem: number[]; // índice 1..9
  ausentes: number[];
  licoes: { n: number; titulo: string; texto: string }[];
  dominante: number;
  planos: { nome: string; pct: number; forte: string; fraco: string }[];
  planoForte: string;
  planoFraco: string;
  ano: { n: number; tema: string };
  cena: string;
  pesa: string;
  /** Frase-ponte do momento da pessoa com a trava principal. */
  ponte: string;
  triangulo: { letras: string[]; linhas: number[][] };
  sequencias: { numero: number; linha: number; inicio: number; tamanho: number }[];
  bloqueios: Bloqueio[];
  janela: string;
};

export type Bloqueio = {
  tipo: 'ausente' | 'sequencia' | 'caminho' | 'tensao' | 'excesso';
  n: number;
  /** Como o número aparece no visual: "8", "444", "3 × 8". */
  marca: string;
  origem: string;
  titulo: string;
  texto: string;
};

export function diagnosticar(r: Respostas, anoRef = new Date().getFullYear()): Diagnostico {
  const g = r.genero;
  const m = calcularMapa(r.nome, { dia: r.dia, mes: r.mes, ano: r.ano }, anoRef);
  const C = num(m.caminho.numero);
  const vals = letras(r.nome).map(valor).filter(Boolean);
  const contagem = Array.from({ length: 10 }, (_, i) => vals.filter((v) => v === i).length);
  const ausentes = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !contagem[n]);
  const ordem = PRIORIDADE[r.area];
  const licoes = [...ausentes].sort((a, b) => ordem.indexOf(a) - ordem.indexOf(b)).map((n) => ({ n, titulo: LICAO[n].titulo, texto: gen(LICAO[n].texto, g) }));
  const dominante = [1, 2, 3, 4, 5, 6, 7, 8, 9].reduce((a, b) => (contagem[b] > contagem[a] ? b : a), 1);
  const total = vals.length || 1;
  const planos = PLANOS.map((p) => ({ nome: p.nome, pct: Math.round((p.numeros.reduce((s, n) => s + contagem[n], 0) / total) * 100), forte: p.forte, fraco: p.fraco }));
  const ordenados = [...planos].sort((a, b) => b.pct - a.pct);
  const trava = { titulo: gen(TRAVA[C.n].titulo, g), texto: gen(TRAVA[C.n].texto, g) };
  const primeiro = (r.nome.trim().split(/\s+/)[0] || '').replace(/^./, (c) => c.toUpperCase());
  const cena = CENAS[r.area][r.cena]?.texto ?? '';
  const pesa = gen(CONSEQUENCIA_FRASE[r.area][r.consequencia] ?? '', g);
  const principal = licoes[0];
  const ponte = principal
    ? `Não é falta de esforço. O seu nome não tem o ${principal.n}, e a lição do ${principal.n} é ${principal.titulo.toLowerCase()}.`
    : `Seu nome tem todos os números de 1 a 9. A trava não vem de uma falta: vem do excesso do ${dominante}, que aparece ${contagem[dominante]} vezes.`;
  const tri = triangulo(r.nome);
  const seqs = sequencias(tri.linhas);
  const seqNums = [...new Set(seqs.map((q) => q.numero))].sort((a, b) => ordem.indexOf(a) - ordem.indexOf(b));
  const M = num(m.motivacao.numero);
  const P = num(m.personalidade.numero);
  const cand: (Bloqueio | null)[] = [
    licoes[0] ? { tipo: 'ausente', n: licoes[0].n, marca: String(licoes[0].n), origem: `O ${licoes[0].n} não aparece no seu nome`, titulo: licoes[0].titulo, texto: licoes[0].texto } : null,
    seqNums[0]
      ? (() => {
          const q = seqs.find((x) => x.numero === seqNums[0])!;
          return { tipo: 'sequencia', n: q.numero, marca: String(q.numero).repeat(Math.min(q.tamanho, 4)), origem: 'Sequência no triângulo do nome completo', titulo: SEQUENCIA[q.numero].titulo, texto: gen(SEQUENCIA[q.numero].texto, g) } as Bloqueio;
        })()
      : null,
    { tipo: 'caminho', n: C.n, marca: String(C.n), origem: `O lado sombra do Caminho ${C.n}`, titulo: trava.titulo, texto: trava.texto },
    licoes[1] ? { tipo: 'ausente', n: licoes[1].n, marca: String(licoes[1].n), origem: `O ${licoes[1].n} também falta no seu nome`, titulo: licoes[1].titulo, texto: licoes[1].texto } : null,
    m.motivacao.numero !== m.personalidade.numero
      ? {
          tipo: 'tensao',
          n: m.motivacao.numero,
          marca: `${m.motivacao.numero}≠${m.personalidade.numero}`,
          origem: 'Vogais e consoantes em conflito',
          titulo: 'Quem você é × quem os outros veem',
          texto: gen(`Por dentro existe ${M.porDentro}. Por fora, você passa ${P.porFora}. E os outros respondem à imagem, não ao que você quer.`, g),
        }
      : null,
    !ausentes.length ? { tipo: 'excesso', n: dominante, marca: `${contagem[dominante]}×${dominante}`, origem: `O ${dominante} aparece ${contagem[dominante]} vezes`, titulo: `Excesso de ${dominante}`, texto: EXCESSO[dominante].replace(/^Excesso de \d: /, '').replace(/^./, (c) => c.toUpperCase()) } : null,
  ];
  const bloqueios = cand.filter((b): b is Bloqueio => !!b).slice(0, 4);
  const anoN = anoPessoal({ dia: r.dia, mes: r.mes, ano: r.ano }, anoRef).numero;
  return {
    triangulo: tri,
    sequencias: seqs,
    bloqueios,
    janela: gen(JANELA[anoN], g),
    primeiro,
    mapa: m,
    arquetipo: arquetipo(C.n, g),
    alma: alma(m.motivacao.numero, g),
    dom: DOM[C.n],
    palavras: [...C.palavras],
    trava,
    contagem,
    ausentes,
    licoes,
    dominante,
    planos,
    planoForte: ordenados[0].nome,
    planoFraco: ordenados[ordenados.length - 1].nome,
    ano: { n: anoPessoal({ dia: r.dia, mes: r.mes, ano: r.ano }, anoRef).numero, tema: ANOS[anoPessoal({ dia: r.dia, mes: r.mes, ano: r.ano }, anoRef).numero].tema },
    cena,
    pesa,
    ponte,
  };
}
