// Mapa de Compatibilidade (complemento): cruza o mapa da pessoa com o de outra pessoa (nome completo + data).
// Convenção: mesma tabela pitagórica do mapa; famílias de números concordantes 1-5-7, 2-4-8, 3-6-9.
import { calcularMapa, letras, normalizarNome, reduzir, valor, ANO_REF, type Data } from '@/lib/numerologia';
import { num, ANOS } from '@/lib/numeros';
import { LICAO } from '@/lib/diagnostico';

export type TipoRelacao = 'amor' | 'familia' | 'trabalho' | 'amizade';
export const TIPOS: Record<TipoRelacao, { rotulo: string; exemplo: string }> = {
  amor: { rotulo: 'Amor', exemplo: 'parceiro, parceira, crush' },
  familia: { rotulo: 'Família', exemplo: 'filho, mãe, pai, irmão' },
  trabalho: { rotulo: 'Trabalho', exemplo: 'sócio, chefe, cliente' },
  amizade: { rotulo: 'Amizade', exemplo: 'amiga, amigo' },
};

export type Pessoa = { nome: string; data: Data };
export type Encontro = { posicao: string; sobre: string; a: number; b: number; tipo: 'espelho' | 'harmonia' | 'desafio'; titulo: string; texto: string };
export type Compatibilidade = {
  a: { nome: string; primeiro: string; caminho: number; motivacao: number; expressao: number; ano: number; ausentes: number[] };
  b: { nome: string; primeiro: string; caminho: number; motivacao: number; expressao: number; ano: number; ausentes: number[] };
  tipo: TipoRelacao;
  sintonia: number;
  sintoniaRotulo: string;
  relacao: { n: number; nome: string; texto: string; risco: string; dinheiro: string };
  encontros: Encontro[];
  bTrazParaA: { n: number; titulo: string; texto: string }[];
  aTrazParaB: { n: number; titulo: string; texto: string }[];
  emComum: { n: number; titulo: string; texto: string }[];
  ano: { ref: number; texto: string };
  praticas: string[];
};

const FAMILIA: Record<number, { id: number; nome: string }> = {
  1: { id: 0, nome: 'independência e ideias' }, 5: { id: 0, nome: 'independência e ideias' }, 7: { id: 0, nome: 'independência e ideias' },
  2: { id: 1, nome: 'construção e segurança' }, 4: { id: 1, nome: 'construção e segurança' }, 8: { id: 1, nome: 'construção e segurança' },
  3: { id: 2, nome: 'afeto e expressão' }, 6: { id: 2, nome: 'afeto e expressão' }, 9: { id: 2, nome: 'afeto e expressão' },
};
const base = (n: number) => (n > 9 ? reduzir(n, false) : n);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const primeiroDe = (nome: string) => cap((nome.trim().split(/\s+/)[0] || '').toLowerCase());

function tipoPar(a: number, b: number): Encontro['tipo'] {
  const x = base(a), y = base(b);
  if (x === y) return 'espelho';
  return FAMILIA[x].id === FAMILIA[y].id ? 'harmonia' : 'desafio';
}

/** Número da relação: soma dos dois Caminhos de Vida. */
const RELACAO: Record<number, { nome: string; texto: string; risco: string; dinheiro: string; pratica: string }> = {
  1: { nome: 'Relação de iniciativa', texto: 'Juntos, vocês começam o que sozinhos ficariam adiando. Essa relação nasceu para tirar planos do papel.', risco: 'disputar quem decide e transformar toda conversa numa queda de braço', dinheiro: 'funciona melhor quando cada um tem uma parte do dinheiro sob a própria responsabilidade', pratica: 'Antes de uma decisão importante, cada um fala o que quer sem ser interrompido. Só depois vocês decidem.' },
  2: { nome: 'Relação de parceria', texto: 'É uma relação de cuidado e de apoio: um percebe quando o outro não está bem antes de qualquer palavra.', risco: 'engolir incômodos para não brigar, até que tudo explode de uma vez', dinheiro: 'precisa de combinados claros: quem paga o quê, e quanto cada um guarda', pratica: 'Combinem um momento por semana para falar do que está incomodando, antes que vire mágoa.' },
  3: { nome: 'Relação de alegria e conversa', texto: 'Há leveza e muita troca entre vocês. É o tipo de relação que faz rir e que deixa a vida mais colorida.', risco: 'muita conversa e pouca decisão: planos falados que nunca saem do lugar', dinheiro: 'tende a escapar em gastos por impulso e programas de última hora', pratica: 'Toda ideia boa que surgir numa conversa ganha data e responsável, por escrito.' },
  4: { nome: 'Relação de construção', texto: 'É uma relação que constrói: casa, patrimônio, rotina, um futuro com base firme.', risco: 'virar só obrigação, sem espaço para prazer e para surpresa', dinheiro: 'é o ponto forte: juntos vocês conseguem planejar, guardar e conquistar bens', pratica: 'Reservem um tempo do mês só para o que dá prazer aos dois, sem falar de contas.' },
  5: { nome: 'Relação de movimento', texto: 'Com vocês, nada fica parado. É uma relação de novidades, viagens, mudanças e liberdade.', risco: 'instabilidade: planos que mudam toda hora e acordos que não duram', dinheiro: 'entra e sai rápido: sem um plano fixo, a novidade come a reserva', pratica: 'Escolham um único plano para os próximos 90 dias e não troquem no meio do caminho.' },
  6: { nome: 'Relação de família e cuidado', texto: 'É uma relação de lar, de responsabilidade e de proteção. Vocês cuidam um do outro e de quem está por perto.', risco: 'um cuidar demais e o outro se acomodar, ou os dois carregarem problemas da família inteira', dinheiro: 'costuma ir primeiro para os outros: filhos, pais, parentes, e por último para vocês', pratica: 'Separem uma parte do dinheiro que é só de vocês dois, antes de ajudar qualquer outra pessoa.' },
  7: { nome: 'Relação de profundidade', texto: 'É uma relação de alma: conversas profundas, confiança e um entendimento que vai além das palavras.', risco: 'silêncio e distância: cada um se fecha no próprio mundo e o outro não sabe o que está acontecendo', dinheiro: 'pede estudo antes de agir: vocês ganham quando pesquisam juntos antes de gastar ou investir', pratica: 'Quando um se fechar, combinem uma frase simples para pedir espaço sem afastar o outro.' },
  8: { nome: 'Relação de conquista', texto: 'Juntos, vocês têm força para crescer de verdade: dinheiro, status, metas grandes.', risco: 'o dinheiro virar motivo de disputa ou de controle, e o afeto ficar em segundo plano', dinheiro: 'tem um potencial alto quando as metas são comuns e as decisões são divididas', pratica: 'Definam uma meta financeira dos dois para 2027 e acompanhem juntos todo mês.' },
  9: { nome: 'Relação de propósito', texto: 'É uma relação generosa, que transforma quem está em volta. Vocês se juntam para algo maior do que os dois.', risco: 'dar tudo para fora e esquecer de cuidar da própria relação', dinheiro: 'escapa em ajudas e favores: o coração aberto precisa de um limite', pratica: 'Antes de dizer "sim" a um pedido de ajuda, conversem os dois. O limite é de vocês.' },
  11: { nome: 'Relação de intuição (mestre 11)', texto: 'É uma ligação forte, quase espiritual. Vocês se sentem à distância e inspiram um ao outro.', risco: 'ansiedade e sensibilidade à flor da pele: qualquer coisa pequena vira uma tempestade', dinheiro: 'precisa de pé no chão: sonhos grandes pedem um plano simples', pratica: 'Quando a emoção subir, esperem um dia antes de decidir qualquer coisa importante.' },
  22: { nome: 'Relação de grandes obras (mestre 22)', texto: 'Juntos, vocês podem construir algo que dura gerações: um negócio, uma casa, um legado.', risco: 'peso demais: a cobrança por resultado sufoca a leveza', dinheiro: 'é terreno fértil para patrimônio, desde que o plano seja de longo prazo', pratica: 'Dividam o plano grande em etapas pequenas e comemorem cada uma.' },
  33: { nome: 'Relação de amor que cuida (mestre 33)', texto: 'É uma relação de entrega e de cura. Vocês despertam o melhor um no outro.', risco: 'sacrifício: um se anula pelo outro e cobra isso depois', dinheiro: 'precisa proteger o casal antes de proteger o mundo', pratica: 'Cada um diz, toda semana, uma coisa de que precisa. Pedir também é cuidar.' },
};

const POS = {
  caminho: { posicao: 'Caminho de Vida', sobre: 'a direção da vida' },
  motivacao: { posicao: 'Motivação', sobre: 'o que cada um deseja por dentro' },
  expressao: { posicao: 'Expressão', sobre: 'o jeito de agir e de falar' },
} as const;

function textoEncontro(p: keyof typeof POS, a: number, b: number, nA: string, nB: string): { tipo: Encontro['tipo']; titulo: string; texto: string } {
  const t = tipoPar(a, b), A = num(a), Bn = num(b);
  const fam = FAMILIA[base(a)].nome;
  if (p === 'caminho') {
    if (t === 'espelho') return { tipo: t, titulo: 'Mesma direção', texto: `Vocês dois têm o ${a} no Caminho de Vida: vieram para o mesmo tema, ${A.tema.toLowerCase()}. O entendimento é rápido, mas o ponto cego também é o mesmo: quando um trava, o outro costuma travar junto.` };
    if (t === 'harmonia') return { tipo: t, titulo: 'Caminhos que se entendem', texto: `O ${a} (${A.tema.toLowerCase()}) e o ${b} (${Bn.tema.toLowerCase()}) são da mesma família de números, a de ${fam}. Um entende o ritmo do outro sem precisar explicar muito.` };
    return { tipo: t, titulo: 'Caminhos que se completam', texto: `O ${a} (${A.tema.toLowerCase()}) e o ${b} (${Bn.tema.toLowerCase()}) puxam para lados diferentes. Há atrito quando cada um quer impor o próprio ritmo, e há força quando vocês dividem os papéis: a força de ${nA} está em ${A.palavras[0]}, a de ${nB}, em ${Bn.palavras[0]}.` };
  }
  if (p === 'motivacao') {
    if (t === 'espelho') return { tipo: t, titulo: 'O mesmo desejo', texto: `Por dentro, vocês querem a mesma coisa: ${A.porDentro}. Isso aproxima, desde que um não ache que o outro já sabe tudo sem precisar dizer.` };
    if (t === 'harmonia') return { tipo: t, titulo: 'Desejos parecidos', texto: `Por dentro, ${nA} tem ${A.porDentro}, e ${nB}, ${Bn.porDentro}. São vontades que conversam bem e se apoiam.` };
    return { tipo: t, titulo: 'Desejos diferentes', texto: `Por dentro, ${nA} tem ${A.porDentro}, e ${nB}, ${Bn.porDentro}. Quando isso não é dito, parece falta de interesse. Quando é dito, cada um aprende a dar ao outro o que ele realmente quer.` };
  }
  if (t === 'espelho') return { tipo: t, titulo: 'O mesmo jeito', texto: `Vocês agem de um jeito muito parecido: os dois têm o ${a}, ${A.tema.toLowerCase()}. É fácil trabalhar junto, e fácil também competir pelo mesmo lugar.` };
  if (t === 'harmonia') return { tipo: t, titulo: 'Jeitos que combinam', texto: `O jeito de ${nA} (${A.tema.toLowerCase()}) e o de ${nB} (${Bn.tema.toLowerCase()}) combinam. Na prática, as tarefas se dividem quase sozinhas.` };
  return { tipo: t, titulo: 'Jeitos opostos', texto: `${nA} age pelo ${a} (${A.tema.toLowerCase()}) e ${nB} pelo ${b} (${Bn.tema.toLowerCase()}). O que um faz por instinto o outro precisa de esforço para fazer, e é aí que mora a irritação e também o aprendizado.` };
}

/** O que observar e aprender quando o outro tem o número que falta no seu nome. */
const APRENDE: Record<number, string> = {
  1: 'Observe como essa pessoa decide e se coloca em primeiro lugar sem pedir licença.',
  2: 'Observe como essa pessoa negocia, escuta e consegue apoio sem fazer tudo sozinha.',
  3: 'Observe como essa pessoa fala do que sente e transforma ideias em palavras.',
  4: 'Observe como essa pessoa mantém uma rotina e termina o que começa.',
  5: 'Observe como essa pessoa muda de rota sem medo quando algo não serve mais.',
  6: 'Observe como essa pessoa aceita ajuda e cuida sem se anular.',
  7: 'Observe como essa pessoa confia no próprio sentir e pensa antes de agir.',
  8: 'Observe como essa pessoa cobra, negocia e lida com dinheiro: é exatamente o que o seu nome pede.',
  9: 'Observe como essa pessoa encerra ciclos e solta o que já passou.',
};
const OFERECE: Record<number, string> = {
  1: 'Você pode ajudar essa pessoa a tomar a frente e decidir.',
  2: 'Você pode ensinar essa pessoa a pedir apoio e a dividir o peso.',
  3: 'Você pode ajudar essa pessoa a colocar em palavras o que sente.',
  4: 'Você pode trazer método e constância para os planos dela.',
  5: 'Você pode mostrar que mudar não é perder.',
  6: 'Você pode mostrar que receber cuidado também é força.',
  7: 'Você pode ajudar essa pessoa a confiar na própria intuição.',
  8: 'Você pode ajudar essa pessoa a cobrar o justo e a cuidar do dinheiro.',
  9: 'Você pode ajudar essa pessoa a fechar ciclos que ela segura há tempo demais.',
};
/** Quando falta o mesmo número nos dois nomes. */
const COMUM: Record<number, string> = {
  1: 'Os dois esperam o outro decidir, e as decisões importantes ficam paradas.',
  2: 'Cada um resolve do seu jeito, sozinho, e falta parceria nas horas difíceis.',
  3: 'O que vocês sentem fica sem ser dito, e mal-entendidos se acumulam.',
  4: 'Os planos de vocês começam fortes e perdem o ritmo no meio.',
  5: 'Vocês se prendem ao conhecido, mesmo quando a vida pede mudança.',
  6: 'Nenhum dos dois pede ajuda, e o cansaço vira distância.',
  7: 'Decisões são tomadas no impulso, sem parar para pensar juntos.',
  8: 'O dinheiro trava a dois: cobrar, receber e guardar fica difícil para os dois ao mesmo tempo.',
  9: 'Vocês seguram o que já deveria ter terminado: mágoas, dívidas, situações antigas.',
};
const PRATICA_COMUM: Record<number, string> = {
  1: 'Para o 1 que falta nos dois: decidam quem dá a palavra final em cada assunto.',
  2: 'Para o 2 que falta nos dois: antes de resolver sozinho, pergunte "como você faria?".',
  3: 'Para o 3 que falta nos dois: uma vez por semana, cada um conta uma coisa que sentiu e não disse.',
  4: 'Para o 4 que falta nos dois: escolham uma única meta e um dia fixo para cuidar dela.',
  5: 'Para o 5 que falta nos dois: façam juntos uma coisa nova por mês.',
  6: 'Para o 6 que falta nos dois: peçam ajuda um ao outro com uma tarefa por semana.',
  7: 'Para o 7 que falta nos dois: antes de gastos e decisões grandes, esperem 24 horas.',
  8: 'Para o 8 que falta nos dois: anotem juntos tudo o que entra e sai por 30 dias e decidam um valor fixo para guardar.',
  9: 'Para o 9 que falta nos dois: escolham uma pendência antiga e encerrem de vez.',
};
const PRATICA_TIPO: Record<TipoRelacao, string> = {
  amor: 'Uma vez por mês, conversem 20 minutos só sobre planos e dinheiro, sem celular e sem cobrança.',
  familia: 'Combine um momento só de vocês dois, sem resolver problemas da casa, para conversar do que cada um sonha.',
  trabalho: 'Deixem por escrito quem decide o quê, quem entrega o quê e como o dinheiro é dividido.',
  amizade: 'Façam um plano juntos para 2027, mesmo pequeno, e cobrem um do outro com carinho.',
};

function presentes(nome: string) {
  const vals = letras(nome).map(valor).filter(Boolean);
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => vals.includes(n));
}

export function dadosValidos(p: Partial<Pessoa> | null | undefined): p is Pessoa {
  if (!p?.nome || normalizarNome(p.nome).replace(/\s/g, '').length < 3 || !p.data) return false;
  const { dia, mes, ano } = p.data;
  return dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12 && ano >= 1900 && ano <= new Date().getFullYear();
}

export function compatibilidade(eu: Pessoa, outro: Pessoa, tipo: TipoRelacao = 'amor', anoRef = ANO_REF): Compatibilidade {
  const ma = calcularMapa(eu.nome, eu.data, anoRef), mb = calcularMapa(outro.nome, outro.data, anoRef);
  const pa = presentes(eu.nome), pb = presentes(outro.nome);
  const aus = (p: number[]) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !p.includes(n));
  const A = { nome: eu.nome, primeiro: primeiroDe(eu.nome), caminho: ma.caminho.numero, motivacao: ma.motivacao.numero, expressao: ma.expressao.numero, ano: ma.ano.numero, ausentes: aus(pa) };
  const Bp = { nome: outro.nome, primeiro: primeiroDe(outro.nome), caminho: mb.caminho.numero, motivacao: mb.motivacao.numero, expressao: mb.expressao.numero, ano: mb.ano.numero, ausentes: aus(pb) };

  const encontros: Encontro[] = (['caminho', 'motivacao', 'expressao'] as const).map((k) => {
    const e = textoEncontro(k, A[k], Bp[k], A.primeiro, Bp.primeiro);
    return { ...POS[k], a: A[k], b: Bp[k], ...e };
  });

  const bTrazParaA = A.ausentes.filter((n) => pb.includes(n)).map((n) => ({ n, titulo: LICAO[n].titulo, texto: APRENDE[n] }));
  const aTrazParaB = Bp.ausentes.filter((n) => pa.includes(n)).map((n) => ({ n, titulo: LICAO[n].titulo, texto: OFERECE[n] }));
  const emComum = A.ausentes.filter((n) => Bp.ausentes.includes(n)).map((n) => ({ n, titulo: LICAO[n].titulo, texto: COMUM[n] }));

  const PESO = { caminho: 0.45, motivacao: 0.35, expressao: 0.2 } as const;
  const VAL = { espelho: 86, harmonia: 92, desafio: 60 } as const;
  let s = encontros.reduce((acc, e, i) => acc + VAL[e.tipo] * PESO[(['caminho', 'motivacao', 'expressao'] as const)[i]], 0);
  s += Math.min(8, (bTrazParaA.length + aTrazParaB.length) * 3) - Math.min(12, emComum.length * 5);
  const sintonia = Math.max(48, Math.min(97, Math.round(s)));
  const sintoniaRotulo = sintonia >= 85 ? 'Sintonia alta' : sintonia >= 70 ? 'Boa sintonia, com pontos de atrito' : 'Relação de aprendizado';

  const nr = reduzir(A.caminho + Bp.caminho);
  const R = RELACAO[nr] ?? RELACAO[base(nr)];
  const anoA = ANOS[A.ano] ?? ANOS[base(A.ano)], anoB = ANOS[Bp.ano] ?? ANOS[base(Bp.ano)];
  const anoTexto = A.ano === Bp.ano
    ? `Em ${anoRef}, vocês dois vivem um Ano Pessoal ${A.ano} (${anoA.tema.toLowerCase()}). Estão no mesmo ritmo: é um ótimo ano para um plano em comum.`
    : `Em ${anoRef}, ${A.primeiro} vive um Ano Pessoal ${A.ano} (${anoA.tema.toLowerCase()}) e ${Bp.primeiro}, um Ano ${Bp.ano} (${anoB.tema.toLowerCase()}). Os ritmos são diferentes: respeitem o tempo de cada um em vez de cobrar que o outro acompanhe o seu.`;

  const praticas = [R.pratica, ...(emComum[0] ? [PRATICA_COMUM[emComum[0].n]] : []), PRATICA_TIPO[tipo]];
  return {
    a: A, b: Bp, tipo, sintonia, sintoniaRotulo,
    relacao: { n: nr, nome: R.nome, texto: R.texto, risco: R.risco, dinheiro: R.dinheiro },
    encontros, bTrazParaA, aTrazParaB, emComum, ano: { ref: anoRef, texto: anoTexto }, praticas,
  };
}

/** Parâmetro de URL do PDF: nome|DDMMAAAA|tipo */
export function codificarPar(p: Pessoa, tipo: TipoRelacao) {
  const d = `${String(p.data.dia).padStart(2, '0')}${String(p.data.mes).padStart(2, '0')}${p.data.ano}`;
  return `${p.nome.trim().replace(/[|]/g, ' ').slice(0, 80)}|${d}|${tipo}`;
}
export function decodificarPar(s: string | null | undefined): { pessoa: Pessoa; tipo: TipoRelacao } | null {
  const [nome, d, t] = String(s ?? '').split('|');
  if (!nome || !/^\d{8}$/.test(d || '') || !(t in TIPOS)) return null;
  const pessoa = { nome: nome.trim(), data: { dia: +d.slice(0, 2), mes: +d.slice(2, 4), ano: +d.slice(4) } };
  return dadosValidos(pessoa) ? { pessoa, tipo: t as TipoRelacao } : null;
}
