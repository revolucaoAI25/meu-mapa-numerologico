import type { Area } from './numeros';
import type { Print } from '@/config/oferta';

/**
 * Textos da V2 que interpretam as respostas sem repetir as palavras das alternativas.
 * Use sempre com gen(texto, genero).
 */

/** O problema dito de outro jeito. `faz` completa "o seu nome tem N bloqueios que ___"; `fato` é a frase afirmativa. */
export const PROBLEMA: Record<Area, { faz: string; fato: string }[]> = {
  dinheiro: [
    { faz: 'fazem o seu dinheiro acabar antes do mês', fato: 'O dinheiro acaba antes do mês' },
    { faz: 'fazem todo dinheiro guardado ir embora num imprevisto', fato: 'Todo dinheiro guardado vai embora num imprevisto' },
    { faz: 'prendem você nas dívidas', fato: 'As dívidas não diminuem' },
    { faz: 'fazem você trabalhar muito sem sobrar nada', fato: 'Você trabalha muito e não sobra nada' },
  ],
  reconhecimento: [
    { faz: 'fazem você cobrar menos do que vale', fato: 'Você cobra menos do que vale' },
    { faz: 'fazem você entregar mais e ganhar menos', fato: 'Você entrega mais e ganha menos' },
    { faz: 'deixam você para trás enquanto outros crescem', fato: 'Outros crescem e você fica para trás' },
    { faz: 'deixam o seu esforço invisível', fato: 'O seu esforço passa despercebido' },
  ],
  projetos: [
    { faz: 'prendem os seus planos no papel', fato: 'Os seus planos não saem do papel' },
    { faz: 'fazem você largar tudo no meio do caminho', fato: 'Você começa e larga no meio' },
    { faz: 'roubam o seu tempo e a sua energia', fato: 'Não sobra tempo nem energia para o que é seu' },
  ],
  recomeco: [
    { faz: 'deixam você sem saber por onde recomeçar', fato: 'Você não sabe por onde recomeçar' },
    { faz: 'deixam a sua vida parada', fato: 'A sua vida está parada' },
    { faz: 'fazem o medo decidir por você', fato: 'O medo decide por você' },
  ],
  amor: [
    { faz: 'fazem as suas relações terminarem sempre do mesmo jeito', fato: 'As suas relações terminam sempre do mesmo jeito' },
    { faz: 'afastam o amor da sua vida', fato: 'O amor não chega até você' },
    { faz: 'esfriam a sua relação', fato: 'A sua relação esfriou' },
    { faz: 'prendem você ao que te machucou', fato: 'O que te machucou ainda decide por você' },
  ],
  familia: [
    { faz: 'colocam a família inteira nas suas costas', fato: 'A família inteira está nas suas costas' },
    { faz: 'transformam a sua casa num lugar de briga', fato: 'A sua casa virou lugar de briga' },
    { faz: 'afastam você do seu filho', fato: 'Você e o seu filho estão cada vez mais longe' },
    { faz: 'mantêm aberta a ferida com a sua mãe ou o seu pai', fato: 'A ferida com a sua mãe ou o seu pai continua aberta' },
  ],
};

/** "O que está acontecendo": a cena descrita por dentro, como quem entendeu a pessoa. */
export const ESPELHO: Record<Area, string[]> = {
  dinheiro: [
    'Você não gasta à toa. Mesmo assim, na metade do mês já está fazendo conta e escolhendo o que pagar primeiro. **O problema não é o quanto entra: é que o dinheiro nunca chega a ficar.**',
    'Toda vez que você começa a respirar, alguma coisa quebra, alguém adoece ou chega uma conta que ninguém esperava. **Acontece vezes demais para ser azar.**',
    'Você paga uma e aparece outra. Os juros comem o que você poderia guardar, e a sensação é de correr sem sair do lugar. **Dívida que não fecha quase nunca é só falta de dinheiro.**',
    'Você acorda cedo, dá conta de tudo e, quando olha para trás, não vê nada construído. **O esforço é real. O que falta é ele virar algo que fica com você.**',
  ],
  reconhecimento: [
    'Você sabe que o seu trabalho é bom, mas na hora de dizer o preço a voz trava. Você baixa antes que peçam, e depois sente que trabalhou de graça. **Não é falta de talento: é o seu valor que não aparece.**',
    'Você resolve o que os outros deixam para trás e assume o que não é seu. E no fim do mês o retorno é o mesmo de quem faz o mínimo. **Esforço que ninguém enxerga não vira dinheiro.**',
    'Você se prepara, estuda, se dedica, e vê as oportunidades indo para quem sabe menos. **Não é falta de capacidade: alguma coisa esconde o seu valor.**',
    'Você é quem todo mundo procura quando precisa. Mas quando chega a sua vez, quase ninguém lembra. **Dar sem receber de volta cansa, e esse cansaço vira mágoa.**',
  ],
  projetos: [
    'Existe um plano que mora na sua cabeça há anos. Você sabe o que faria, mas sempre aparece um motivo para deixar para depois. **E cada ano que passa pesa um pouco mais.**',
    'Você começa com vontade e, em algum ponto, a energia some. Depois vem a culpa, e com ela a ideia de que você nunca termina nada. **Não é preguiça: é um padrão que se repete.**',
    'O seu dia é engolido pelas obrigações e pelos outros. Quando sobra tempo, falta energia. **O que é seu fica sempre para o fim da fila.**',
  ],
  recomeco: [
    'Uma fase acabou e deixou um vazio. Você sabe que precisa seguir, mas não sabe para onde, e cada caminho parece arriscado demais. **Falta uma direção, não coragem.**',
    'Você olha em volta e vê todo mundo andando: mudando, crescendo, conquistando. E a sua vida parece ter parado sem você pedir. **Não é atraso: é um ciclo travado.**',
    'A vontade de mudar está aí há tempo. Mas a lembrança do que deu errado fala mais alto, e você fica onde está, mesmo sem estar bem. **O medo virou quem decide.**',
  ],
  amor: [
    'No começo parece diferente: você se entrega, acredita, faz planos. Depois de um tempo, voltam a mesma distância, as mesmas brigas, o mesmo final. **A pessoa muda, mas a história se repete. E isso não é coincidência.**',
    'Você tem muito amor para dar e não entende por que ninguém fica. Os encontros não andam, as conversas morrem, e aos poucos você começa a achar que o problema é você. **Não é. Mas existe um padrão afastando quem poderia ficar.**',
    'Vocês ainda dividem a casa, a rotina e as contas. Mas o carinho ficou raro, as conversas viraram só assunto de casa, e às vezes você se sente só mesmo com alguém do lado. **Amor não acaba de uma vez: ele esfria aos poucos.**',
    'O que aconteceu ficou para trás, mas a desconfiança ficou com você. Você se protege antes de se machucar, e essa proteção afasta até quem chega com boas intenções. **A ferida virou um muro.**',
  ],
  familia: [
    'Você é quem resolve, quem paga, quem lembra e quem segura as pontas. Se você para, tudo para. E quase ninguém pergunta como você está. **Ser forte o tempo todo tem um preço.**',
    'Basta um comentário para virar discussão. Você já chega em casa tens{o|a}, medindo cada palavra. **A casa que devia ser descanso virou o lugar mais cansativo do seu dia.**',
    'Você ama, se preocupa, tenta conversar, e recebe resposta curta, porta fechada ou silêncio. Parece que vocês falam línguas diferentes. **E a cada dia a distância cresce um pouco.**',
    'Você cresceu e seguiu a vida, mas uma ligação, um almoço de família ou uma frase sem pensar ainda abre a mesma ferida. **Uma parte de você continua esperando algo que nunca veio.**',
  ],
};

/** "O que isso já está custando": o sentimento de fundo de cada resposta da última pergunta. */
export const FUNDO_V2: Record<Area, string[]> = {
  dinheiro: [
    'O que mais pesa não é a conta: é o cansaço de trabalhar tanto e sentir que nunca é suficiente.',
    'O que tira o seu sono é saber que, se acontecer qualquer coisa, você não tem para onde correr.',
    'O dinheiro entrou dentro de casa e trouxe junto a tensão: conversa que vira cobrança e um clima que ninguém merece.',
    'O que mais dói é ver os anos passando e os seus planos ficando sempre para o ano que vem.',
  ],
  reconhecimento: [
    'Por trás disso existe uma ferida: sentir que o que você entrega vale mais do que o que você recebe.',
    'Ver outras pessoas chegando onde você queria estar dói duas vezes: pela chance perdida e pela pergunta “por que não eu?”.',
    'Ser esquecid{o|a} depois de dar tanto machuca mais do que qualquer crítica.',
    'O pior não é o que os outros pensam: é a voz dentro de você que começou a acreditar que talvez você não seja capaz.',
  ],
  projetos: [
    'O que pesa é a sensação de que o tempo está passando e a sua vida está esperando.',
    'Existe uma frustração silenciosa: saber que você pode muito mais do que está vivendo.',
    'Cada recomeço tira um pouco da sua confiança, e você já não sabe se dessa vez vai ser diferente.',
    'Comparar a sua vida com a dos outros virou rotina, e a comparação sempre termina com você se sentindo para trás.',
  ],
  recomeco: [
    'Por dentro existe uma pergunta sem resposta: quem eu sou agora, e o que eu quero daqui para a frente?',
    'O medo de errar de novo virou um freio: ele protege, mas também prende.',
    'Os dias se repetem, você cumpre tudo, mas sem sentir que está vivendo de verdade.',
    'O que dói é ver a vida acontecendo para todo mundo, menos para você.',
  ],
  amor: [
    'No fundo, o que assusta não é terminar: é a ideia de que talvez seja sempre assim, e de envelhecer sem ninguém do lado.',
    'Cada vez que a história se repete, você confia um pouco menos em si mesm{o|a} e nas suas escolhas.',
    'Falta de carinho dói em silêncio: você continua ali, mas vai se apagando aos poucos.',
    'Viver com o pé atrás cansa: você quer se entregar, mas uma parte de você não deixa.',
  ],
  familia: [
    'Você está cansad{o|a}, e não é de hoje. É o cansaço de quem cuida de todo mundo e não tem ninguém para cuidar de si.',
    'O que mais pesa é não ter um lugar de descanso: nem em casa você consegue baixar a guarda.',
    'Dói ver a família, que devia ser porto seguro, virar um grupo que só se encontra por obrigação.',
    'O seu maior medo é passar para os seus filhos a mesma dor que você recebeu.',
  ],
};

/** Leitura do tempo (índice de TEMPOS), sem repetir a alternativa. */
export const TEMPO_INF = [
  'Começou há pouco, e é justamente agora, antes de virar costume, que fica mais fácil cortar esse padrão.',
  'Já faz tempo suficiente para você ter percebido: isso não é coincidência, é repetição.',
  'Depois de tanto tempo, isso deixou de ser uma fase: virou o seu jeito de viver essa parte da vida.',
  'Se isso acompanha você desde sempre, não começou com nenhuma pessoa ou situação: começou em você, no seu nome.',
];

/** Como o mapa resolve, dito para cada área. */
export const COMO_RESOLVE: Record<Area, string> = {
  dinheiro: 'Você entende por que o dinheiro não fica com você e o que mudar, na prática, para ele começar a ficar.',
  reconhecimento: 'Você entende por que o seu valor não aparece e como se posicionar para ser vist{o|a} e bem pag{o|a}.',
  projetos: 'Você entende o que faz você parar no meio e como levar um plano até o fim.',
  recomeco: 'Você entende o que esta fase pede de você e qual direção faz sentido seguir agora.',
  amor: 'Você entende por que as suas relações seguem o mesmo roteiro e o que fazer para o próximo capítulo ser diferente, com alguém novo ou com quem já está do seu lado.',
  familia: 'Você entende o papel que o seu nome faz você assumir em casa e como mudar isso sem brigar com ninguém.',
};

/** Passo da análise animada. */
export const CRUZA: Record<Area, string> = {
  dinheiro: 'Cruzando os bloqueios com a sua vida financeira',
  reconhecimento: 'Cruzando os bloqueios com o seu trabalho',
  projetos: 'Cruzando os bloqueios com os seus planos',
  recomeco: 'Cruzando os bloqueios com o seu momento de vida',
  amor: 'Cruzando os bloqueios com a sua vida amorosa',
  familia: 'Cruzando os bloqueios com a sua família',
};

/** Tela dos famosos: o que o nome revela e a ponte para a área. */
export const FAMOSOS_REVELA: Record<Area, string> = {
  dinheiro: 'a sua relação com o dinheiro',
  reconhecimento: 'o jeito como você trabalha e é vist{o|a}',
  projetos: 'o jeito como você começa e termina o que é seu',
  recomeco: 'as escolhas que você faz quando a vida muda',
  amor: 'o jeito como você ama e escolhe com quem ficar',
  familia: 'o papel que você assume dentro da sua família',
};
export const FAMOSOS_PONTE: Record<Area, string> = {
  dinheiro: 'A mesma vibração que muda uma carreira muda o jeito de ganhar, gastar e guardar dinheiro.',
  reconhecimento: 'A mesma vibração que mudou a carreira deles muda o jeito como você é vist{o|a} e pag{o|a}.',
  projetos: 'A mesma vibração que mudou a carreira deles muda a sua força para começar e terminar.',
  recomeco: 'A mesma vibração que mudou a vida deles muda as escolhas que você faz quando tudo muda.',
  amor: 'A mesma vibração que muda uma carreira muda o jeito de amar: quem você atrai, o que você aceita e o que você repete.',
  familia: 'A mesma vibração muda o lugar que você ocupa na família: quem carrega, quem cede, quem explode e quem se cala.',
};

/** Fecho da tela do Caminho de Vida. */
export const CAMINHO_PERGUNTA: Record<Area, string> = {
  dinheiro: 'por que o dinheiro ainda não para na sua mão?',
  reconhecimento: 'por que você ainda não é valorizad{o|a} como merece?',
  projetos: 'por que os seus planos ainda não saíram do papel?',
  recomeco: 'por que o seu novo caminho ainda não apareceu?',
  amor: 'por que o amor ainda não deu certo para você?',
  familia: 'por que ainda falta paz dentro da sua casa?',
};

export const DEPO_TEXTO: Record<Area, string> = {
  dinheiro: 'Elas também achavam que era azar ou falta de esforço. Quando o bloqueio ganhou nome, ficou claro por que o dinheiro nunca ficava.',
  reconhecimento: 'Elas também achavam que era falta de esforço. Quando o bloqueio ganhou nome, ficou claro por que o valor delas não aparecia.',
  projetos: 'Elas também achavam que era falta de disciplina. Quando o bloqueio ganhou nome, ficou claro por que tudo parava no meio.',
  recomeco: 'Elas também achavam que era falta de coragem. Quando o bloqueio ganhou nome, ficou claro para onde seguir.',
  amor: 'Elas também achavam que era falta de sorte no amor. Quando o bloqueio ganhou nome, ficou claro por que a mesma história se repetia.',
  familia: 'Elas também achavam que era o jeito da família. Quando o bloqueio ganhou nome, ficou claro por que as mesmas brigas voltavam.',
};

/** Prints de exemplo por caminho (substituir pelos prints gerados de cada área). Dinheiro usa os prints atuais. */
const P = (nome: string, hora: string, ...m: [('cliente' | 'casa'), string][]): Print => ({ nome, hora, exemplo: true, mensagens: m.map(([de, texto]) => ({ de, texto })) });
export const PRINTS_V2: Partial<Record<Area, Print[]>> = {
  amor: [
    P('Fernanda C.', '23:08', ['cliente', 'O bloqueio do 2 explicou TODOS os meus términos'], ['cliente', 'Eu me anulava pra relação dar certo e no fim ficava sozinha igual'], ['casa', 'A chave da Parceria é pra isso 💛']),
    P('Lucas M.', '20:41', ['cliente', 'Li a parte do amor três vezes'], ['cliente', 'Nunca tinha percebido que eu escolho justamente quem não quer ficar']),
    P('Priscila A.', '09:12', ['cliente', 'Fiz o meu mapa e depois o do meu marido'], ['cliente', 'Entendi por que a gente brigava sempre pelas mesmas coisas. Ontem conversamos como não fazíamos há meses']),
  ],
  familia: [
    P('Rosana T.', '22:30', ['cliente', 'O mapa disse que eu carrego todo mundo e esqueço de mim'], ['cliente', 'Chorei porque é exatamente isso'], ['casa', 'Começa pela chave da Divisão ✨']),
    P('Débora L.', '18:05', ['cliente', 'Usei a chave da Trégua com meu filho'], ['cliente', 'Pela primeira vez em meses a gente conversou sem gritar']),
    P('Marlene S.', '07:50', ['cliente', 'Entendi por que a relação com a minha mãe pesa tanto'], ['cliente', 'Me deu paz saber de onde vem']),
  ],
  reconhecimento: [
    P('Carla N.', '21:02', ['cliente', 'O bloqueio do 8 sou eu na hora de cobrar'], ['cliente', 'Aumentei meu preço essa semana e ninguém reclamou 😅']),
    P('Vanessa P.', '12:40', ['cliente', 'Comprei achando que ia ser horóscopo genérico'], ['cliente', 'Mas ele mostra a conta do meu nome letra por letra e explica por que eu nunca sou lembrada no trabalho']),
    P('Renata S.', '19:40', ['cliente', 'Terminei o ritual das 7 chaves hoje'], ['cliente', 'Pela primeira vez consegui ver o padrão de fora']),
  ],
  projetos: [
    P('Thiago R.', '19:20', ['cliente', 'Mostrou certinho por que eu começo e largo tudo'], ['cliente', 'Tô na terceira chave e já terminei uma coisa que tava parada há meses']),
    P('Vanessa P.', '12:40', ['cliente', 'Comprei achando que ia ser horóscopo genérico'], ['cliente', 'Mas ele mostra a conta do meu nome letra por letra']),
    P('Renata S.', '19:40', ['cliente', 'Terminei o ritual das 7 chaves hoje'], ['cliente', 'Pela primeira vez consegui ver o padrão de fora']),
  ],
  recomeco: [
    P('Silvia G.', '22:15', ['cliente', 'Saí de um casamento de 15 anos e tava sem chão'], ['cliente', 'O mapa me deu uma direção que eu não tinha']),
    P('Marcos V.', '10:05', ['cliente', 'A parte do Ano Pessoal acertou em cheio'], ['cliente', 'Ano de começar, e eu aqui com medo. Decidi tentar']),
    P('Patrícia M.', '08:20', ['cliente', 'Fiquei arrepiada com a parte do Ano Pessoal ✨']),
  ],
};

/** Tela das vogais: como a Motivação pesa na área quando não é atendida. */
export const VOGAIS_LIGA: Record<Area, string> = {
  dinheiro: 'No dinheiro, quando essa vontade não é atendida, ela vira gasto por impulso ou medo de gastar.',
  reconhecimento: 'No trabalho, quando essa vontade não é atendida, ela vira desânimo e a sensação de estar no lugar errado.',
  projetos: 'Nos seus planos, quando essa vontade não é atendida, ela vira desânimo e vontade de largar tudo.',
  recomeco: 'Nesta fase, quando essa vontade não é atendida, ela vira vazio e falta de direção.',
  amor: 'No amor, quando essa vontade não é atendida, ela vira cobrança, frustração ou distância, e a relação sente.',
  familia: 'Na família, quando essa vontade não é atendida, ela vira irritação e mágoa guardada.',
};
