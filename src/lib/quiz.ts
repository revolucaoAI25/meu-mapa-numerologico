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
  /** Há quanto tempo vive a situação (0–3). Opcional para leituras antigas. */
  tempo?: number;
};

export const TEMPOS = ['Há poucos meses', 'Há 1 ou 2 anos', 'Há mais de 3 anos', 'Desde que me lembro'];
/** Como o tempo entra no diagnóstico: "isso já dura ..." */
export const TEMPO_FRASE = ['alguns meses', 'um ou dois anos', 'mais de três anos', 'praticamente a vida toda'];

export const AREAS: Record<Area, { titulo: string; opcao: string; desc: string; icone: 'moedas' | 'estrela' | 'foguete' | 'ciclo' | 'coracao' | 'casa'; tema: string }> = {
  dinheiro: { titulo: 'Dinheiro', opcao: 'Falta de dinheiro', desc: 'Pago as contas e não sobra nada. Ou nem as contas fecham.', icone: 'moedas', tema: 'liberdade com o dinheiro' },
  reconhecimento: { titulo: 'Reconhecimento', opcao: 'Ganho menos do que mereço', desc: 'Trabalho muito, entrego bem e isso não aparece no que eu ganho.', icone: 'estrela', tema: 'reconhecimento pelo trabalho' },
  projetos: { titulo: 'Projetos', opcao: 'Meus planos não saem do papel', desc: 'Começo, paro no meio e vejo o tempo passar.', icone: 'foguete', tema: 'realização de projetos' },
  recomeco: { titulo: 'Recomeço', opcao: 'Perdi o rumo', desc: 'Minha vida mudou e não sei qual caminho seguir agora.', icone: 'ciclo', tema: 'direção para recomeçar' },
  amor: { titulo: 'Amor', opcao: 'Meu amor não dá certo', desc: 'Os relacionamentos acabam do mesmo jeito, ou a relação esfriou.', icone: 'coracao', tema: 'um amor que dá certo' },
  familia: { titulo: 'Família', opcao: 'Falta paz na minha família', desc: 'Carrego todo mundo nas costas, ou a convivência virou briga.', icone: 'casa', tema: 'paz na família' },
};

/** Áreas oferecidas na V1 do quiz (a V2 oferece também amor e família). */
export const AREAS_V1: Area[] = ['dinheiro', 'reconhecimento', 'projetos', 'recomeco'];

export const AREA_IDS = Object.keys(AREAS) as Area[];

/**
 * Cenas da tela 2. `micro`: devolve a cena com uma nuance nova. `retrato`: como a cena volta no resultado,
 * em segunda pessoa e no presente ("Você apresenta o preço...").
 */
export const CENAS: Record<Area, { texto: string; micro: string; retrato: string }[]> = {
  dinheiro: [
    {
      texto: 'O salário acaba antes do fim do mês.',
      micro:
        'O dinheiro chega e, antes de você sentir que ele é seu, já foi embora.',
      retrato: 'O dinheiro entra e, antes do fim do mês, já acabou. Sobra pouco espaço para escolher.',
    },
    {
      texto: 'Quando consigo guardar um pouco, aparece um imprevisto.',
      micro:
        'Você já conseguiu começar a guardar. O que pesa é ver uma despesa levar embora algo que demorou para juntar. Vale guardar essa diferença: começar e conseguir manter são experiências distintas.',
      retrato: 'Você consegue juntar um pouco e, quando começa a respirar, um imprevisto leva embora o que demorou para guardar.',
    },
    {
      texto: 'Tenho dívidas que não consigo quitar.',
      micro:
        'Você paga, renegocia, aperta, e a dívida continua lá.',
      retrato: 'As dívidas se acumulam e, por mais que você pague, parecem nunca sair do lugar.',
    },
    {
      texto: 'Trabalho muito e nunca consigo guardar nada.',
      micro:
        'O esforço é grande e a reserva continua em zero.',
      retrato: 'Você trabalha muito e, mês após mês, não sobra nada para guardar.',
    },
  ],
  reconhecimento: [
    {
      texto: 'Cobro barato e tenho medo de aumentar o preço.',
      micro:
        'O preço baixo parece segurança, mas vira teto.',
      retrato: 'Você sabe que cobra pouco, mas na hora de aumentar o preço vem o medo de perder o cliente.',
    },
    {
      texto: 'Faço mais que os outros e ganho igual ou menos.',
      micro:
        'O seu trabalho cresceu e o seu ganho ficou parado.',
      retrato: 'Você assume cada vez mais e o que recebe continua no mesmo lugar.',
    },
    {
      texto: 'Vejo gente menos preparada crescendo antes de mim.',
      micro:
        'Competência você tem. O que falta é ela ser vista.',
      retrato: 'Você vê pessoas menos preparadas sendo promovidas, crescendo e ganhando mais.',
    },
    {
      texto: 'Ajudo todo mundo e ninguém reconhece.',
      micro:
        'Quando a entrega chega redonda, o esforço fica invisível.',
      retrato: 'Você resolve, ajuda, entrega, e quase ninguém enxerga o tamanho do que você faz.',
    },
  ],
  projetos: [
    {
      texto: 'Tenho uma ideia há anos e nunca tirei do papel.',
      micro:
        'A ideia continua viva. O que falta é o primeiro passo.',
      retrato: 'A ideia está aí há anos, e o primeiro passo continua esperando a hora certa.',
    },
    {
      texto: 'Começo as coisas e largo no meio do caminho.',
      micro:
        'Começar você sabe. O que trava é continuar.',
      retrato: 'Você começa com vontade e, na primeira semana puxada, o plano fica para quando der.',
    },
    {
      texto: 'Falta tempo e energia para o que é meu.',
      micro:
        'O seu projeto não está sem tempo, está sem proteção.',
      retrato: 'O seu tempo vai para o trabalho, a casa e os outros, e o que é seu fica sempre por último.',
    },
  ],
  recomeco: [
    {
      texto: 'Saí de um emprego ou relação e não sei por onde recomeçar.',
      micro:
        'Uma porta fechou. A próxima ainda não está clara.',
      retrato: 'Uma fase acabou e você ainda procura por onde recomeçar.',
    },
    {
      texto: 'Sinto que a minha vida parou enquanto a dos outros anda.',
      micro:
        'A sensação de estar parado pesa mais do que o tempo real.',
      retrato: 'Você olha em volta e sente que todos avançam, enquanto a sua vida parece parada.',
    },
    {
      texto: 'Quero mudar de vida, mas tenho medo de errar de novo.',
      micro:
        'A vontade de mudar está aí. O medo também.',
      retrato: 'Você quer mudar, mas o medo de errar de novo segura o passo.',
    },
  ],
  amor: [
    {
      texto: 'Todo relacionamento meu acaba do mesmo jeito.',
      micro: 'Pessoas diferentes, o mesmo final. Quando o roteiro se repete, a origem costuma estar em quem está presente em todas as histórias.',
      retrato: 'Os relacionamentos mudam de rosto, mas acabam sempre do mesmo jeito.',
    },
    {
      texto: 'Estou sem ninguém há muito tempo e não entendo por quê.',
      micro: 'Não falta valor em você. O que trava costuma ser um padrão que você ainda não enxergou.',
      retrato: 'O tempo passa, você se abre, tenta de novo, e o amor continua sem chegar.',
    },
    {
      texto: 'Estou numa relação, mas sinto que o amor esfriou.',
      micro: 'Vocês continuam juntos, mas cada vez mais distantes. A distância quase nunca começa de uma vez.',
      retrato: 'Vocês dividem a casa e a rotina, mas o carinho foi sumindo pelo caminho.',
    },
    {
      texto: 'Uma traição ou um abandono me marcou e eu não consigo seguir em frente.',
      micro: 'O que aconteceu acabou, mas continua decidindo por você quem entra e quem não entra na sua vida.',
      retrato: 'Uma traição ou um abandono ficou para trás, mas ainda pesa em cada nova tentativa.',
    },
  ],
  familia: [
    {
      texto: 'Eu carrego a família nas costas e ninguém percebe.',
      micro: 'Quem segura tudo raramente ouve a pergunta “e você, está bem?”.',
      retrato: 'Você resolve, paga, organiza e segura as pontas de todo mundo, e quase ninguém percebe o peso.',
    },
    {
      texto: 'Em casa, qualquer conversa vira briga.',
      micro: 'Quando toda conversa vira briga, o assunto já não importa: o que está em jogo é outra coisa.',
      retrato: 'Qualquer assunto vira discussão, e a casa que deveria ser descanso virou tensão.',
    },
    {
      texto: 'Não consigo me entender com meu filho ou minha filha.',
      micro: 'Você ama, se esforça, e mesmo assim parece que vocês falam línguas diferentes.',
      retrato: 'Você ama seu filho, mas a convivência virou cobrança, porta batida e silêncio.',
    },
    {
      texto: 'A relação com minha mãe ou meu pai me machuca até hoje.',
      micro: 'Algumas feridas não ficam no passado: aparecem em cada ligação e em cada encontro de família.',
      retrato: 'A relação com sua mãe ou seu pai ainda dói, e cada encontro reabre o que nunca foi resolvido.',
    },
  ],
};

/** Tela 8: o que mais pesa (consequência) e o que começar nos próximos sete dias (intenção). */
export const CONSEQUENCIAS: Record<Area, string[]> = {
  dinheiro: ['Viver no aperto, mesmo trabalhando muito', 'Não ter nenhuma reserva para emergência', 'Brigas e tensão em casa por dinheiro', 'Adiar meus sonhos ano após ano'],
  reconhecimento: ['Ganhar menos do que eu valho', 'Ver outros crescendo no meu lugar', 'Trabalhar demais e não ser lembrad{o|a}', 'Duvidar do meu próprio valor'],
  projetos: ['Ver o tempo passar e nada sair do papel', 'Sentir que desperdiço meu potencial', 'Recomeçar do zero toda vez', 'Me sentir para trás em relação aos outros'],
  recomeco: ['Me sentir perdid{o|a}, sem rumo', 'Medo de errar de novo', 'Viver no automático', 'Ver a vida passar e eu parad{o|a}'],
  amor: ['O medo de ficar sozinh{o|a} de vez', 'Repetir a mesma história com outra pessoa', 'Viver uma relação sem carinho', 'Não conseguir mais confiar em ninguém'],
  familia: ['Viver cansad{o|a} de carregar todo mundo', 'A casa sem paz', 'Ver a família se afastando', 'Repetir com meus filhos o que eu vivi'],
};

/** Como a consequência entra no texto: "o que mais pesa é ..." */
export const CONSEQUENCIA_FRASE: Record<Area, string[]> = {
  dinheiro: ['viver no aperto, mesmo trabalhando muito', 'não ter nenhuma reserva para emergência', 'as brigas e a tensão em casa por dinheiro', 'adiar seus sonhos ano após ano'],
  reconhecimento: ['ganhar menos do que você vale', 'ver outros crescendo no seu lugar', 'trabalhar demais e não ser lembrad{o|a}', 'duvidar do seu próprio valor'],
  projetos: ['ver o tempo passar e nada sair do papel', 'sentir que desperdiça seu potencial', 'recomeçar do zero toda vez', 'se sentir para trás em relação aos outros'],
  recomeco: ['se sentir perdid{o|a}, sem rumo', 'o medo de errar de novo', 'viver no automático', 'ver a vida passar e você parad{o|a}'],
  amor: ['o medo de ficar sozinh{o|a} de vez', 'repetir a mesma história com outra pessoa', 'viver uma relação sem carinho', 'não conseguir mais confiar em ninguém'],
  familia: ['viver cansad{o|a} de carregar todo mundo', 'viver numa casa sem paz', 'ver a família se afastando', 'repetir com os seus filhos o que você viveu'],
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
  amor: [
    {
      texto: 'Dizer o que eu sinto',
      frase: 'dizer com clareza o que você sente e o que você quer',
      chave: {
        nome: 'A Palavra',
        pratica:
          'Escolha uma coisa que você sente e nunca disse. Escreva em uma frase e diga em voz alta nesta semana, para quem importa ou para você mesm{o|a}. Depois, observe o que muda quando o que você sente deixa de ser segredo.',
      },
    },
    {
      texto: 'Enxergar o padrão',
      frase: 'enxergar o padrão que se repete nos seus relacionamentos',
      chave: {
        nome: 'O Espelho',
        pratica:
          'Escreva as suas últimas relações e, ao lado de cada uma, como ela terminou. Circule o que se repete. Depois, observe qual parte desse padrão depende de você.',
      },
    },
    {
      texto: 'Fechar uma história',
      frase: 'encerrar de verdade uma história que já acabou',
      chave: {
        nome: 'O Fim',
        pratica:
          'Escolha algo que ainda prende você a uma história que acabou: uma foto, uma conversa guardada, um hábito. Desfaça-se de uma coisa só nesta semana. Depois, observe o espaço que fica.',
      },
    },
  ],
  familia: [
    {
      texto: 'Dividir o peso',
      frase: 'dividir o peso que você carrega sozinh{o|a}',
      chave: {
        nome: 'A Divisão',
        pratica:
          'Escolha uma tarefa da casa ou da família que sempre fica com você e peça, com dia e jeito combinados, que outra pessoa assuma. Depois, observe como é não carregar tudo.',
      },
    },
    {
      texto: 'Conversar sem brigar',
      frase: 'ter uma conversa difícil sem que ela vire briga',
      chave: {
        nome: 'A Trégua',
        pratica:
          'Antes da próxima conversa difícil, combine uma regra: cada um fala até terminar, sem ser interrompido. Comece pela frase “eu quero entender o seu lado”. Depois, observe o tom da conversa.',
      },
    },
    {
      texto: 'Colocar um limite',
      frase: 'colocar um limite com quem sempre passa dele',
      chave: {
        nome: 'O Limite',
        pratica:
          'Pense num pedido que você sempre atende sem querer. Prepare uma frase curta e gentil para dizer não, e use na próxima vez. Depois, observe o que sentiu ao se colocar.',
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

const AREA_COD: Record<Area, string> = { dinheiro: 'd', reconhecimento: 'r', projetos: 'p', recomeco: 'n', amor: 'a', familia: 'f' };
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
  return `cdn_${nome}_${d}-${r.genero}${r.civil}${AREA_COD[r.area]}${r.cena}${r.consequencia}${r.intencao}${r.tempo ?? ''}`;
}

export function decodificar(s: string | null | undefined): Respostas | null {
  const m = /cdn_([A-Z-]+)_(\d{2})(\d{2})(\d{4})-([fm])([1-4])([drpnaf])(\d)(\d)(\d)([0-3])?/i.exec(String(s ?? ''));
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
    ...(m[11] ? { tempo: Number(m[11]) } : {}),
  };
  if (!CENAS[area][r.cena] || !CONSEQUENCIAS[area][r.consequencia] || !INTENCOES[area][r.intencao]) return null;
  return r;
}
