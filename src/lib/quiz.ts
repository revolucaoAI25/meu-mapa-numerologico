import type { Area } from './numeros';

export type Genero = 'f' | 'm';
export type Civil = 1 | 2 | 3 | 4;

export type Respostas = {
  area: Area;
  cena: number;
  genero: Genero;
  dia: number;
  mes: number;
  ano: number;
  nome: string;
  civil: Civil;
  consequencia: number;
  intencao: number;
};

export const AREAS: Record<Area, { titulo: string; desc: string; icone: 'moedas' | 'estrela' | 'foguete' | 'ciclo'; tema: string }> = {
  dinheiro: { titulo: 'Dinheiro', desc: 'Quero ter mais espaço para escolher, além de pagar contas.', icone: 'moedas', tema: 'liberdade com o dinheiro' },
  reconhecimento: { titulo: 'Reconhecimento', desc: 'Quero que o valor do meu trabalho apareça no que recebo.', icone: 'estrela', tema: 'reconhecimento pelo trabalho' },
  projetos: { titulo: 'Projetos', desc: 'Quero tirar do papel algo importante para mim.', icone: 'foguete', tema: 'realização de projetos' },
  recomeco: { titulo: 'Recomeço', desc: 'Quero encontrar um rumo para a fase que estou vivendo.', icone: 'ciclo', tema: 'direção para recomeçar' },
};

export const AREA_IDS = Object.keys(AREAS) as Area[];

/**
 * Cenas da tela 2. `micro`: devolve a cena com uma nuance nova. `retrato`: como a cena volta no resultado,
 * em segunda pessoa e no presente ("Você apresenta o preço...").
 */
export const CENAS: Record<Area, { texto: string; micro: string; retrato: string }[]> = {
  dinheiro: [
    {
      texto: 'Recebo e quase tudo já tem dono.',
      micro:
        'O dinheiro chega e, antes de você sentir que ele é seu, já foi distribuído. Vale guardar essa diferença: ter renda e ter margem para escolher são experiências distintas.',
      retrato: 'O dinheiro entra e, em poucos dias, quase tudo já tem destino. Sobra pouco espaço para escolher.',
    },
    {
      texto: 'Quando consigo guardar um pouco, aparece um imprevisto.',
      micro:
        'Você já conseguiu começar a guardar. O que pesa é ver uma despesa levar embora algo que demorou para juntar. Vale guardar essa diferença: começar e conseguir manter são experiências distintas.',
      retrato: 'Você consegue juntar um pouco e, quando começa a respirar, um imprevisto leva embora o que demorou para guardar.',
    },
    {
      texto: 'Até para aceitar um convite simples, preciso olhar o saldo.',
      micro:
        'O peso não está só no valor do convite. Está em precisar fazer a conta antes de dizer sim a algo que deveria ser leve. Isso diz muito sobre a falta de margem, não sobre falta de controle.',
      retrato: 'Um convite simples chega e, antes da vontade, vem a conta: será que cabe no saldo?',
    },
    {
      texto: 'Trabalho o mês inteiro e continuo adiando algo importante para mim.',
      micro:
        'Você cumpre o que precisa ser cumprido. O que fica para depois é justamente o que é seu. Vale perceber que o adiamento não é falta de vontade: é a sua prioridade chegando sempre por último.',
      retrato: 'O mês passa, as contas são pagas, e aquilo que é importante para você volta mais uma vez para o fim da fila.',
    },
  ],
  reconhecimento: [
    {
      texto: 'Digo meu preço e já ofereço desconto.',
      micro:
        'O desconto aparece antes mesmo de alguém pedir. Vale observar esse instante: muitas vezes ele acontece durante o silêncio depois do preço, e não por causa de uma objeção real.',
      retrato: 'Você apresenta o preço, a pessoa faz uma pausa e o desconto aparece antes da resposta.',
    },
    {
      texto: 'Minhas responsabilidades aumentam e o que ganho continua igual.',
      micro:
        'O seu trabalho cresceu, e o acordo ficou parado no tempo. Vale guardar essa diferença: fazer mais e ser reconhecid{o|a} por fazer mais são coisas que nem sempre andam juntas sem uma conversa.',
      retrato: 'Você vai assumindo cada vez mais, e o que recebe continua no mesmo lugar, como se o acordo tivesse ficado parado no tempo.',
    },
    {
      texto: 'O que começou como favor virou obrigação.',
      micro:
        'Algo que você ofereceu com boa vontade passou a ser esperado. Vale perceber o momento em que isso mudou: um favor tem começo e fim, uma obrigação não.',
      retrato: 'Uma ajuda que você ofereceu de boa vontade virou parte do combinado, sem que ninguém tenha combinado nada.',
    },
    {
      texto: 'Entrego tudo pronto e pouca gente vê o trabalho que deu.',
      micro:
        'Quando a entrega chega redonda, o esforço fica invisível. Vale guardar isso: a qualidade do seu trabalho pode estar escondendo o tamanho dele.',
      retrato: 'Você entrega tudo pronto, redondo, e quase ninguém enxerga o trabalho que existiu até chegar ali.',
    },
  ],
  projetos: [
    {
      texto: 'O tempo que separo para mim acaba resolvendo coisas dos outros.',
      micro:
        'Você até reserva o tempo. O que acontece é que ele é o primeiro a ser emprestado. Vale perceber: o seu projeto não está sem tempo, está sem proteção.',
      retrato: 'Você separa um horário para o que é seu e, quando ele chega, alguém precisa de algo. O seu tempo vira o tempo dos outros.',
    },
    {
      texto: 'Começo com vontade e paro na primeira semana puxada.',
      micro:
        'Seu plano tem um jeito de começar. O que ainda merece atenção é como ele continua numa terça-feira em que quase nada sai como você esperava.',
      retrato: 'Você começa com vontade, e na primeira semana puxada o plano fica para quando der.',
    },
    {
      texto: 'Pesquiso tanto como começar que o primeiro passo fica para depois.',
      micro:
        'A pesquisa parece preparação, e em parte é. Vale perceber o ponto em que ela passa a ocupar o lugar do primeiro passo: aprender mais começa a ser uma forma de esperar.',
      retrato: 'Você pesquisa, compara, anota, e o primeiro passo continua esperando a hora em que tudo estiver claro.',
    },
  ],
  recomeco: [
    {
      texto: 'Minha rotina mudou e ainda estou tentando encontrar meu lugar.',
      micro:
        'O que mudou foi a rotina, e ela levava junto uma parte de quem você era nos dias. Vale guardar isso: procurar o seu lugar não é estar perdid{o|a}, é estar se reconstruindo.',
      retrato: 'A rotina mudou e, com ela, os lugares onde você se reconhecia. Agora você procura onde se encaixar de novo.',
    },
    {
      texto: 'Tenho caminhos demais na cabeça.',
      micro:
        'Ter muitas possibilidades parece liberdade, mas às vezes paralisa. Vale perceber: talvez não falte direção, e sim permissão para deixar algumas opções para depois.',
      retrato: 'São muitos caminhos possíveis na cabeça ao mesmo tempo, e escolher um parece abrir mão de todos os outros.',
    },
    {
      texto: 'Sei o que quero deixar para trás. O difícil é decidir por onde começar.',
      micro:
        'Você já fez a parte que muita gente não faz: reconhecer o que não serve mais. O que falta não é coragem para sair, é clareza sobre a primeira porta.',
      retrato: 'Você já sabe o que quer deixar para trás. O que ainda não está claro é qual porta abrir primeiro.',
    },
  ],
};

/** Tela 8: o que mais pesa (consequência) e o que começar nos próximos sete dias (intenção). */
export const CONSEQUENCIAS: Record<Area, string[]> = {
  dinheiro: ['Adiar algo importante', 'Preocupar-me com imprevistos', 'Evitar uma conversa em casa', 'Ter dificuldade para enxergar o que construí'],
  reconhecimento: ['Aceitar trabalho por menos', 'Criar expectativa de desconto', 'Perder tempo para outros projetos', 'Sair pensando no que queria ter dito'],
  projetos: ['Perder o embalo', 'Ver o meu tempo desaparecer', 'Acumular começos', 'Adiar algo pessoal'],
  recomeco: ['Ficar sem direção', 'Adiar decisões', 'Comparar tudo com a fase anterior', 'Tentar resolver tudo de uma vez'],
};

/** Como a consequência entra no texto: "o que mais pesa é ..." */
export const CONSEQUENCIA_FRASE: Record<Area, string[]> = {
  dinheiro: [
    'adiar mais uma vez algo que é importante para você',
    'viver com a preocupação de que o próximo imprevisto vai chegar',
    'evitar uma conversa sobre dinheiro em casa',
    'não conseguir enxergar o quanto você já construiu',
  ],
  reconhecimento: [
    'aceitar trabalho por menos do que ele vale',
    'ver as pessoas passarem a esperar o desconto',
    'perder o tempo que seria dos seus próprios projetos',
    'sair da conversa pensando no que gostaria de ter dito',
  ],
  projetos: ['perder o embalo do começo', 'ver o seu tempo desaparecer', 'acumular começos sem conclusão', 'adiar algo que é só seu'],
  recomeco: ['ficar sem direção', 'adiar decisões importantes', 'comparar tudo com a fase anterior', 'tentar resolver tudo de uma vez'],
};

export type Chave = { nome: string; pratica: string };

/** Intenção para os próximos sete dias + a chave prática correspondente. */
export const INTENCOES: Record<Area, { texto: string; frase: string; chave: Chave }[]> = {
  dinheiro: [
    {
      texto: 'Escolher uma prioridade',
      frase: 'escolher uma prioridade e dar a ela um lugar no seu dinheiro',
      chave: {
        nome: 'A Escolha',
        pratica:
          'Escreva num papel uma única prioridade para os próximos 30 dias. Antes do próximo gasto que não for essencial, leia o papel e decida com ele em mãos. Depois, observe como foi escolher com a sua prioridade à vista.',
      },
    },
    {
      texto: 'Conversar sobre uma despesa',
      frase: 'conversar sobre uma despesa que está pesando',
      chave: {
        nome: 'A Conversa',
        pratica:
          'Escolha uma despesa e um momento calmo. Comece pela frase “quero combinar uma coisa com você” e diga o que você precisa. Depois, observe o que mudou só por ter colocado o assunto na mesa.',
      },
    },
    {
      texto: 'Retomar um plano',
      frase: 'retomar um plano que ficou parado',
      chave: {
        nome: 'O Retorno',
        pratica:
          'Escolha o plano que ficou parado e defina o menor passo possível para ele nesta semana, de até 15 minutos. Faça só esse passo. Depois, observe se o plano pareceu mais perto.',
      },
    },
  ],
  reconhecimento: [
    {
      texto: 'Falar o preço e esperar',
      frase: 'terminar a sua frase e dar ao outro tempo para responder',
      chave: {
        nome: 'A Voz',
        pratica:
          'Na próxima proposta, diga o valor e o que está incluído. Faça uma pausa. Mais tarde, observe o que aconteceu quando cada um teve espaço para dizer a sua parte.',
      },
    },
    {
      texto: 'Combinar o que está incluído',
      frase: 'deixar claro o que está incluído no seu trabalho',
      chave: {
        nome: 'O Combinado',
        pratica:
          'Antes da próxima entrega, escreva em três linhas o que está incluído e o que fica fora. Envie ou fale isso antes de começar. Depois, observe como a conversa fica mais leve quando o limite já foi dito.',
      },
    },
    {
      texto: 'Definir um limite',
      frase: 'definir um limite claro',
      chave: {
        nome: 'O Limite',
        pratica:
          'Escolha um pedido que costuma chegar de graça e prepare uma frase curta para ele: “Isso eu consigo fazer como um serviço à parte.” Use na próxima vez. Depois, observe o que sentiu ao dizer.',
      },
    },
  ],
  projetos: [
    {
      texto: 'Proteger um horário',
      frase: 'proteger um horário que seja só do seu projeto',
      chave: {
        nome: 'O Horário',
        pratica:
          'Escolha dois horários de 30 minutos nesta semana e trate cada um como um compromisso com outra pessoa: com hora marcada e sem remarcar por qualquer coisa. Depois, observe o que você conseguiu fazer com o tempo protegido.',
      },
    },
    {
      texto: 'Retomar de onde parou',
      frase: 'retomar o projeto exatamente de onde ele parou',
      chave: {
        nome: 'O Fio',
        pratica:
          'Abra o projeto e procure a última coisa que você fez nele. Não recomece do zero: faça só a próxima tarefa depois daquela. Depois, observe como é continuar em vez de começar de novo.',
      },
    },
    {
      texto: 'Concluir uma parte pequena',
      frase: 'concluir uma parte pequena do projeto',
      chave: {
        nome: 'A Conclusão',
        pratica:
          'Escolha uma parte do projeto que caiba em uma hora e termine essa parte, mesmo que não fique perfeita. Depois, observe a diferença entre algo começado e algo concluído.',
      },
    },
  ],
  recomeco: [
    {
      texto: 'Experimentar um caminho',
      frase: 'experimentar um dos caminhos por um tempo curto',
      chave: {
        nome: 'O Teste',
        pratica:
          'Escolha um dos caminhos e faça um teste de sete dias: uma conversa, uma aula, uma visita, uma tentativa pequena. Depois, observe o que o teste mostrou e que a cabeça sozinha não mostrava.',
      },
    },
    {
      texto: 'Escolher uma prioridade',
      frase: 'escolher uma prioridade para esta fase',
      chave: {
        nome: 'A Bússola',
        pratica:
          'Escreva os caminhos que estão na sua cabeça. Circule um só para os próximos 30 dias e guarde os outros numa lista de “depois”, sem jogar fora. Depois, observe o espaço que se abre quando você decide pelo agora.',
      },
    },
    {
      texto: 'Retomar algo significativo',
      frase: 'retomar algo que já fez sentido para você',
      chave: {
        nome: 'A Raiz',
        pratica:
          'Lembre de algo que você fazia e que fazia bem a você: um hábito, um encontro, um interesse. Faça uma versão pequena dele nesta semana. Depois, observe que parte de você voltou junto.',
      },
    },
  ],
};

export const CIVIS: { v: Civil; texto: string }[] = [
  { v: 1, texto: 'Solteir{o|a}' },
  { v: 2, texto: 'Casad{o|a} ou em união estável' },
  { v: 3, texto: 'Separad{o|a} ou divorciad{o|a}' },
  { v: 4, texto: 'Viúv{o|a}' },
];

export const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

/** Troca {o|a} pela forma do gênero ({o|a} → "o" ou "a"). Sem gênero, usa o masculino genérico apenas como fallback. */
export const gen = (s: string, g?: Genero) => s.replace(/\{([^|}]*)\|([^}]*)\}/g, (_, m: string, f: string) => (g === 'f' ? f : m));

/* ---------- Leitura compacta no link do checkout (sck) e no token de acesso ---------- */

const AREA_COD: Record<Area, string> = { dinheiro: 'd', reconhecimento: 'r', projetos: 'p', recomeco: 'n' };
const COD_AREA = Object.fromEntries(Object.entries(AREA_COD).map(([k, v]) => [v, k])) as Record<string, Area>;

/** "cdn_MARINA-SILVA_05041990-fr2r131": nome normalizado, data, gênero, estado civil, área, cena, consequência, intenção. */
export function codificar(r: Respostas): string {
  const nome = r.nome
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z\s]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 70);
  const d = `${String(r.dia).padStart(2, '0')}${String(r.mes).padStart(2, '0')}${r.ano}`;
  return `cdn_${nome}_${d}-${r.genero}${r.civil}${AREA_COD[r.area]}${r.cena}${r.consequencia}${r.intencao}`;
}

export function decodificar(s: string | null | undefined): Respostas | null {
  const m = /cdn_([A-Z-]+)_(\d{2})(\d{2})(\d{4})-([fm])([1-4])([drpn])(\d)(\d)(\d)/i.exec(String(s ?? ''));
  if (!m) return null;
  const area = COD_AREA[m[7].toLowerCase()];
  const r: Respostas = {
    nome: m[1].toUpperCase().replace(/-/g, ' '),
    dia: Number(m[2]),
    mes: Number(m[3]),
    ano: Number(m[4]),
    genero: m[5].toLowerCase() as Genero,
    civil: Number(m[6]) as Civil,
    area,
    cena: Number(m[8]),
    consequencia: Number(m[9]),
    intencao: Number(m[10]),
  };
  if (!CENAS[area][r.cena] || !CONSEQUENCIAS[area][r.consequencia] || !INTENCOES[area][r.intencao]) return null;
  return r;
}
