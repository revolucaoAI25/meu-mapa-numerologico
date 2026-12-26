/**
 * Monta a leitura (prévia gratuita e mapa completo) a partir dos CÁLCULOS e das RESPOSTAS.
 * - Nome e data definem os números; o texto vem da combinação número + posição.
 * - Área, cena, consequência e intenção definem a aplicação, os exemplos e a primeira chave.
 * - Gênero só ajusta a concordância. Estado civil só entra quando a pessoa escolheu uma cena de convivência.
 */
import { ANO_REF, TABELA, normalizarNome, calcularMapa, idade, mesPessoal, reducao, reduzir, motivacao as contaMotivacao, personalidade as contaPersonalidade, expressao as contaExpressao, primeiroNome, nomeBonito, type Conta, type Data, type Mapa } from './numerologia';
import { CHAVE_NUM, diagnosticar, PINACULO, PRIORIDADE, SINTOMA, type Bloqueio, chaveDe } from './diagnostico';
import { ANOS, NUMEROS, num, type Area } from './numeros';
import { AREAS, CENAS, CONSEQUENCIA_FRASE, INTENCOES, MESES, gen, type Respostas } from './quiz';

/** Presença (Personalidade) em poucas palavras: "uma maneira firme de se apresentar". */
const PRESENCA: Record<number, string> = {
  1: 'uma presença decidida',
  2: 'uma presença acolhedora',
  3: 'uma presença leve e comunicativa',
  4: 'uma presença séria e confiável',
  5: 'uma presença dinâmica',
  6: 'uma presença calorosa',
  7: 'uma presença reservada e observadora',
  8: 'uma maneira firme de se apresentar',
  9: 'uma presença generosa',
  11: 'uma presença sensível e inspiradora',
  22: 'uma presença sólida',
  33: 'uma presença acolhedora e sábia',
};

/** Momento em que o tema aparece: "quando toma a frente". */
const MOMENTO: Record<number, string> = {
  1: 'quando toma a frente',
  2: 'quando percebe o que o outro precisa',
  3: 'quando tenta colocar em palavras o que importa',
  4: 'quando organiza o caminho',
  5: 'quando precisa se adaptar a uma mudança',
  6: 'quando cuida de alguém',
  7: 'quando para para entender o que está acontecendo',
  8: 'quando assume uma decisão',
  9: 'quando olha o quadro inteiro',
  11: 'quando sente algo antes de ter provas',
  22: 'quando enxerga algo grande para construir',
  33: 'quando acolhe e ensina',
};

/** O que acontece por dentro (Motivação): "ainda está procurando as palavras". */
const PROCESSO: Record<number, string> = {
  1: 'decidindo sozinh{o|a} qual é o seu caminho',
  2: 'sentindo o clima e cuidando para ninguém se magoar',
  3: 'procurando as palavras',
  4: 'conferindo se o chão é firme',
  5: 'buscando espaço para respirar',
  6: 'pensando em como todos vão ficar',
  7: 'tentando entender o que está acontecendo',
  8: 'medindo se o resultado vai valer o esforço',
  9: 'procurando o sentido maior daquilo',
  11: 'sentindo muito mais do que mostra',
  22: 'pensando no longo prazo',
  33: 'preocupad{o|a} com o bem de todos',
};

/** Como os outros podem ver (Personalidade): "alguém que já está decidido". */
const VISTO: Record<number, string> = {
  1: 'alguém que já sabe o que quer',
  2: 'alguém tranquil{o|a} e disponível',
  3: 'alguém leve, que leva tudo numa boa',
  4: 'alguém sério, que tem tudo sob controle',
  5: 'alguém solt{o|a}, sempre em movimento',
  6: 'alguém que dá conta de cuidar de tudo',
  7: 'alguém distante ou difícil de ler',
  8: 'alguém que já está decidid{o|a}',
  9: 'alguém seren{o|a} e compreensiv{o|a}',
  11: 'alguém intens{o|a}',
  22: 'alguém que segura qualquer responsabilidade',
  33: 'alguém que sempre tem colo para oferecer',
};

const minus = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** Concordância com o tema: "da iniciativa" / "do cuidado", "à iniciativa" / "ao cuidado". */
const MASC = new Set(['Cuidado', 'Serviço', 'Começos']);
const da = (t: string) => `${MASC.has(t) ? 'do' : 'da'} ${minus(t)}`;
const aA = (t: string) => `${MASC.has(t) ? 'ao' : 'à'} ${minus(t)}`;

export type Bloco = { titulo: string; paragrafos: string[]; destaque?: string; tipo?: 'potencial' | 'atencao' | 'chave' | 'neutro' };

export type Previa = {
  primeiro: string;
  manchete: string;
  numeros: { rotulo: string; numero: number; tema: string; conta: Conta; fonte: string }[];
  blocos: Bloco[];
  chave: { nome: string; pratica: string; pergunta: string };
  /** Para a oferta: potencial principal e relação entre dois números. */
  potencial: string;
  relacao: string;
};

export function dataDe(r: Pick<Respostas, 'dia' | 'mes' | 'ano'>): Data {
  return { dia: r.dia, mes: r.mes, ano: r.ano };
}

/** Primeiro nome como a pessoa escreveu (com acento). Do link do checkout o nome vem sem acento: fica sem. */
export function primeiroBonito(nome: string) {
  return nomeBonito(nome.trim().split(/\s+/)[0] ?? '') || nomeBonito(primeiroNome(nome).toLowerCase());
}

/** Manchete: "Marina, seu mapa reúne iniciativa, expressão e uma maneira firme de se apresentar." */
function manchete(m: Mapa, primeiro: string, g: Respostas['genero']): string {
  const c = m.caminho.numero;
  const mo = m.motivacao.numero;
  const p = m.personalidade.numero;
  if (c === mo && mo === p) return gen(`${primeiro}, o ${c} aparece três vezes no seu mapa: o tema ${da(num(c).tema)} atravessa a sua história de ponta a ponta.`, g);
  if (c === mo) return gen(`${primeiro}, seu mapa repete o ${c}: ${minus(num(c).tema)} no caminho e por dentro, com ${PRESENCA[p]}.`, g);
  return gen(`${primeiro}, seu mapa reúne ${minus(num(c).tema)}, ${minus(num(mo).tema)} e ${PRESENCA[p]}.`, g);
}

export function previa(r: Respostas, anoRef = ANO_REF): Previa {
  const g = r.genero;
  const m = calcularMapa(r.nome, dataDe(r), anoRef);
  const primeiro = primeiroBonito(r.nome);
  const C = num(m.caminho.numero);
  const M = num(m.motivacao.numero);
  const P = num(m.personalidade.numero);
  const area = r.area;
  const cena = CENAS[area][r.cena];
  const intencao = INTENCOES[area][r.intencao];
  const pesa = CONSEQUENCIA_FRASE[area][r.consequencia];

  const repetido = C.n === M.n ? `O ${C.n} aparece duas vezes, na data e nas vogais: esse tema ganha peso na sua leitura. ` : '';
  const conjunto = [
    `Sua data chega ao **${C.n}**${C.base ? ', um número mestre,' : ','} associado ${aA(C.tema)}. As vogais do seu nome chegam ao **${M.n}**${M.base ? ', também mestre,' : ','} ligado ${aA(M.tema)}. E as consoantes somam **${m.personalidade.passos.join(' → ')}**, que, na posição de Personalidade, traz para esta leitura ${P.palavras[0]} e ${P.palavras[1]}.`,
    `${repetido}Juntos, esses números convidam você a observar três momentos diferentes: ${MOMENTO[C.n]}, ${MOMENTO[M.n]} e o que os outros percebem de você nesse processo.`,
  ];

  const potencialTxt =
    C.n === M.n
      ? `Com o ${C.n} no Caminho e na Motivação, uma facilidade aparece com força: ${C.facilidade}. Isso pode aparecer quando ${C.cena}.`
      : `A combinação do ${C.n} com o ${M.n} sugere duas facilidades que se reforçam: ${C.facilidade}, e ${M.facilidade}. Isso pode aparecer quando ${C.cena}, ou quando ${M.cena}.`;
  const potencial = [
    potencialTxt,
    'Vale lembrar de uma ocasião em que alguém procurou você justamente por isso. O que você fez ali que pareceu tão natural que talvez nem tenha reconhecido como habilidade?',
  ];

  const dentroFora =
    M.n === P.n
      ? [
          `Na Motivação e na Personalidade aparece o mesmo número, o **${M.n}**. Isso sugere que o que move você por dentro tende a aparecer por fora: ${M.porDentro} e ${P.porFora} caminham juntas.`,
          'Essa coerência é uma força: as pessoas tendem a confiar no que você mostra. O ponto a observar é se sobra espaço para mostrar também o que ainda está em dúvida.',
        ]
      : [
          `Na Motivação, o **${M.n}** traz ${M.porDentro}. Na Personalidade, o **${P.n}** convida a observar ${P.porFora}.`,
          `Uma possibilidade interessante surge desse encontro: em certos momentos, os outros podem ver ${VISTO[P.n]} enquanto, por dentro, você ainda está ${PROCESSO[M.n]}. Isso pode aparecer numa conversa próxima, numa escolha pessoal ou no trabalho. Em qual desses lugares você mais se reconhece?`,
        ];

  const atencao = [C.atencao, `Antes de agir, experimente perceber: *“${C.perguntaAtencao}”*`];

  const convivencia = (r.civil === 2 && area === 'dinheiro' && (r.consequencia === 2 || r.intencao === 1))
    ? ' Quando o dinheiro é da casa, a conversa costuma pesar porque a preocupação também é dividida.'
    : '';
  const historia = [
    `Na situação que você escolheu, esse instante ficou bem concreto. ${cena.retrato} E o que mais pesa é ${pesa}.${convivencia}`,
    `${C.area[area]} O primeiro movimento para destravar isso: **${intencao.frase}.**`,
  ];

  const blocos: Bloco[] = [
    { titulo: 'O que aparece no conjunto', paragrafos: conjunto, tipo: 'neutro' },
    { titulo: 'Seu potencial', paragrafos: potencial, tipo: 'potencial' },
    { titulo: 'Por dentro e por fora', paragrafos: dentroFora, tipo: 'neutro' },
    { titulo: 'O ponto que merece atenção', paragrafos: atencao, tipo: 'atencao' },
    { titulo: 'Onde isso encontra a sua história', paragrafos: historia, tipo: 'neutro' },
  ].map((b) => ({ ...b, paragrafos: b.paragrafos.map((p) => gen(p, g)) })) as Bloco[];

  return {
    primeiro,
    manchete: manchete(m, primeiro, g),
    numeros: [
      { rotulo: 'Caminho', numero: C.n, tema: C.tema, conta: m.caminho, fonte: 'data de nascimento' },
      { rotulo: 'Motivação', numero: M.n, tema: M.tema, conta: m.motivacao, fonte: 'vogais do nome' },
      { rotulo: 'Personalidade', numero: P.n, tema: P.tema, conta: m.personalidade, fonte: 'consoantes do nome' },
    ],
    blocos,
    chave: { nome: intencao.chave.nome, pratica: gen(intencao.chave.pratica, g), pergunta: gen(C.pergunta, g) },
    potencial: gen(C.facilidade, g),
    relacao: gen(M.n === P.n ? `o ${M.n} por dentro e por fora` : `o ${M.n} por dentro e o ${P.n} por fora`, g),
  };
}

/* ======================= Mapa completo (produto pago) ======================= */

export type Capitulo = { id: string; titulo: string; numero?: number; conta?: Conta; subtitulo?: string; paragrafos: string[]; lista?: string[] };

export type MapaCompleto = {
  nome: string;
  primeiro: string;
  data: Data;
  idade: number;
  anoRef: number;
  mapa: Mapa;
  area: Area;
  resumo: { rotulo: string; numero: number; tema: string; fonte: string }[];
  capitulos: Capitulo[];
  chaves: { dia: number; titulo: string; texto: string; pergunta: string }[];
  bussola: { ano: number; tema: string; texto: string[]; perguntas: string[]; armadilha: string; foco: string; viradas: { mes: string; titulo: string; texto: string }[] };
  carta: { nome: string; numero: number; posicao: string; potencial: string; pergunta: string };
  calendario: { mes: string; ano: number; numero: number; tema: string; pergunta: string }[];
  bloqueios: Bloqueio[];
  /** Ciclos de vida: 4 Pináculos e 4 Desafios, com idades e anos. */
  ciclos: {
    periodos: { n: number; de: number; ate: number | null; anoDe: number; anoAte: number | null; pede: string; desafio: { n: number; texto: string }; atual: boolean; ausente: boolean }[];
    fase: { nome: string; texto: string };
    liga: { texto: string; forte: boolean };
    proximo: string;
  };
  /** Grade 1–9 das letras do nome, números que faltam e planos de expressão. */
  grade: { contagem: number[]; ausentes: number[]; licoes: { n: number; titulo: string; texto: string; sintoma: string; chave: { nome: string; pratica: string } }[]; dominante: number; planos: { nome: string; pct: number; forte: string; fraco: string }[]; planoForte: string; planoFraco: string };
  /** Números complementares. */
  extras: { maturidade: { numero: number; conta: string; titulo: string; texto: string }; dia: { numero: number; conta: string; titulo: string; texto: string } };
};

/** Número de Maturidade (Caminho + Expressão): o que amadurece a partir da metade da vida. */
const MATURIDADE: Record<number, [string, string]> = {
  1: ['Autonomia', 'Com o tempo, a vida empurra você para decidir por conta própria. A prosperidade da segunda metade vem de assumir a frente do que é seu, sem esperar permissão.'],
  2: ['Parceria', 'A maturidade traz o valor das alianças certas. O que você não conseguiu sozinh{o|a} tende a vir por sociedade, acordo ou parceria bem escolhida.'],
  3: ['Expressão', 'Com os anos, a sua voz ganha peso. Ensinar, comunicar e mostrar o que sabe passa a ser fonte de reconhecimento e de renda.'],
  4: ['Solidez', 'A maturidade pede base: patrimônio, método e rotina. O que você construir com constância a partir de agora é o que fica.'],
  5: ['Liberdade', 'A segunda metade pede movimento. Mudanças que você adiou por medo tendem a ser justamente as que abrem caminho.'],
  6: ['Responsabilidade', 'Com o tempo você vira referência para os outros. A virada é cuidar sem carregar: incluir você na conta de quem merece cuidado.'],
  7: ['Sabedoria', 'A maturidade traz profundidade. Estudar, especializar-se e confiar no que você já sabe vale mais do que correr atrás de tudo.'],
  8: ['Poder pessoal', 'A segunda metade da vida é de colheita material. Cobrar o justo, negociar e administrar bem o dinheiro é o tema que amadurece em você.'],
  9: ['Legado', 'A maturidade pede generosidade com limite. Encerrar o que pesa e servir a algo maior, sem se esvaziar, é o que traz plenitude.'],
  11: ['Inspiração (mestre)', 'Com o tempo, a sua intuição vira bússola para os outros. O desafio é não se apagar: a sua sensibilidade é ferramenta, não fraqueza.'],
  22: ['Construção (mestre)', 'A maturidade traz a capacidade de transformar visão em obra concreta, com impacto além da sua casa. Pede paciência e grandes passos bem planejados.'],
  33: ['Serviço (mestre)', 'Com os anos, você se torna apoio e guia para muita gente. A virada é servir sem sacrificar a própria vida e o próprio dinheiro.'],
};

/** Número do Dia de Nascimento: um talento natural, de uso imediato. */
const DIA: Record<number, [string, string]> = {
  1: ['Iniciativa', 'Você nasceu com facilidade para começar. Use isso no primeiro passo que anda adiando: é ali que o seu talento rende mais.'],
  2: ['Diplomacia', 'Seu talento é aproximar pessoas e perceber o que não é dito. Em negociações, isso vale dinheiro.'],
  3: ['Comunicação', 'Você tem facilidade natural para se expressar e encantar. Falar do seu trabalho é parte do seu trabalho.'],
  4: ['Organização', 'Seu talento é pôr ordem no caos. Planilhas, rotinas e processos são aliados naturais da sua prosperidade.'],
  5: ['Versatilidade', 'Você se adapta rápido e aprende fazendo. Variedade de fontes de renda combina com você, desde que com critério.'],
  6: ['Cuidado', 'Seu talento é cuidar e harmonizar. Ele vira renda quando você cobra por aquilo que faz de graça para todo mundo.'],
  7: ['Análise', 'Você enxerga o que os outros não veem. Pesquisar antes de decidir protege o seu dinheiro.'],
  8: ['Gestão', 'Você tem faro para recursos e resultados. Administrar, negociar e liderar são talentos que pedem para ser usados.'],
  9: ['Visão ampla', 'Seu talento é enxergar o todo e acolher. Ele rende quando você escolhe a quem servir, em vez de servir a todos.'],
  11: ['Intuição (mestre)', 'Você nasceu num dia mestre. A primeira impressão que você tem sobre pessoas e oportunidades costuma estar certa: confie nela.'],
  22: ['Realização (mestre)', 'Você nasceu num dia mestre. Tem talento para projetos grandes e duradouros, desde que comece pelo primeiro tijolo.'],
};

/** O que pode travar cada Ano Pessoal. */
const ARMADILHA: Record<number, string> = {
  1: 'Esperar a hora certa e deixar o ano de plantar passar sem plantar nada.',
  2: 'Atropelar parcerias e conversas por pressa de ver resultado.',
  3: 'Espalhar energia em mil ideias e não terminar nenhuma.',
  4: 'Largar a rotina na primeira semana difícil e recomeçar do zero de novo.',
  5: 'Mudar tudo por impulso e gastar o que levou tempo para juntar.',
  6: 'Cuidar de todo mundo e deixar as suas próprias contas para depois.',
  7: 'Se isolar e pensar demais, sem agir no que já ficou claro.',
  8: 'Recuar na hora de cobrar, negociar ou pedir o que é seu.',
  9: 'Segurar o que já terminou e levar o peso do ciclo velho para o próximo.',
};

/** Os três meses de virada do ano: começar, colher e soltar. */
const VIRADAS = [
  { n: 1, titulo: 'Mês de começar', texto: 'O melhor mês do seu ano para iniciar o que vem adiando: decisão tomada aqui ganha força nos meses seguintes.' },
  { n: 8, titulo: 'Mês de colher e negociar', texto: 'O mês mais favorável para dinheiro: cobrar, pedir aumento, fechar um acordo ou ajustar o seu preço.' },
  { n: 9, titulo: 'Mês de soltar', texto: 'O mês de encerrar o que já não funciona: uma dívida, um hábito, um compromisso que só pesa.' },
];

const PERGUNTA_MES: Record<number, string> = {
  1: 'O que eu começo este mês?',
  2: 'Com quem eu quero construir junto este mês?',
  3: 'O que eu quero mostrar ou dizer este mês?',
  4: 'Que base eu reforço este mês?',
  5: 'Que mudança eu escolho este mês?',
  6: 'De quem (e de que parte de mim) eu cuido este mês?',
  7: 'O que eu quero entender melhor este mês?',
  8: 'O que eu quero colher ou negociar este mês?',
  9: 'O que eu concluo e solto este mês?',
};

export function mapaCompleto(r: Respostas, anoRef = ANO_REF, hoje = new Date()): MapaCompleto {
  const g = r.genero;
  const m = calcularMapa(r.nome, dataDe(r), anoRef);
  const C = num(m.caminho.numero);
  const E = num(m.expressao.numero);
  const M = num(m.motivacao.numero);
  const P = num(m.personalidade.numero);
  const A = ANOS[m.ano.numero];
  const pv = previa(r, anoRef);
  const area = r.area;
  const intencao = INTENCOES[area][r.intencao];
  const anos = idade(dataDe(r), hoje);
  const G = (s: string) => gen(s, g);
  const dg = diagnosticar(r, anoRef);
  const bloqueios = dg.bloqueios;
  const b1 = bloqueios[0];

  const mestre = (x: { n: number; base?: number }) => (x.base ? ` (número mestre; a base é o ${x.base})` : '');

  const capitulos: Capitulo[] = [
    {
      id: 'pagina',
      titulo: 'Seu mapa em uma página',
      paragrafos: [
        pv.manchete,
        `**Potencial principal:** ${G(C.facilidade)}.`,
        `**Seu jeito de agir (Expressão ${E.n}):** ${G(minus(E.expressao[0]))}`,
        `**Ponto de atenção:** ${G(C.atencao)}`,
        `**Tema do ciclo atual (Ano Pessoal ${m.ano.numero} em ${anoRef}):** ${minus(A.tema)}. ${A.texto[0]}`,
      ],
    },
    {
      id: 'caminho',
      titulo: 'Caminho de Vida',
      numero: C.n,
      conta: m.caminho,
      subtitulo: `${C.tema}${mestre(C)} · ${C.palavras.join(' · ')}`,
      paragrafos: [...C.caminho, `Aos ${anos} anos, vale perguntar: em que momentos da sua história esse tema já apareceu com mais força? E onde ele está pedindo espaço agora?`].map(G),
    },
    {
      id: 'expressao',
      titulo: 'Expressão',
      numero: E.n,
      conta: m.expressao,
      subtitulo: `${E.tema}${mestre(E)} · ${E.palavras.join(' · ')}`,
      paragrafos: [...E.expressao, `Uma facilidade para observar: ${E.facilidade}. Ela pode aparecer quando ${E.cena}.`].map(G),
    },
    {
      id: 'motivacao',
      titulo: 'Motivação',
      numero: M.n,
      conta: m.motivacao,
      subtitulo: `${M.tema}${mestre(M)} · ${M.palavras.join(' · ')}`,
      paragrafos: [...M.motivacao, `Uma pergunta para conversar consigo: ${M.perguntaVogais}`].map(G),
    },
    {
      id: 'personalidade',
      titulo: 'Personalidade',
      numero: P.n,
      conta: m.personalidade,
      subtitulo: `${P.tema}${mestre(P)} · ${P.palavras.join(' · ')}`,
      paragrafos: [...P.personalidade, `Na próxima vez em que conhecer alguém, observe: a primeira impressão que você deixa combina com ${P.porFora}?`].map(G),
    },
    {
      id: 'ano',
      titulo: `Ano Pessoal ${anoRef}`,
      numero: m.ano.numero,
      conta: m.ano,
      subtitulo: `${A.tema} · de janeiro a dezembro de ${anoRef}`,
      paragrafos: A.texto.map(G),
      lista: A.perguntas.map(G),
    },
    {
      id: 'integrada',
      titulo: 'Leitura integrada',
      paragrafos: [
        ...pv.blocos[0].paragrafos,
        `**Caminho e Expressão.** ${caminhoExpressao(C.n, E.n)}`,
        `**Por dentro e por fora.** ${pv.blocos[2].paragrafos.join(' ')}`,
        `**Potenciais complementares.** ${pv.blocos[1].paragrafos[0]}`,
        `**Tensões para observar.** ${G(C.atencao)} ${M.n !== C.n ? G(M.atencao) : ''}`.trim(),
        `**Nas escolhas pessoais:** ${G(C.area.recomeco.replace(/^No recomeço, /, ''))}`,
        `**Nos projetos:** ${G(E.area.projetos.replace(/^Nos projetos, /, ''))}`,
        `**Na convivência:** ${G(convivencia(M.n, P.n))}`,
        `**No trabalho:** ${G(E.area.reconhecimento.replace(/^No reconhecimento, /, ''))}`,
        `**Aplicação na área que você escolheu (${AREAS[area].titulo}).** ${pv.blocos[4].paragrafos.join(' ')}`,
        `**Sua primeira chave · ${intencao.chave.nome}.** ${G(intencao.chave.pratica)}`,
      ],
    },
  ];

  const chaves = [
    { dia: 1, titulo: `Caminho de Vida ${C.n}`, texto: `Hoje, observe um momento ${MOMENTO[C.n]}. Anote em uma linha o que você fez e como se sentiu.`, pergunta: C.pergunta },
    { dia: 2, titulo: `Expressão ${E.n}`, texto: `Hoje, perceba uma situação em que ${E.cena}. Anote o que foi natural para você ali.`, pergunta: `O que eu faço com facilidade que os outros acham difícil?` },
    { dia: 3, titulo: `Motivação ${M.n}`, texto: `Hoje, separe cinco minutos de silêncio e pergunte a si mesm{o|a}: ${M.perguntaVogais}`, pergunta: M.pergunta },
    { dia: 4, titulo: `Personalidade ${P.n}`, texto: `Hoje, pergunte a uma pessoa de confiança qual foi a primeira impressão que ela teve de você. Compare com ${P.porFora}.`, pergunta: 'O que eu quero que as pessoas percebam de mim e ainda não mostro?' },
    { dia: 5, titulo: `Ano Pessoal ${m.ano.numero}`, texto: `O tema do seu ano é ${minus(A.tema)}. Escolha uma ação de cinco minutos que combine com ele e faça hoje.`, pergunta: A.perguntas[0] },
    { dia: 6, titulo: `O encontro entre o ${M.n} e o ${P.n}`, texto: `Hoje, observe um momento em que o que você sentia por dentro (${M.porDentro}) e o que você mostrou por fora (${P.porFora}) não eram a mesma coisa.`, pergunta: 'O que eu teria feito diferente se mostrasse o que estava sentindo?' },
    { dia: 7, titulo: `De volta à sua história · ${intencao.chave.nome}`, texto: `Releia a situação que você escolheu no começo. ${intencao.chave.pratica} Escreva o que percebeu nesses sete dias.`, pergunta: 'O que mudou no jeito como eu vejo esta situação?' },
  ].map((c) => ({ ...c, texto: G(c.texto), pergunta: G(c.pergunta) }));

  const calendario = Array.from({ length: 12 }, (_, i) => {
    const mes = i + 1;
    const ano = anoRef;
    const n = mesPessoal(dataDe(r), ano, mes).numero;
    return { mes: MESES[mes - 1], ano, numero: n, tema: ANOS[n].mes, pergunta: G(PERGUNTA_MES[n]) };
  });

  const mo = dg.momento;
  const [faseNome, faseTexto] = mo.fase.split('|');
  const ciclos = {
    periodos: mo.pinaculos.map((p, i) => ({
      n: p.n,
      de: p.de,
      ate: p.ate,
      anoDe: r.ano + p.de,
      anoAte: p.ate === null ? null : r.ano + p.ate,
      pede: G(PINACULO[reduzir(p.n, false)]),
      desafio: mo.desafios[i],
      atual: i === mo.atual,
      ausente: p.ausente,
    })),
    fase: { nome: faseNome, texto: faseTexto },
    liga: mo.liga,
    proximo: mo.proximo,
  };
  const bc = (n: number) => reduzir(n, false);
  const matN = reduzir(m.caminho.numero + m.expressao.numero);
  const diaN = reduzir(r.dia);
  const mat = MATURIDADE[matN] ?? MATURIDADE[bc(matN)];
  const dia = DIA[diaN] ?? DIA[bc(diaN)];
  const extras = {
    maturidade: { numero: matN, conta: `Caminho ${m.caminho.numero} + Expressão ${m.expressao.numero} = ${m.caminho.numero + m.expressao.numero}${m.caminho.numero + m.expressao.numero !== matN ? ` → ${reducao(m.caminho.numero + m.expressao.numero).slice(1).join(' → ')}` : ''}`, titulo: mat[0], texto: G(mat[1]) },
    dia: { numero: diaN, conta: r.dia > 9 ? `Dia ${r.dia} → ${reducao(r.dia).slice(1).join(' → ')}` : `Dia ${r.dia}`, titulo: dia[0], texto: G(dia[1]) },
  };

  return {
    ciclos,
    grade: { contagem: dg.contagem, ausentes: dg.ausentes, licoes: dg.licoes.map((l) => ({ ...l, sintoma: G(SINTOMA[area][l.n]), chave: { nome: chaveDe(area, l.n).nome, pratica: G(chaveDe(area, l.n).pratica) } })), dominante: dg.dominante, planos: dg.planos, planoForte: dg.planoForte, planoFraco: dg.planoFraco },
    extras,
    nome: nomeBonito(r.nome),
    primeiro: pv.primeiro,
    data: dataDe(r),
    idade: anos,
    anoRef,
    mapa: m,
    area,
    resumo: [
      { rotulo: 'Caminho de Vida', numero: C.n, tema: C.tema, fonte: 'data' },
      { rotulo: 'Expressão', numero: E.n, tema: E.tema, fonte: 'nome completo' },
      { rotulo: 'Motivação', numero: M.n, tema: M.tema, fonte: 'vogais' },
      { rotulo: 'Personalidade', numero: P.n, tema: P.tema, fonte: 'consoantes' },
      { rotulo: 'Ano Pessoal', numero: m.ano.numero, tema: A.tema, fonte: `${anoRef}` },
    ],
    capitulos,
    chaves,
    bussola: {
      ano: anoRef,
      tema: A.tema,
      texto: A.texto.map(G),
      perguntas: A.perguntas.map(G),
      armadilha: G(ARMADILHA[m.ano.numero]),
      foco: b1 ? G(`O seu ano pede ${minus(A.tema)}. O bloqueio que mais pode atrapalhar isso é **${minus(b1.titulo)}**: comece por ele, com a chave ${b1.chave.nome}, ainda em janeiro.`) : '',
      viradas: VIRADAS.map((v) => {
        const i = calendario.findIndex((c) => c.numero === v.n);
        return { i, mes: i >= 0 ? calendario[i].mes : '', titulo: v.titulo, texto: G(v.texto) };
      })
        .filter((v) => v.i >= 0)
        .sort((a, b) => a.i - b.i)
        .map(({ mes, titulo, texto }) => ({ mes, titulo, texto })),
    },
    carta: { nome: pv.primeiro, numero: M.n, posicao: 'Motivação', potencial: G(M.porDentro), pergunta: G(M.pergunta) },
    calendario,
    bloqueios,
  };
}

function caminhoExpressao(c: number, e: number): string {
  const C = num(c);
  const E = num(e);
  if (c === e) return `O ${c} no Caminho e na Expressão sugere coerência entre o que a vida pede e o jeito como você age: o tema ${da(C.tema)} encontra em você uma ferramenta natural.`;
  return `O Caminho ${c} fala do tema da sua trajetória (${minus(C.tema)}). A Expressão ${e} fala das ferramentas que você tem para percorrê-la (${minus(E.tema)}). Uma pergunta útil: como ${E.palavras[0]} e ${E.palavras[1]} podem ajudar você a viver o tema ${da(C.tema)} com mais leveza?`;
}

function convivencia(m: number, p: number): string {
  const M = num(m);
  const P = num(p);
  return `quem convive com você pode conhecer primeiro ${P.porFora}, e só com o tempo descobrir ${M.porDentro}. Contar em voz alta o que você sente pode encurtar esse caminho.`;
}

/* ======================= Bônus pago: Meu Nome de Uso ======================= */

export function nomeDeUso(nascimento: string, uso: string, g?: Respostas['genero']) {
  const a = { e: contaExpressao(nascimento), m: contaMotivacao(nascimento), p: contaPersonalidade(nascimento) };
  const b = { e: contaExpressao(uso), m: contaMotivacao(uso), p: contaPersonalidade(uso) };
  const linhas = (['e', 'm', 'p'] as const).map((k) => {
    const rot = { e: 'Expressão', m: 'Motivação', p: 'Personalidade' }[k];
    const x = num(a[k].numero);
    const y = num(b[k].numero);
    const texto =
      x.n === y.n
        ? `Na ${rot}, os dois nomes chegam ao ${x.n}: o nome de uso mantém o tema ${da(x.tema)}.`
        : `Na ${rot}, o nome de nascimento chega ao ${x.n} (${minus(x.tema)}) e o nome de uso chega ao ${y.n} (${minus(y.tema)}). Vale observar se, quando você usa esse nome, ${minus(y.palavras[0])} e ${y.palavras[1]} aparecem com mais facilidade.`;
    return { rotulo: rot, nascimento: a[k], uso: b[k], texto: gen(texto, g) };
  });
  return linhas;
}

export { NUMEROS };

/* ======================= Seu Nome Ideal (produto principal) ======================= */

const CONECTIVOS = new Set(['DA', 'DE', 'DO', 'DAS', 'DOS', 'E', 'D']);
const familia = (n: number) => ([1, 5, 7].includes(n) ? 0 : [2, 4, 8].includes(n) ? 1 : 2);
const baseNum = (n: number) => (n > 9 ? reduzir(n, false) : n);
const capPalavra = (w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
const exprDe = (nome: string) => contaExpressao(nome.replace(/\./g, '')).numero;

export type FormaNome = { nome: string; numero: number; base: number; motivos: string[]; pontos: number };
export type AjusteGrafia = { de: string; para: string; como: string; numero: number };
export type NomeIdeal = {
  /** Número que o nome de uso deveria vibrar. */
  alvo: number;
  alvoTema: string;
  porque: string;
  caminho: number;
  ausentes: number[];
  /** Os dois primeiros nomes: a forma mais comum de uso no dia a dia. */
  atual: FormaNome;
  formas: FormaNome[];
  melhor: FormaNome;
  /** Quantas formas do próprio nome já vibram no alvo. */
  noAlvo: number;
  /** Ajustes de grafia (como o T de Anitta) que levam ao alvo. */
  ajustes: AjusteGrafia[];
  /** Letras que carregam o número alvo. */
  letrasAlvo: string[];
  usos: string[];
  /** A sugestão principal: uma forma do próprio nome no alvo, senão um ajuste de grafia, senão a forma mais harmônica. */
  recomendado: { nome: string; numero: number; origem: 'forma' | 'ajuste' | 'harmonia'; como?: string };
};

/** Variações de grafia comuns no Brasil: dobrar uma consoante, TH, H final, K no lugar de C, W no lugar de V. */
function variacoes(w: string): { para: string; como: string }[] {
  const out: { para: string; como: string }[] = [];
  const low = w.toLowerCase();
  for (let i = 1; i < w.length; i++) {
    const c = low[i];
    if ('nltsrmf'.includes(c) && low[i - 1] !== c && low[i + 1] !== c && /[aeiouáéíóúâêôãõ]/.test(low[i - 1] ?? '') && /[aeiouáéíóúâêôãõ]/.test(low[i + 1] ?? ''))
      out.push({ para: w.slice(0, i + 1) + c + w.slice(i + 1), como: `dobrar o ${c.toUpperCase()}` });
  }
  const t = low.indexOf('t');
  if (t >= 0 && low[t + 1] !== 'h' && /[aeiou]/.test(low[t + 1] ?? '')) out.push({ para: w.slice(0, t + 1) + 'h' + w.slice(t + 1), como: 'escrever TH no lugar do T' });
  if (/[ae]$/.test(low)) out.push({ para: w + 'h', como: 'acrescentar um H no final' });
  const k = low.search(/c(?=[aou])/);
  if (k >= 0) out.push({ para: w.slice(0, k) + (k === 0 ? 'K' : 'k') + w.slice(k + 1), como: 'trocar o C por K' });
  const v = low.indexOf('v');
  if (v >= 0) out.push({ para: w.slice(0, v) + (v === 0 ? 'W' : 'w') + w.slice(v + 1), como: 'trocar o V por W' });
  return out;
}

export function nomeIdeal(r: Respostas): NomeIdeal {
  const g = r.genero;
  const d = diagnosticar(r);
  const caminho = baseNum(d.mapa.caminho.numero);
  const alvo = d.licoes[0]?.n ?? PRIORIDADE[r.area][0];
  const T = num(alvo);
  const areaTxt = r.area === 'amor' ? 'o amor' : r.area === 'familia' ? 'a família' : AREAS[r.area].titulo.toLowerCase();
  const emArea = r.area === 'amor' ? 'no amor' : r.area === 'familia' ? 'na família' : `em ${areaTxt}`;
  const porque = d.licoes[0]
    ? `O ${alvo} é o número que falta no seu nome e o que mais pesa ${emArea}. Um nome de uso que vibra no ${alvo} leva para o seu dia a dia a energia que o nome de nascimento não tem.`
    : `O seu nome tem todos os números de 1 a 9. Para ${areaTxt}, o número que mais abre caminho é o ${alvo}: um nome de uso que vibra nele reforça exatamente o que você quer destravar.`;

  // Palavras do nome com a grafia original (acentos) para exibir.
  const originais = r.nome.trim().split(/\s+/).filter((w) => w && !CONECTIVOS.has(normalizarNome(w)));
  const palavras = originais.map(capPalavra);
  const [p0, ...resto] = palavras;
  const brutos: string[][] = [[p0]];
  resto.forEach((w) => brutos.push([p0, w]));
  resto.forEach((w, i) => resto.slice(i + 1).forEach((v) => brutos.push([p0, w, v])));
  if (resto.length >= 2) resto.slice(0, -1).forEach((w) => brutos.push([p0, `${w[0].toUpperCase()}.`, resto.at(-1)!]));
  if (palavras.length >= 2) brutos.push(palavras);

  const avaliar = (nome: string): FormaNome => {
    const n = exprDe(nome);
    const b = baseNum(n);
    const motivos: string[] = [];
    let pontos = 0;
    if (b === alvo) { pontos += 5; motivos.push(d.licoes[0] ? `vibra no ${alvo}, o número que falta` : `vibra no ${alvo}, o número de ${areaTxt}`); }
    else if (d.ausentes.includes(b)) { pontos += 2; motivos.push(`traz o ${b}, que também falta`); }
    if (b === caminho) { pontos += 2; motivos.push(`o mesmo número do seu Caminho`); }
    else if (familia(b) === familia(caminho)) { pontos += 2; motivos.push(`em harmonia com o seu Caminho ${caminho}`); }
    if (n > 9) { pontos += 1; motivos.push(`${n}: número mestre, de força maior`); }
    if (nome.includes(' ')) pontos += 0.5;
    return { nome, numero: n, base: b, motivos, pontos };
  };
  const vistos = new Set<string>();
  const formas = brutos
    .map((ws) => ws.join(' '))
    .filter((k) => (vistos.has(k) ? false : (vistos.add(k), true)))
    .map(avaliar)
    .sort((a, b) => b.pontos - a.pontos || a.nome.length - b.nome.length);
  // Forma do dia a dia: os dois primeiros nomes (mantendo um conectivo entre eles, como em "Maria das Graças").
  const tokens = r.nome.trim().split(/\s+/).filter(Boolean);
  const ate2: string[] = [];
  for (const w of tokens) {
    const con = CONECTIVOS.has(normalizarNome(w));
    ate2.push(con ? w.toLowerCase() : capPalavra(w));
    if (!con && ate2.filter((x) => !CONECTIVOS.has(normalizarNome(x))).length === 2) break;
  }
  while (ate2.length && CONECTIVOS.has(normalizarNome(ate2.at(-1)!))) ate2.pop();
  const atual = avaliar(ate2.join(' ') || p0);
  if (!formas.some((f) => f.nome === atual.nome)) formas.push(atual);
  formas.sort((a, b) => b.pontos - a.pontos || a.nome.length - b.nome.length);
  const melhor = formas[0];
  const noAlvo = formas.filter((f) => f.base === alvo).length;

  // Ajustes de grafia nas formas mais usadas até chegar ao alvo.
  const ajustes: AjusteGrafia[] = [];
  const fontes = [atual, ...formas.filter((f) => f.nome !== atual.nome && f.nome.includes(' ') && !f.nome.includes('.'))];
  for (const f of fontes) {
    if (ajustes.length >= 3) break;
    if (f.base === alvo) continue;
    const ws = f.nome.split(' ');
    let achou = false;
    for (let wi = 0; wi < ws.length && !achou; wi++) {
      for (const v of variacoes(ws[wi])) {
        const novo = [...ws];
        novo[wi] = v.para;
        const para = novo.join(' ');
        const n = exprDe(para);
        if (baseNum(n) === alvo && !ajustes.some((a) => a.para === para)) {
          ajustes.push({ de: f.nome, para, como: v.como, numero: n });
          achou = true;
          break;
        }
      }
    }
  }
  // Sem ajuste simples: tenta duas mudanças leves na forma atual.
  if (!ajustes.length && atual.base !== alvo) {
    const ws = atual.nome.split(' ');
    const um = ws.flatMap((w, wi) => variacoes(w).map((v) => ({ ws: ws.map((x, k) => (k === wi ? v.para : x)), como: [v.como] })));
    busca: for (const u of um)
      for (let wi = 0; wi < u.ws.length; wi++)
        for (const v of variacoes(u.ws[wi])) {
          if (u.como.includes(v.como) && u.ws[wi] === ws[wi]) continue;
          const para = u.ws.map((x, k) => (k === wi ? v.para : x)).join(' ');
          const n = exprDe(para);
          if (baseNum(n) === alvo) { ajustes.push({ de: atual.nome, para, como: `${u.como[0]} e ${v.como}`, numero: n }); break busca; }
        }
  }
  const letrasAlvo = Object.entries(TABELA).filter(([, v]) => v === alvo).map(([l]) => l);
  const usos = [
    'Na assinatura de mensagens, e-mails e orçamentos',
    'No nome do WhatsApp, do Instagram e do perfil profissional',
    'Quando você se apresenta: “Prazer, eu sou…”',
    'No cartão, na etiqueta ou no nome do seu produto',
  ].map((u) => gen(u, g));
  const naForma = atual.base === alvo ? atual : formas.find((f) => f.base === alvo);
  const recomendado = naForma
    ? { nome: naForma.nome, numero: naForma.numero, origem: 'forma' as const }
    : ajustes[0]
      ? { nome: ajustes[0].para, numero: ajustes[0].numero, origem: 'ajuste' as const, como: ajustes[0].como }
      : { nome: melhor.nome, numero: melhor.numero, origem: 'harmonia' as const };
  return { alvo, alvoTema: T.tema, porque, caminho, ausentes: d.ausentes, atual, formas, melhor, noAlvo, ajustes, letrasAlvo, usos, recomendado };
}

/** Complemento Meu Nome de Uso: ajustes de grafia de qualquer nome até o número alvo. */
export function ajustesPara(nome: string, alvo: number): AjusteGrafia[] {
  const ws = nome.trim().split(/\s+/).filter(Boolean);
  if (!ws.length) return [];
  const out: AjusteGrafia[] = [];
  ws.forEach((w, wi) => {
    for (const v of variacoes(w)) {
      const para = ws.map((x, k) => (k === wi ? v.para : x)).join(' ');
      const n = exprDe(para);
      if (baseNum(n) === alvo && !out.some((a) => a.para === para)) out.push({ de: ws.join(' '), para, como: v.como, numero: n });
    }
  });
  return out.slice(0, 3);
}
