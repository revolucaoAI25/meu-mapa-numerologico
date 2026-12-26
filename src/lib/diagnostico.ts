// Diagnóstico visual da prévia: arquétipo, dom, travas, números ausentes (lições) e planos de expressão.
// Mesma convenção de src/lib/numerologia.ts. Textos curtos, para ler em segundos.
import { anoPessoal, calcularMapa, idade, letras, reduzir, sequencias, triangulo, valor, type Mapa, ANO_REF } from './numerologia';
import { num, ANOS, type Area } from './numeros';
import { CENAS, CONSEQUENCIA_FRASE, TEMPO_FRASE, gen, type Genero, type Respostas } from './quiz';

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


/** Como cada número (ausente ou repetido) aparece na área escolhida. */
export const SINTOMA: Record<Area, Record<number, string>> = {
  dinheiro: {
    1: 'Na hora de pedir aumento, cobrar alguém ou negociar, você recua.',
    2: 'As decisões de dinheiro em casa viram atrito ou ficam só nas suas costas.',
    3: 'O dinheiro some em pequenos gastos que você nem lembra de ter feito.',
    4: 'Você até se organiza, mas o controle dura poucas semanas.',
    5: 'Quando entra um dinheiro extra, ele vai embora tão rápido quanto chegou.',
    6: 'Você ajuda a família com dinheiro e fica sem nada para si.',
    7: 'Você evita olhar o extrato e adia as decisões sobre dinheiro.',
    8: 'Quando o dinheiro entra, você paga todo mundo primeiro e nada fica para você.',
    9: 'Você empresta, dá desconto e perdoa dívida, e quem fica no prejuízo é você.',
  },
  reconhecimento: {
    1: 'Você se apaga nas reuniões e deixa outros levarem o crédito.',
    2: 'Você aceita condições ruins para não criar conflito.',
    3: 'Você não consegue mostrar o valor do que faz, e ele passa despercebido.',
    4: 'Você trabalha mais horas do que todos, sem retorno do mesmo tamanho.',
    5: 'Você troca de trabalho ou de foco antes de colher o reconhecimento.',
    6: 'Você assume tarefas dos outros e ninguém percebe o tamanho disso.',
    7: 'Você sabe muito, mas guarda para si e não se posiciona.',
    8: 'Na hora de dizer o preço ou pedir aumento, você trava e aceita menos.',
    9: 'Você dá mais do que recebe e acha normal não ser retribuíd{o|a}.',
  },
  projetos: {
    1: 'Você espera a aprovação de alguém para começar.',
    2: 'Você depende de alguém para tocar o projeto, e ele para quando a pessoa some.',
    3: 'Você tem ideias demais e não escolhe uma.',
    4: 'Falta rotina: o projeto anda em picos e depois para.',
    5: 'Você abandona no meio quando aparece algo mais novo.',
    6: 'As necessidades da casa e da família sempre passam na frente.',
    7: 'Você estuda e planeja tanto que nunca chega a hora de lançar.',
    8: 'Você não acredita que o projeto possa dar dinheiro e não investe nele.',
    9: 'Você começa com tudo e larga antes de ver o resultado.',
  },
  recomeco: {
    1: 'Você espera alguém dizer o caminho certo em vez de escolher.',
    2: 'Você pede opinião a todo mundo e fica ainda mais confus{o|a}.',
    3: 'Você não consegue explicar nem para si o que quer agora.',
    4: 'Sem estrutura, cada semana começa do zero.',
    5: 'Você quer mudar tudo de uma vez e acaba não mudando nada.',
    6: 'Você reorganiza a vida em função dos outros, não de você.',
    7: 'Você se fecha e pensa sozinh{o|a} em vez de agir.',
    8: 'O medo de perder o pouco que tem impede o passo seguinte.',
    9: 'Você ainda carrega o que acabou e não abre espaço para o novo.',
  },
  amor: {
    1: 'Você espera o outro decidir pela relação e engole o que queria dizer.',
    2: 'Você se adapta tanto ao outro que acaba sumindo dentro da relação.',
    3: 'Você não diz o que sente, e o outro nunca sabe o que se passa com você.',
    4: 'Você entra em relações instáveis e gasta a energia tentando dar segurança a elas.',
    5: 'Quando a relação fica séria, algo em você quer fugir, ou você escolhe justamente quem foge.',
    6: 'Você cuida tanto do outro que esquece de ser cuidad{o|a}.',
    7: 'Você se fecha, e o outro sente que nunca chega de verdade até você.',
    8: 'Você aceita menos do que merece para não ficar sozinh{o|a}.',
    9: 'Você ainda carrega uma história que acabou, e ela ocupa o lugar de uma nova.',
  },
  familia: {
    1: 'Você cede em tudo em casa para evitar conflito e depois fica com a mágoa.',
    2: 'Você vira a ponte entre todo mundo, e ninguém faz a ponte por você.',
    3: 'O que machuca fica engolido, até explodir na hora errada.',
    4: 'A casa funciona porque você segura a rotina sozinh{o|a}.',
    5: 'Falta espaço para cada um, e qualquer detalhe vira briga.',
    6: 'Você cuida de todos e se sente culpad{o|a} quando pensa em si.',
    7: 'Você se fecha, e a família entende o seu silêncio como distância.',
    8: 'Você ajuda a família com dinheiro, e o dinheiro vira cobrança e mágoa.',
    9: 'Mágoas antigas voltam em toda conversa, como se nada tivesse sido resolvido.',
  },
};

/** A chave (prática) para trabalhar cada número no mapa completo. */
export const CHAVE_NUM: Record<number, { nome: string; pratica: string }> = {
  1: { nome: 'A Decisão', pratica: 'Por 7 dias, tome uma decisão pequena por dia sem pedir opinião a ninguém. À noite, anote como foi.' },
  2: { nome: 'A Parceria', pratica: 'Escolha uma pessoa de confiança e divida com ela uma tarefa que você sempre faz sozinh{o|a}. Combine prazo e o que cabe a cada um.' },
  3: { nome: 'A Voz', pratica: 'Diga em voz alta, para alguém, uma coisa que você quer e nunca pediu. Comece pela frase “eu preciso de…”.' },
  4: { nome: 'O Ritmo', pratica: 'Escolha um único hábito de 10 minutos e repita no mesmo horário por 7 dias seguidos, sem compensar dias perdidos.' },
  5: { nome: 'A Etapa', pratica: 'Antes de mudar de rumo, termine uma etapa pequena do que já começou. Só depois decida se segue ou troca.' },
  6: { nome: 'O Primeiro Lugar', pratica: 'Separe uma parte do seu dinheiro e uma hora do seu tempo para você antes de ajudar qualquer pessoa nesta semana.' },
  7: { nome: 'O Silêncio Útil', pratica: 'Escreva por 5 minutos, sem parar, o que você sente que precisa fazer. Faça o primeiro item da lista no mesmo dia.' },
  8: { nome: 'O Valor', pratica: 'Escreva o valor do seu trabalho e repita em voz alta até conseguir dizer sem oferecer desconto. Separe 10% de tudo que entrar antes de pagar qualquer conta.' },
  9: { nome: 'O Encerramento', pratica: 'Liste três coisas que já acabaram e ainda ocupam espaço na sua vida. Encerre uma delas esta semana: uma conversa, um objeto, uma pendência.' },
};
/** Chaves com a prática voltada para a área (quando existe); senão vale CHAVE_NUM. */
export const CHAVE_AREA: Partial<Record<Area, Record<number, { nome: string; pratica: string }>>> = {
  amor: {
    1: { nome: 'A Decisão', pratica: 'Por 7 dias, diga uma vez por dia o que você quer, sem esperar que adivinhem: um programa, um carinho, um limite. À noite, anote como foi.' },
    2: { nome: 'A Parceria', pratica: 'Escreva três coisas que você deixou de fazer por você para caber numa relação. Retome uma delas nesta semana.' },
    3: { nome: 'A Voz', pratica: 'Diga em voz alta, para quem importa, uma coisa que você sente e nunca disse. Comece pela frase “eu sinto que…”.' },
    4: { nome: 'O Ritmo', pratica: 'Escolha um gesto pequeno de cuidado (uma mensagem, um café, uma conversa sem celular) e repita no mesmo horário por 7 dias seguidos.' },
    5: { nome: 'A Etapa', pratica: 'Antes de sair de uma relação ou de um encontro por impulso, espere 48 horas e escreva o que você está sentindo. Só depois decida.' },
    6: { nome: 'O Primeiro Lugar', pratica: 'Nesta semana, peça uma coisa para você antes de fazer algo pelo outro. Observe quem continua ao seu lado quando você também pede.' },
    7: { nome: 'O Silêncio Útil', pratica: 'Escreva por 5 minutos, sem parar, o que você sente e não mostra. Escolha uma frase dessa lista e conte para alguém de confiança no mesmo dia.' },
    8: { nome: 'O Valor', pratica: 'Escreva três coisas que você não aceita mais numa relação. Leia a lista antes de responder a próxima mensagem que mexer com você.' },
    9: { nome: 'O Encerramento', pratica: 'Escreva uma carta para a história que acabou, com tudo o que ficou preso. Não envie. Depois guarde ou rasgue, e observe o que ficou mais leve.' },
  },
  familia: {
    1: { nome: 'A Decisão', pratica: 'Por 7 dias, dê a sua opinião uma vez por dia em casa, sem pedir desculpa por ela. À noite, anote como foi.' },
    2: { nome: 'A Parceria', pratica: 'Escolha uma pessoa da família e combine com ela uma tarefa para fazerem juntos nesta semana, com dia e hora.' },
    3: { nome: 'A Voz', pratica: 'Diga para alguém da família uma coisa que magoou você, com calma, começando por “eu senti que…” e não por “você sempre…”.' },
    4: { nome: 'O Ritmo', pratica: 'Crie um momento fixo da família (uma refeição sem celular, um café no domingo) e repita por duas semanas.' },
    5: { nome: 'A Etapa', pratica: 'Na próxima discussão, peça uma pausa de 20 minutos antes de responder. Volte à conversa só depois.' },
    6: { nome: 'O Primeiro Lugar', pratica: 'Separe uma hora da semana só para você e avise a família com antecedência. Mantenha mesmo que alguém reclame.' },
    7: { nome: 'O Silêncio Útil', pratica: 'Escreva o que você sente e não diz em casa. Escolha uma frase e compartilhe com uma pessoa da família ainda nesta semana.' },
    8: { nome: 'O Valor', pratica: 'Defina quanto você pode ajudar a família este mês, em dinheiro e em tempo, e avise antes que peçam.' },
    9: { nome: 'O Encerramento', pratica: 'Escolha uma mágoa antiga com alguém da família e decida: conversar sobre ela ou deixar ir. Faça uma das duas nesta semana.' },
  },
};
export const chaveDe = (area: Area, n: number) => CHAVE_AREA[area]?.[n] ?? CHAVE_NUM[n];
const CHAVE_TENSAO = { nome: 'O Alinhamento', pratica: 'Antes de responder “tá tudo bem”, diga uma frase sobre o que você realmente está sentindo ou querendo. Faça isso uma vez por dia.' };

/** Qual lição pesa mais em cada área (ordem de prioridade). */
export const PRIORIDADE: Record<Area, number[]> = {
  dinheiro: [8, 4, 1, 5, 6, 2, 3, 7, 9],
  reconhecimento: [1, 8, 3, 2, 4, 6, 5, 7, 9],
  projetos: [4, 1, 5, 8, 3, 7, 2, 6, 9],
  recomeco: [5, 9, 1, 7, 4, 8, 3, 2, 6],
  amor: [9, 3, 2, 6, 8, 7, 5, 1, 4],
  familia: [6, 2, 3, 9, 8, 4, 1, 7, 5],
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
  momento: Momento;
  janela: string;
  tempo: string;
  /** "Se nada mudar": 3 linhas de projeção. */
  futuro: string[];
  desejo: string;
  persona: Persona;
  fundo: string;
  efeito: string;
  tentativas: string[];
};

export type Momento = {
  idade: number;
  pinaculos: { n: number; de: number; ate: number | null; ausente: boolean }[];
  atual: number;
  fase: string;
  pede: string;
  desafio: { n: number; texto: string };
  /** Desafio de cada um dos 4 períodos (mesma divisão dos Pináculos). */
  desafios: { n: number; texto: string }[];
  liga: { texto: string; forte: boolean };
  tempoLinha: string;
  proximo: string;
};

/** O que cada Pináculo pede (fase da vida regida por um número). */
export const PINACULO: Record<number, string> = {
  1: 'independência: assumir as próprias decisões e o próprio dinheiro',
  2: 'parceria: crescer junto, sem se apagar para agradar',
  3: 'expressão: mostrar o que você sabe fazer e ser vist{o|a} por isso',
  4: 'construção: base, rotina e organização para o dinheiro parar de escapar',
  5: 'mudança: sair do que ficou pequeno e arriscar com critério',
  6: 'responsabilidade: cuidar de quem você ama sem deixar a sua vida para depois',
  7: 'aprofundamento: entender os próprios padrões antes do próximo passo',
  8: 'colheita material: cobrar, negociar e ocupar o lugar que é seu',
  9: 'encerramento: soltar o que já terminou para abrir espaço ao novo',
};

/** Desafio de cada período (diferença entre os números da data). */
const DESAFIO: Record<number, string> = {
  0: 'escolher. Com todas as portas abertas, o risco é não entrar em nenhuma',
  1: 'se afirmar sem medo de desagradar',
  2: 'não se apagar para evitar conflito',
  3: 'parar de se espalhar e terminar o que começa',
  4: 'largar a sensação de que tudo depende de você',
  5: 'usar a liberdade sem perder o controle do dinheiro',
  6: 'parar de se responsabilizar pela vida de todo mundo',
  7: 'confiar e pedir ajuda em vez de se isolar',
  8: 'ter uma relação com dinheiro sem medo e sem culpa',
};

const FASE = [
  { nome: 'fase de formação', texto: 'É agora que os padrões do nome se fixam. O que você destravar nesta fase deixa de se repetir pelo resto da vida.' },
  { nome: 'fase de construção', texto: 'É a fase de juntar e crescer. Por isso um bloqueio de prosperidade pesa tanto agora: cada ano travado é um ano a menos de construção.' },
  { nome: 'fase de firmar o que construiu', texto: 'Você já viu esse padrão voltar mais de uma vez. Não é azar: é a vibração do seu nome pedindo para ser trabalhada.' },
  { nome: 'fase de colheita', texto: 'O mapa diz que este é o tempo de colher o que é seu, e não de continuar carregando o que é dos outros.' },
];

export function momento(r: Respostas, ausentes: number[], b1: { titulo: string; n: number } | undefined, caminho: number, hoje = new Date()): Momento {
  const g = r.genero;
  const anos = idade({ dia: r.dia, mes: r.mes, ano: r.ano }, hoje);
  const b = (n: number) => reduzir(n, false);
  const M = b(r.mes);
  const D = b(r.dia);
  const A = b(String(r.ano).split('').reduce((s, x) => s + Number(x), 0));
  const p1 = reduzir(M + D);
  const p2 = reduzir(D + A);
  const p3 = reduzir(b(p1) + b(p2));
  const p4 = reduzir(M + A);
  const des = [Math.abs(M - D), Math.abs(D - A), 0, Math.abs(M - A)];
  des[2] = Math.abs(des[0] - des[1]);
  const fim1 = 36 - b(caminho);
  const limites = [fim1, fim1 + 9, fim1 + 18];
  const pinaculos = [p1, p2, p3, p4].map((n, i) => ({ n, de: i === 0 ? 0 : limites[i - 1] + 1, ate: i < 3 ? limites[i] : null, ausente: ausentes.includes(b(n)) }));
  const atual = anos <= limites[0] ? 0 : anos <= limites[1] ? 1 : anos <= limites[2] ? 2 : 3;
  const P = pinaculos[atual];
  const dn = des[atual];
  const titulo = b1 ? b1.titulo.replace(/^./, (c) => c.toLowerCase()) : '';
  let liga = { texto: '', forte: false };
  if (P.ausente)
    liga = { texto: `Este período vibra no ${P.n}, e o ${b(P.n)} é justamente um número que falta no seu nome. A vida está pedindo uma energia que o seu nome não tem. É por isso que o bloqueio pesa mais agora do que antes.`, forte: true };
  else if (dn > 0 && ausentes.includes(dn))
    liga = { texto: `O desafio deste período é o ${dn}, e o ${dn} também falta no seu nome. O mesmo ponto aparece duas vezes no seu mapa: não é coincidência que ele esteja travando agora.`, forte: true };
  else if (titulo)
    liga = { texto: `Repare como o desafio deste período conversa com o seu bloqueio principal, ${titulo}: os dois pedem a mesma virada.`, forte: false };
  const t = r.tempo;
  const tempoLinha =
    t === 3 ? 'Você disse que vive isso desde que se lembra. Faz sentido: bloqueio de nome vem com o nome, desde o primeiro dia.'
    : t === 2 ? `Mais de três anos, nos seus ${anos} anos de vida: tempo suficiente para deixar de ser fase e virar padrão.`
    : t === 1 ? 'Um ou dois anos é o tempo que um bloqueio leva para sair do acaso e começar a se repetir.'
    : t === 0 ? 'Se começou há poucos meses, é o melhor momento para agir: o padrão ainda não se fixou.'
    : '';
  const proximo = atual < 3 ? `Em ${r.ano + limites[atual] + 1} você entra no próximo período, guiado pelo ${pinaculos[atual + 1].n}. O que não for destravado até lá tende a ir junto.` : '';
  return {
    idade: anos,
    pinaculos,
    atual,
    fase: gen(`${FASE[atual].nome}|${r.area === 'amor' || r.area === 'familia' ? FASE[atual].texto.replace('bloqueio de prosperidade', r.area === 'amor' ? 'bloqueio no amor' : 'bloqueio na família') : FASE[atual].texto}`, g),
    pede: gen(PINACULO[b(P.n)], g),
    desafio: { n: dn, texto: gen(DESAFIO[dn], g) },
    desafios: des.map((n) => ({ n, texto: gen(DESAFIO[n], g) })),
    liga: { texto: gen(liga.texto, g), forte: liga.forte },
    tempoLinha: gen(tempoLinha, g),
    proximo,
  };
}

/** Para onde o padrão vai se nada mudar (a 1ª linha usa o que a pessoa disse que mais pesa). */
const SE_NADA_MUDAR: Record<Area, string[]> = {
  dinheiro: ['O que entra continua indo para tapar buraco, e a reserva segue no zero.', 'O que hoje você adia vira “isso não é para mim” daqui a alguns anos.'],
  reconhecimento: ['Você continua entregando mais do que recebe, enquanto outros sobem no seu lugar.', 'O preço baixo e o “sim” fácil viram a sua reputação.'],
  projetos: ['A ideia continua na gaveta, e alguém faz antes de você.', 'Cada recomeço do zero gasta a energia que faltaria para terminar.'],
  recomeco: ['Mais um ano no automático, esperando uma hora certa que não chega.', 'A fase de transição vira o seu jeito de viver.'],
  amor: ['A próxima relação começa diferente e termina igual.', 'Você se acostuma a esperar pouco do amor, e passa a aceitar pouco.'],
  familia: ['Você continua segurando tudo até o corpo ou a cabeça cobrarem a conta.', 'As brigas de hoje viram a distância de amanhã, e um dia ninguém mais se procura.'],
};

/** O que está por trás de cada cena (uma leitura nova, não a repetição da resposta). */
export const FUNDO_CENA: Record<Area, string[]> = {
  dinheiro: [
    'Quando o dinheiro acaba antes do mês, você para de planejar e passa a só sobreviver. Sem perceber, cada decisão vira “o que dá para pagar agora”, e nunca “o que eu quero construir”.',
    'O mais pesado não é o imprevisto em si: é a sensação de que não adianta tentar guardar. Com o tempo, a gente para de tentar.',
    'Dívida que não sai do lugar não pesa só no bolso. Ela ocupa a cabeça antes de dormir, aparece em cada notificação do celular e tira a vontade de olhar para o futuro.',
    'Quando o esforço não vira reserva, nasce uma conclusão silenciosa: “para mim não dá”. E essa frase, repetida por anos, vira um teto.',
  ],
  reconhecimento: [
    'Cada vez que você cobra abaixo do que vale, ensina o outro a pagar menos. E o medo de perder o cliente acaba custando mais do que o próprio cliente.',
    'Quanto mais você assume sem pedir nada em troca, mais isso vira o esperado. O extra deixa de ser extra e passa a ser obrigação.',
    'Ver alguém menos preparado passar na frente machuca de um jeito difícil de explicar: começa a dar a sensação de que o problema é você.',
    'Quem resolve tudo calad{o|a} acaba invisível justamente por ser bo{m|a}. E a falta de reconhecimento vai virando cansaço.',
  ],
  projetos: [
    'Cada ano que a ideia passa na gaveta, ela pesa um pouco mais. Não é só um projeto parado: é uma versão sua que ainda não aconteceu.',
    'Toda vez que um começo não vai até o fim, a confiança em si mesm{o|a} perde um pouco. Depois de algumas vezes, você hesita até para começar.',
    'O seu projeto nunca é urgente para ninguém além de você. Por isso ele perde sempre para o que grita mais alto.',
  ],
  recomeco: [
    'Quando uma porta fecha, o maior risco não é a demora: é escolher a próxima no desespero, só para sair do vazio.',
    'A comparação com a vida dos outros rouba energia justamente do passo que tiraria você do lugar.',
    'O medo de errar de novo parece proteção, mas cobra caro: enquanto você espera ter certeza, a vida decide por você.',
  ],
  amor: [
    'Quando todas as histórias terminam do mesmo jeito, a pessoa troca, mas o roteiro fica. E enquanto o roteiro não muda, cada novo começo já carrega o mesmo fim.',
    'Ficar muito tempo sem ninguém não é falta de valor. Muitas vezes é um padrão de escolha e de defesa que se repete sem você perceber, e afasta justamente quem poderia ficar.',
    'O amor raramente acaba de uma vez. Ele esfria em pequenas faltas: uma conversa que não aconteceu, um carinho que ninguém pediu, uma mágoa guardada.',
    'Uma traição ou um abandono não machuca só no dia. Ele ensina você a se proteger, e essa proteção, com o tempo, fecha a porta para quem chega querendo ficar.',
  ],
  familia: [
    'Quem segura tudo acaba invisível justamente por fazer bem. E o cansaço de carregar a família vira irritação, culpa e solidão dentro da própria casa.',
    'Quando toda conversa vira briga, o assunto quase nunca é o problema. Existe algo antigo, não dito, que aparece em cada discussão.',
    'A distância com um filho raramente nasce de falta de amor. Ela nasce de dois jeitos diferentes de sentir e de falar, que ninguém ensinou a traduzir.',
    'O que não foi resolvido com mãe ou pai não fica no passado. Aparece no jeito de amar, de brigar e até de criar os próprios filhos.',
  ],
};

/** Como a consequência marcada respinga no resto da vida. */
export const EFEITO: Record<Area, string[]> = {
  dinheiro: [
    'O cansaço do trabalho já pesa. Somado ao aperto, ele rouba até o descanso dos dias de folga.',
    'Sem reserva, qualquer imprevisto vira crise, e a ansiedade fica de plantão o tempo todo.',
    'A conversa sobre dinheiro vira a mais difícil da casa, e o que deveria unir vira motivo de distância.',
    'Cada sonho adiado ensina você a querer menos, até o dia em que você para de sonhar para não se frustrar.',
  ],
  reconhecimento: [
    'Ganhar menos do que vale mexe com a autoestima: aos poucos, você começa a acreditar no preço que pagam por você.',
    'A cada oportunidade que não é sua, a vontade de se dedicar diminui, e isso começa a aparecer no seu trabalho também.',
    'O excesso de trabalho tira tempo da família, da saúde e de você, e nem o reconhecimento vem para compensar.',
    'Quando você duvida do seu valor, aceita menos em tudo: no trabalho, no dinheiro e até nas relações.',
  ],
  projetos: [
    'O tempo que passa não volta, e a sensação de atraso vai virando arrependimento.',
    'Sentir que você poderia mais e não consegue é uma frustração que aparece até nos dias bons.',
    'Cada recomeço do zero cansa mais que o anterior, até o dia em que você desiste de recomeçar.',
    'A comparação constante tira a alegria até das suas próprias conquistas.',
  ],
  recomeco: [
    'Sem rumo, os dias passam iguais e a sensação de vazio vai ocupando espaço.',
    'O medo de errar paralisa até as decisões pequenas, e a vida vai ficando menor.',
    'No automático, você cumpre tudo e não vive nada. Um dia vira semana, a semana vira ano.',
    'Ver a vida passar dá uma angústia que aparece à noite, quando tudo fica em silêncio.',
  ],
  amor: [
    'O medo de ficar sozinh{o|a} faz você aceitar menos, e aceitar menos é o caminho mais rápido para se sentir só mesmo acompanhad{o|a}.',
    'Cada história repetida tira um pouco da esperança, até você entrar na próxima já esperando o fim.',
    'Uma relação sem carinho cansa o corpo e a autoestima, e esse cansaço aparece no trabalho, na saúde e no humor.',
    'Sem confiança, você se protege de todo mundo, inclusive de quem chega para somar.',
  ],
  familia: [
    'O cansaço de carregar todo mundo vira irritação, e a irritação vira culpa: um ciclo que tira a sua paz até nos dias bons.',
    'Uma casa sem paz não deixa ninguém descansar. O estresse vai junto para o trabalho, para o sono e para a saúde.',
    'Cada encontro que não acontece deixa a família mais distante, até o dia em que só as datas obrigatórias juntam todo mundo.',
    'O que não é resolvido em você passa adiante. Os filhos aprendem mais com o que veem do que com o que ouvem.',
  ],
};

/** O que a pessoa provavelmente já tentou (ataca o sintoma, não a origem). */
export const TENTATIVAS: Record<Area, string[]> = {
  dinheiro: ['Cortar gastos', 'Fazer planilha', 'Trabalhar mais ou fazer bico'],
  reconhecimento: ['Trabalhar ainda mais', 'Fazer mais um curso', 'Esperar ser notad{o|a}'],
  projetos: ['Fazer listas e planos', 'Esperar a motivação certa', 'Recomeçar do zero'],
  recomeco: ['Pedir conselho a todo mundo', 'Esperar a hora certa', 'Mudar tudo de uma vez'],
  amor: ['Ter paciência e esperar o outro mudar', 'Mudar a si mesm{o|a} para agradar', 'Desistir do amor por um tempo'],
  familia: ['Engolir para evitar briga', 'Fazer tudo sozinh{o|a}', 'Se afastar para ter paz'],
};

type Persona = { dor: string; desejo: string; conquistas: [string, string, string] };

/** Dor concreta, desejo e conquistas por área e fase da vida (até 30 · 31–50 · 51+). Gênero vem por {o|a}. */
export const PERSONA: Record<Area, [Persona, Persona, Persona]> = {
  dinheiro: [
    { dor: 'Você mal começou a vida adulta e ela já parece ser só conta para pagar. Vê os outros viajando, mudando de casa, e você ainda fazendo conta para chegar ao fim do mês.', desejo: 'Sair do aperto agora, antes que ele vire o seu normal', conquistas: ['Chegar ao fim do mês com dinheiro sobrando', 'Começar a sua primeira reserva de verdade', 'Planejar uma viagem ou uma mudança sem medo da fatura'] },
    { dor: 'Dia 20 e você já está fazendo conta para o mercado. O que mais dói é dizer “esse mês não dá” para quem você ama.', desejo: 'Fazer a compra do mês sem calculadora na mão e ter uma reserva que aguente um imprevisto', conquistas: ['Dormir sem pensar na fatura', 'Dizer “sim” para os seus sem conferir o saldo antes', 'Ter uma reserva que segura um imprevisto'] },
    { dor: 'Uma vida inteira de trabalho e você ainda depende do próximo pagamento. A preocupação não é só com hoje: é com os próximos anos.', desejo: 'Ter tranquilidade nos próximos anos, sem depender de ninguém', conquistas: ['Ver o seu dinheiro organizado e sobrando', 'Ajudar a família sem se apertar', 'Viver os próximos anos com tranquilidade'] },
  ],
  reconhecimento: [
    { dor: 'Você entrega mais do que pedem e vê alguém com menos esforço ser lembrad{o|a} primeiro. Parece que o seu talento está ficando para trás.', desejo: 'Ser vist{o|a} pelo que entrega e ganhar à altura disso', conquistas: ['Falar o seu preço sem pedir desculpa', 'Ser lembrad{o|a} quando surge a oportunidade', 'Ver o seu ganho crescer junto com o seu trabalho'] },
    { dor: 'Anos de dedicação, e o que você ganha não acompanhou nem de perto. Você resolve, cobre, segura as pontas, e quem aparece é outra pessoa.', desejo: 'Cobrar o que você vale e ser reconhecid{o|a} pelo que construiu', conquistas: ['Pedir o aumento ou subir o preço com firmeza', 'Parar de aceitar trabalho por menos', 'Ser lembrad{o|a} pelo que você realmente entrega'] },
    { dor: 'Você tem uma experiência que pouca gente tem e, mesmo assim, sente que o mundo começou a olhar só para os mais novos.', desejo: 'Ser valorizad{o|a} pela experiência que levou a vida inteira para construir', conquistas: ['Cobrar pelo que você sabe, sem desconto', 'Ser procurad{o|a} pela sua experiência', 'Transformar o que você sabe em renda'] },
  ],
  projetos: [
    { dor: 'Você tem a ideia e tem a vontade, mas vê o tempo passar enquanto outras pessoas fazem algo parecido primeiro.', desejo: 'Tirar a sua ideia do papel enquanto ela ainda é sua', conquistas: ['Começar e manter o ritmo', 'Terminar o que você começou', 'Ver o seu projeto virar renda'] },
    { dor: 'Entre trabalho, casa e família, o que é seu fica sempre para depois. E o depois já virou anos.', desejo: 'Ter, finalmente, algo que é seu andando', conquistas: ['Proteger tempo para o que é seu', 'Concluir etapas em vez de recomeçar do zero', 'Ver o seu projeto dar resultado'] },
    { dor: 'Aquele plano que você guardou a vida inteira ainda está esperando, e você sabe que o tempo não espera.', desejo: 'Realizar agora o que você adiou a vida inteira', conquistas: ['Tirar o plano antigo da gaveta', 'Fazer no seu ritmo, sem desistir no meio', 'Olhar para trás com orgulho do que fez'] },
  ],
  recomeco: [
    { dor: 'Todo mundo parece saber o que quer, e você ainda está tentando entender qual caminho é o seu.', desejo: 'Escolher o seu caminho com segurança e parar de se comparar', conquistas: ['Saber qual caminho combina com você', 'Decidir sem travar', 'Sentir que a vida voltou a andar'] },
    { dor: 'A vida mudou, e o que funcionava antes não serve mais. Recomeçar agora dá medo de perder o que você já construiu.', desejo: 'Recomeçar com direção, sem jogar fora o que você construiu', conquistas: ['Clareza do próximo passo', 'Coragem para mudar com critério', 'Uma fase nova que faça sentido'] },
    { dor: 'Uma fase da vida acabou, e fica a pergunta: e agora, o que é meu daqui para a frente?', desejo: 'Viver os próximos anos de um jeito que seja seu', conquistas: ['Descobrir o que você quer para esta fase', 'Soltar o que já acabou', 'Começar algo novo com tranquilidade'] },
  ],
  amor: [
    { dor: 'Você vê todo mundo em volta se acertando, namorando, casando, e se pergunta o que há de errado com você.', desejo: 'Viver um amor que dá certo, sem repetir as mesmas histórias', conquistas: ['Entender o padrão que se repete nas suas relações', 'Escolher melhor quem entra na sua vida', 'Viver uma relação leve, que soma'] },
    { dor: 'Você já amou, já se doou, já recomeçou. E a sensação é de que o amor dá certo para todo mundo, menos para você.', desejo: 'Ter ao seu lado alguém que fica, cuida e soma', conquistas: ['Parar de aceitar menos do que você merece', 'Ter de volta o carinho e a conversa', 'Construir uma relação com planos em comum'] },
    { dor: 'Depois de tudo o que você viveu, ficou a pergunta: ainda dá tempo de ser feliz no amor?', desejo: 'Viver os próximos anos com alguém que faça bem, ou em paz consigo', conquistas: ['Fazer as pazes com as histórias que acabaram', 'Abrir espaço para um amor maduro', 'Sentir-se querid{o|a} de novo'] },
  ],
  familia: [
    { dor: 'Você ama a sua família, mas a convivência pesa: cobranças, comparações e a sensação de nunca ser entendid{o|a}.', desejo: 'Ter paz em casa e ser entendid{o|a} por quem você ama', conquistas: ['Conversar sem que vire briga', 'Colocar limites sem culpa', 'Ter a sua casa como lugar de descanso'] },
    { dor: 'Você é quem segura tudo: casa, filhos, pais, contas. E quando você cai, não tem ninguém para segurar você.', desejo: 'Dividir o peso e ter de volta a paz dentro de casa', conquistas: ['Parar de carregar todo mundo sozinh{o|a}', 'Ter conversas difíceis sem briga', 'Ver a família mais unida'] },
    { dor: 'Você deu a vida pela família e hoje sente a distância: filhos ocupados, mágoas antigas, encontros que viraram obrigação.', desejo: 'Ter a família por perto e em paz', conquistas: ['Resolver mágoas que se arrastam há anos', 'Reaproximar quem se afastou', 'Viver os encontros de família com alegria'] },
  ],
};

/** Dias até o Ano Pessoal de referência começar (0 se já começou). */
export function diasParaAno(anoRef = ANO_REF, hoje = new Date()): number {
  const d = Math.ceil((new Date(anoRef, 0, 1).getTime() - hoje.getTime()) / 864e5);
  return d > 0 ? d : 0;
}

export type Bloqueio = {
  tipo: 'ausente' | 'sequencia' | 'caminho' | 'tensao' | 'excesso';
  n: number;
  /** Como o número aparece no visual: "8", "444", "3 × 8". */
  marca: string;
  origem: string;
  titulo: string;
  texto: string;
  /** Como aparece na área escolhida. */
  sintoma: string;
  chave: { nome: string; pratica: string };
};

export function diagnosticar(r: Respostas, anoRef = ANO_REF): Diagnostico {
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
  const cand: (Omit<Bloqueio, 'sintoma' | 'chave'> | null)[] = [
    licoes[0] ? { tipo: 'ausente', n: licoes[0].n, marca: String(licoes[0].n), origem: `O ${licoes[0].n} não aparece no seu nome`, titulo: licoes[0].titulo, texto: licoes[0].texto } : null,
    seqNums[0]
      ? (() => {
          const q = seqs.find((x) => x.numero === seqNums[0])!;
          return { tipo: 'sequencia', n: q.numero, marca: String(q.numero).repeat(Math.min(q.tamanho, 4)), origem: 'Número que se repete no triângulo do seu nome', titulo: SEQUENCIA[q.numero].titulo, texto: gen(SEQUENCIA[q.numero].texto, g) } as Bloqueio;
        })()
      : null,
    { tipo: 'caminho', n: C.n, marca: String(C.n), origem: `O lado difícil do seu Caminho ${C.n}`, titulo: trava.titulo, texto: trava.texto },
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
  const base = (n: number) => (n > 9 ? num(n).base ?? ((n - 1) % 9) + 1 : n);
  const bloqueios = cand
    .filter((b): b is Omit<Bloqueio, 'sintoma' | 'chave'> & Partial<Bloqueio> => !!b)
    .slice(0, 4)
    .map((b) => {
      const k = b.tipo === 'tensao' ? CHAVE_TENSAO : chaveDe(r.area, base(b.n));
      const sintoma = b.tipo === 'tensao' ? gen('Você diz que está tudo bem quando não está, e as pessoas acreditam.', g) : gen(SINTOMA[r.area][base(b.n)], g);
      return { ...b, sintoma, chave: { nome: k.nome, pratica: gen(k.pratica, g) } } as Bloqueio;
    });
  const tempo = r.tempo !== undefined ? TEMPO_FRASE[r.tempo] : '';
  const anoN = anoPessoal({ dia: r.dia, mes: r.mes, ano: r.ano }, anoRef).numero;
  return {
    momento: momento(r, ausentes, bloqueios[0], m.caminho.numero),
    tempo,
    triangulo: tri,
    sequencias: seqs,
    bloqueios,
    janela: gen(JANELA[anoN], g),
    ...(() => {
      const anos = idade({ dia: r.dia, mes: r.mes, ano: r.ano });
      const P = PERSONA[r.area][anos <= 30 ? 0 : anos <= 50 ? 1 : 2];
      const persona: Persona = { dor: gen(P.dor, g), desejo: gen(P.desejo, g), conquistas: P.conquistas.map((c) => gen(c, g)) as Persona['conquistas'] };
      return { persona, desejo: persona.desejo };
    })(),
    fundo: gen(FUNDO_CENA[r.area][r.cena] ?? '', g),
    efeito: gen(EFEITO[r.area][r.consequencia] ?? '', g),
    tentativas: TENTATIVAS[r.area].map((t) => gen(t, g)),
    futuro: [`Mais um ano de ${pesa.replace(/^(o|a|os|as) /, '').replace(' e a ', ' e ')}.`, ...SE_NADA_MUDAR[r.area].map((t) => gen(t, g))],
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
