/**
 * Significados dos números por POSIÇÃO no mapa. Um 3 na Motivação e um 3 no Caminho de Vida têm textos diferentes.
 * Linguagem: possibilidade simbólica ("pode", "vale observar"), nunca previsão. Segunda pessoa, neutra de gênero
 * (onde precisar de concordância, use {o|a}: o motor de leitura troca pela forma certa).
 */

export type Area = 'dinheiro' | 'reconhecimento' | 'projetos' | 'recomeco' | 'amor' | 'familia';
export type Tom = 'frente' | 'ponte' | 'voz' | 'base' | 'movimento' | 'cuidado' | 'olhar' | 'forca' | 'horizonte';

export type Numero = {
  n: number;
  /** Tema curto: "Iniciativa". */
  tema: string;
  palavras: [string, string, string];
  tom: Tom;
  /** Para números mestres: o número de base (11 → 2). */
  base?: number;
  /** "dar o primeiro passo quando todos ainda estão parados" (completa "uma facilidade para ..."). */
  facilidade: string;
  /** Situação concreta em que a facilidade aparece (completa "pode aparecer quando ..."). */
  cena: string;
  /** Primeira descoberta, na tela da data (Caminho de Vida). */
  revelacao: string;
  /** Pergunta de reflexão quando o número aparece nas vogais (tela do triângulo). */
  perguntaVogais: string;
  /** Leitura por posição (parágrafos). */
  caminho: string[];
  expressao: string[];
  motivacao: string[];
  personalidade: string[];
  /** "a vontade de ..." (Motivação, por dentro). */
  porDentro: string;
  /** "a impressão de ..." (Personalidade, por fora). */
  porFora: string;
  /** Excesso ou tensão, como convite a conferir. */
  atencao: string;
  /** Pergunta para se fazer antes de agir. */
  perguntaAtencao: string;
  /** Pergunta para guardar. */
  pergunta: string;
  /** Como o tema pode ajudar em cada área escolhida. */
  area: Record<Area, string>;
};

export const NUMEROS: Record<number, Numero> = {
  1: {
    n: 1,
    tema: 'Iniciativa',
    palavras: ['começo', 'autonomia', 'coragem'],
    tom: 'frente',
    facilidade: 'dar o primeiro passo quando todo mundo ainda está esperando alguém começar',
    cena: 'uma conversa trava, ninguém sabe por onde ir e você faz a primeira proposta',
    revelacao:
      'Na leitura numerológica, o 1 traz o tema da iniciativa. Pense numa situação em que ninguém sabia bem por onde começar e você acabou dando o primeiro passo. Esse é um jeito concreto de observar o símbolo que apareceu na sua data.',
    perguntaVogais: 'você costuma sentir mais vontade de decidir sozinh{o|a} ou de esperar que alguém aprove o seu caminho?',
    caminho: [
      'O 1 no Caminho de Vida coloca a autonomia no centro da sua trajetória. É o número de quem aprende fazendo: muitas das suas descobertas importantes vêm depois de um primeiro passo que ninguém pediu.',
      'Ao longo da vida, esse tema costuma aparecer como um convite a confiar no próprio critério. Em fases em que você espera permissão demais, o 1 tende a pesar. Em fases em que você assume a direção do que é seu, ele tende a fluir.',
    ],
    expressao: [
      'Na Expressão, o 1 fala de um jeito de agir direto: você tende a resolver indo na frente, propondo, testando. Para muita gente, você é a pessoa que destrava.',
      'O desafio desse talento é perceber quando conduzir e quando abrir espaço. A mesma força que começa projetos pode, sem querer, ocupar o lugar que seria de outra pessoa.',
    ],
    motivacao: [
      'Na Motivação, o 1 revela uma vontade interior de ter voz própria nas escolhas. Você pode até ceder por fora, mas por dentro algo pede: deixa eu fazer do meu jeito.',
      'Quando essa necessidade não encontra espaço, ela costuma virar impaciência. Quando encontra, vira energia para começar.',
    ],
    personalidade: [
      'Na Personalidade, o 1 sugere que as pessoas podem perceber você como alguém decidid{o|a} e independente, às vezes antes mesmo de você abrir a boca.',
      'Essa impressão abre portas, mas também pode fazer os outros acharem que você não precisa de ajuda. Vale observar se é isso que você quer comunicar.',
    ],
    porDentro: 'a vontade de escolher o próprio caminho',
    porFora: 'a impressão de alguém que já sabe para onde vai',
    atencao:
      'Tomar a frente ajuda a abrir caminhos. Também pode levar você a assumir a parte da decisão que caberia a outra pessoa, ou a seguir sozinh{o|a} quando uma conversa resolveria antes.',
    perguntaAtencao: 'Estou conduzindo o que é meu ou tentando resolver também a reação do outro?',
    pergunta: 'Qual decisão eu estou esperando que alguém tome por mim?',
    area: {
      dinheiro: 'No dinheiro, o 1 favorece quem define uma prioridade e começa por ela, em vez de esperar o mês ideal.',
      reconhecimento: 'No reconhecimento, o 1 favorece dizer o próprio valor primeiro, com clareza, antes que o outro defina por você.',
      projetos: 'Nos projetos, o 1 favorece começar pequeno e começar hoje: o seu ritmo nasce do movimento.',
      recomeco: 'No recomeço, o 1 favorece escolher um primeiro passo concreto, mesmo sem ter o mapa inteiro na mão.',
      amor: 'No amor, o 1 favorece dizer o que você quer em vez de esperar que o outro adivinhe.',
      familia: 'Na família, o 1 favorece ocupar o seu lugar: dizer o que você pensa sem pedir licença.',
    },
  },
  2: {
    n: 2,
    tema: 'Parceria',
    palavras: ['escuta', 'sensibilidade', 'acordo'],
    tom: 'ponte',
    facilidade: 'perceber o que ninguém disse em voz alta e aproximar pessoas que estavam distantes',
    cena: 'duas pessoas discordam e você encontra o ponto em que as duas cabem',
    revelacao:
      'Na leitura numerológica, o 2 traz o tema da parceria e da percepção. Lembre de uma vez em que você notou o clima de um lugar antes de qualquer pessoa falar alguma coisa. Esse olhar fino é uma forma concreta de observar o símbolo da sua data.',
    perguntaVogais: 'você costuma perceber o que o outro precisa antes de perceber o que você precisa?',
    caminho: [
      'O 2 no Caminho de Vida coloca as relações no centro da sua trajetória. Muitas das suas conquistas tendem a acontecer em parceria: com alguém ao lado, num acordo bem feito, numa conversa que muda o rumo.',
      'Esse caminho pede um equilíbrio delicado: cooperar sem desaparecer. Quando você cede sempre, o 2 pesa. Quando você participa com a sua voz, ele vira um talento raro de construir junto.',
    ],
    expressao: [
      'Na Expressão, o 2 fala de um jeito de agir pela escuta e pelo tato. Você tende a resolver aproximando, mediando, ajustando detalhes que fazem a diferença.',
      'O desafio desse talento é não confundir gentileza com abrir mão. Às vezes, o gesto mais cooperativo é dizer com calma o que você precisa.',
    ],
    motivacao: [
      'Na Motivação, o 2 revela uma vontade interior de harmonia e de pertencer. Por dentro, você valoriza muito ser compreendid{o|a} e se sentir em boa companhia.',
      'Quando essa necessidade fica sem resposta, ela pode virar insegurança. Quando é acolhida, vira uma sensibilidade que percebe o que os outros nem notam.',
    ],
    personalidade: [
      'Na Personalidade, o 2 sugere que as pessoas podem perceber você como alguém acessível, gentil e fácil de conversar.',
      'Essa impressão aproxima, mas também pode levar os outros a pedir mais do que pediriam a alguém de aparência mais dura. Vale observar onde isso acontece.',
    ],
    porDentro: 'a vontade de harmonia e de ser compreendid{o|a}',
    porFora: 'a impressão de alguém disponível e conciliador',
    atencao:
      'A habilidade de se adaptar ao outro é preciosa. Em excesso, pode virar adiar a própria decisão para não criar desconforto, ou dizer sim quando por dentro era não.',
    perguntaAtencao: 'Estou concordando porque concordo ou porque quero evitar a conversa?',
    pergunta: 'Onde eu estou cedendo um pouco a mais do que gostaria?',
    area: {
      dinheiro: 'No dinheiro, o 2 favorece acordos claros: combinar com quem divide as contas pesa menos do que carregar a preocupação em silêncio.',
      reconhecimento: 'No reconhecimento, o 2 favorece parcerias em que o seu cuidado é visto e combinado, e não presumido.',
      projetos: 'Nos projetos, o 2 favorece ter companhia: alguém para prestar contas costuma fazer o seu plano continuar.',
      recomeco: 'No recomeço, o 2 favorece conversar antes de decidir: uma boa escuta pode mostrar o caminho que sozinh{o|a} você não via.',
      amor: 'No amor, o 2 favorece a escuta e o combinado: a relação cresce quando os dois falam e os dois cedem.',
      familia: 'Na família, o 2 favorece a conversa calma que evita a briga de sempre.',
    },
  },
  3: {
    n: 3,
    tema: 'Comunicação',
    palavras: ['comunicação', 'criatividade', 'alegria'],
    tom: 'voz',
    facilidade: 'colocar em palavras o que estava confuso e deixar uma ideia viva para os outros',
    cena: 'alguém não entende uma ideia e você explica de um jeito que de repente faz sentido',
    revelacao:
      'Na leitura numerológica, o 3 traz o tema da expressão. Pense numa conversa em que você conseguiu explicar algo de um jeito que fez todo mundo entender ou sorrir. Esse é um jeito concreto de observar o símbolo que apareceu na sua data.',
    perguntaVogais:
      'você costuma descobrir o que pensa enquanto conversa ou só encontra as palavras certas depois que a conversa termina?',
    caminho: [
      'O 3 no Caminho de Vida coloca a expressão no centro da sua trajetória. Falar, escrever, criar, ensinar, mostrar: a sua vida tende a ganhar força quando o que você sente encontra uma forma.',
      'Esse caminho pede foco para que a criatividade vire obra. Quando as ideias ficam espalhadas, o 3 pode pesar como dispersão. Quando uma delas é levada até o fim, ele vira brilho.',
    ],
    expressao: [
      'Na Expressão, o 3 fala de um jeito de agir pela comunicação. Você tende a resolver conversando, mostrando exemplos, deixando o ambiente mais leve.',
      'O desafio desse talento é sustentar a palavra depois do entusiasmo do começo. O que você comunica bem merece também ser concluído.',
    ],
    motivacao: [
      'Na Motivação, o 3 revela uma vontade interior de se expressar e de ser ouvid{o|a}. Por dentro, há muitas ideias, imagens e frases esperando espaço.',
      'Quando essa vontade fica presa, ela pode virar ansiedade ou autocrítica. Quando encontra um canal, vira criatividade.',
    ],
    personalidade: [
      'Na Personalidade, o 3 sugere que as pessoas podem perceber você como alguém comunicativ{o|a}, simpático e de presença leve.',
      'Essa impressão aproxima, mas pode fazer os outros não perceberem o quanto você leva as coisas a sério. Vale observar quando isso acontece.',
    ],
    porDentro: 'a vontade de expressar o que sente e pensa',
    porFora: 'a impressão de alguém leve e comunicativo',
    atencao:
      'A facilidade de começar com entusiasmo é um dom. Em excesso, pode espalhar a energia em muitas frentes e deixar a principal sem conclusão, ou fazer você falar de algo em vez de fazer.',
    perguntaAtencao: 'Isto é uma ideia nova ou uma forma de não terminar a anterior?',
    pergunta: 'O que eu sei explicar muito bem e ainda não mostrei para quem precisa ouvir?',
    area: {
      dinheiro: 'No dinheiro, o 3 favorece tornar visível: anotar, conversar, mostrar para si mesm{o|a} para onde o dinheiro está indo.',
      reconhecimento: 'No reconhecimento, o 3 favorece apresentar o seu trabalho com as suas palavras, em vez de deixar que ele fale sozinho.',
      projetos: 'Nos projetos, o 3 favorece escolher uma ideia e mostrar uma primeira versão, mesmo imperfeita.',
      recomeco: 'No recomeço, o 3 favorece escrever ou conversar sobre o que você quer: a direção costuma aparecer quando ganha palavras.',
      amor: 'No amor, o 3 favorece colocar em palavras o que você sente, antes que o silêncio vire distância.',
      familia: 'Na família, o 3 favorece falar do que dói com leveza, antes que vire mágoa guardada.',
    },
  },
  4: {
    n: 4,
    tema: 'Estrutura',
    palavras: ['método', 'constância', 'segurança'],
    tom: 'base',
    facilidade: 'transformar uma ideia solta em passos que alguém consegue seguir',
    cena: 'uma tarefa parece grande demais e você divide em partes que cabem num dia',
    revelacao:
      'Na leitura numerológica, o 4 traz o tema da estrutura. Lembre de uma vez em que algo só funcionou porque você organizou o passo a passo. Essa capacidade de dar forma é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você se sente mais em paz quando sabe exatamente o que vem depois?',
    caminho: [
      'O 4 no Caminho de Vida coloca a construção no centro da sua trajetória. As suas conquistas tendem a vir do que é feito com constância: um tijolo de cada vez, com base firme.',
      'Esse caminho pede paciência com o próprio ritmo. Quando tudo precisa estar sob controle, o 4 pode pesar como rigidez. Quando você confia no processo, ele vira solidez.',
    ],
    expressao: [
      'Na Expressão, o 4 fala de um jeito de agir organizado e confiável. Você tende a resolver criando ordem, rotina e método.',
      'O desafio desse talento é deixar espaço para o imprevisto. Nem todo desvio é erro: às vezes é o caminho se ajustando.',
    ],
    motivacao: [
      'Na Motivação, o 4 revela uma vontade interior de segurança e de chão firme. Por dentro, você valoriza saber onde está pisando.',
      'Quando essa necessidade é ameaçada, pode surgir a vontade de controlar tudo. Quando é atendida, vira capacidade de sustentar o que começou.',
    ],
    personalidade: [
      'Na Personalidade, o 4 sugere que as pessoas podem perceber você como alguém sério, responsável e de confiança.',
      'Essa impressão inspira segurança, mas também pode fazer os outros contarem com você até para o que não é seu. Vale observar esse ponto.',
    ],
    porDentro: 'a vontade de segurança e de chão firme',
    porFora: 'a impressão de alguém sério e confiável',
    atencao:
      'A necessidade de fazer certo é uma qualidade. Em excesso, pode fazer você esperar a condição perfeita para começar, ou carregar sozinh{o|a} o trabalho que poderia ser dividido.',
    perguntaAtencao: 'Estou me preparando ou estou adiando com cara de preparação?',
    pergunta: 'Que estrutura pequena tornaria a minha semana mais leve?',
    area: {
      dinheiro: 'No dinheiro, o 4 favorece um sistema simples e repetível: um dia fixo para olhar as contas vale mais que uma grande planilha abandonada.',
      reconhecimento: 'No reconhecimento, o 4 favorece deixar combinado por escrito o que está incluído no seu trabalho.',
      projetos: 'Nos projetos, o 4 favorece um horário protegido na agenda, sempre o mesmo, para o que é seu.',
      recomeco: 'No recomeço, o 4 favorece criar uma pequena rotina nova antes de tentar mudar tudo de uma vez.',
      amor: 'No amor, o 4 favorece a constância: pequenos gestos repetidos constroem a segurança que você procura.',
      familia: 'Na família, o 4 favorece combinados claros: quem faz o quê, e até onde vai cada um.',
    },
  },
  5: {
    n: 5,
    tema: 'Liberdade',
    palavras: ['movimento', 'curiosidade', 'mudança'],
    tom: 'movimento',
    facilidade: 'se adaptar rápido e enxergar uma saída quando o plano original não funciona',
    cena: 'algo muda de última hora e você é quem encontra outro jeito de seguir',
    revelacao:
      'Na leitura numerológica, o 5 traz o tema da liberdade e da mudança. Pense numa ocasião em que o plano mudou em cima da hora e você se adaptou mais rápido do que imaginava. Esse jogo de cintura é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você sente que precisa de novidade por perto para se sentir viv{o|a}?',
    caminho: [
      'O 5 no Caminho de Vida coloca a experiência no centro da sua trajetória. Você tende a aprender vivendo: mudando de cenário, conhecendo pessoas, testando caminhos.',
      'Esse caminho pede escolher onde colocar a sua liberdade. Quando tudo vira começo, o 5 pode pesar como inquietação. Quando a mudança tem direção, ele vira coragem de renovar.',
    ],
    expressao: [
      'Na Expressão, o 5 fala de um jeito de agir versátil e curioso. Você tende a resolver experimentando, adaptando, encontrando atalhos.',
      'O desafio desse talento é ficar tempo suficiente para colher. Algumas coisas só mostram resultado depois da fase em que deixam de ser novidade.',
    ],
    motivacao: [
      'Na Motivação, o 5 revela uma vontade interior de liberdade e de experiência. Por dentro, algo pede espaço para escolher e para mudar.',
      'Quando você se sente pres{o|a}, essa necessidade pode virar impulso de largar tudo. Quando tem espaço, vira energia de renovação.',
    ],
    personalidade: [
      'Na Personalidade, o 5 sugere que as pessoas podem perceber você como alguém dinâmico, curioso e com energia de movimento.',
      'Essa impressão atrai, mas pode fazer os outros acharem que você não se compromete. Vale observar se isso combina com o que você sente.',
    ],
    porDentro: 'a vontade de liberdade e de experimentar',
    porFora: 'a impressão de alguém dinâmico e sempre em movimento',
    atencao:
      'A abertura para o novo é um dom. Em excesso, pode virar trocar de caminho antes de ver o resultado, ou gastar energia (e dinheiro) com o impulso do momento.',
    perguntaAtencao: 'Estou mudando porque não funciona ou porque deixou de ser novidade?',
    pergunta: 'Que liberdade eu quero conquistar, e o que precisa ficar estável para ela existir?',
    area: {
      dinheiro: 'No dinheiro, o 5 favorece transformar liberdade em meta: guardar para uma escolha específica motiva mais do que guardar por guardar.',
      reconhecimento: 'No reconhecimento, o 5 favorece mostrar a sua versatilidade como valor, e não como extra gratuito.',
      projetos: 'Nos projetos, o 5 favorece ciclos curtos: um prazo de sete dias combina mais com você do que um plano de um ano.',
      recomeco: 'No recomeço, o 5 favorece experimentar antes de decidir: testar um caminho por um período curto revela mais do que pensar nele.',
      amor: 'No amor, o 5 favorece trazer novidade para a relação sem precisar fugir dela.',
      familia: 'Na família, o 5 favorece dar espaço: cada um precisa respirar para conseguir conviver.',
    },
  },
  6: {
    n: 6,
    tema: 'Cuidado',
    palavras: ['responsabilidade', 'harmonia', 'acolhimento'],
    tom: 'cuidado',
    facilidade: 'cuidar do que importa e deixar os lugares e as pessoas melhores do que encontrou',
    cena: 'alguém precisa de apoio e é a você que essa pessoa procura',
    revelacao:
      'Na leitura numerológica, o 6 traz o tema do cuidado e da responsabilidade. Lembre de uma vez em que alguém procurou justamente você para resolver ou acolher algo. Essa confiança é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você costuma se sentir bem quando todos ao redor estão bem, mesmo que isso custe o seu tempo?',
    caminho: [
      'O 6 no Caminho de Vida coloca o cuidado e o compromisso no centro da sua trajetória. Família, casa, amigos, trabalho bem feito: você tende a crescer quando assume responsabilidades que fazem sentido.',
      'Esse caminho pede incluir você mesm{o|a} na lista de quem merece cuidado. Quando você carrega tudo, o 6 pode pesar. Quando cuida com limite, ele vira harmonia.',
    ],
    expressao: [
      'Na Expressão, o 6 fala de um jeito de agir pelo cuidado e pelo capricho. Você tende a resolver tornando as coisas mais bonitas, justas e acolhedoras.',
      'O desafio desse talento é não transformar cada ajuda em obrigação permanente. Cuidar também é deixar o outro aprender a fazer sozinho.',
    ],
    motivacao: [
      'Na Motivação, o 6 revela uma vontade interior de ser útil e de manter a harmonia. Por dentro, você sente muito o que acontece com quem ama.',
      'Quando essa necessidade fica sem limite, ela pode virar cansaço. Quando é equilibrada, vira uma presença que acolhe.',
    ],
    personalidade: [
      'Na Personalidade, o 6 sugere que as pessoas podem perceber você como alguém confiável, caloroso e responsável.',
      'Essa impressão acolhe, mas pode fazer os outros acharem que você sempre pode mais um pouco. Vale observar onde isso acontece.',
    ],
    porDentro: 'a vontade de cuidar e de manter a harmonia',
    porFora: 'a impressão de alguém que sempre pode ajudar',
    atencao:
      'A disposição para cuidar é bonita. Em excesso, pode fazer você assumir o que é dos outros, cobrar caro de si mesm{o|a} por um padrão perfeito ou cobrar pouco dos outros pelo que faz.',
    perguntaAtencao: 'Estou ajudando porque escolhi ou porque não sei dizer não?',
    pergunta: 'Que cuidado eu ofereço aos outros e ainda não ofereço a mim?',
    area: {
      dinheiro: 'No dinheiro, o 6 favorece incluir o seu próprio desejo no orçamento da casa, com o mesmo cuidado que você dá às necessidades de todos.',
      reconhecimento: 'No reconhecimento, o 6 favorece separar o que é favor do que é serviço, e cobrar pelo segundo.',
      projetos: 'Nos projetos, o 6 favorece proteger o tempo do seu projeto como você protegeria o compromisso com alguém que ama.',
      recomeco: 'No recomeço, o 6 favorece perguntar o que faz bem a você, e não só o que deixa os outros tranquilos.',
      amor: 'No amor, o 6 favorece cuidar sem se anular: receber também faz parte de amar.',
      familia: 'Na família, o 6 favorece cuidar de todos sem esquecer de cuidar de você.',
    },
  },
  7: {
    n: 7,
    tema: 'Investigação',
    palavras: ['análise', 'profundidade', 'intuição'],
    tom: 'olhar',
    facilidade: 'enxergar o que está por trás das aparências e fazer a pergunta que muda a conversa',
    cena: 'todo mundo aceita uma explicação rápida e você percebe que tem algo a mais ali',
    revelacao:
      'Na leitura numerológica, o 7 traz o tema da investigação e da profundidade. Pense numa situação em que você percebeu um detalhe que ninguém tinha notado. Esse olhar atento é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você precisa de um tempo a sós para entender o que sente antes de falar sobre isso?',
    caminho: [
      'O 7 no Caminho de Vida coloca o conhecimento e a reflexão no centro da sua trajetória. Você tende a crescer quando entende as coisas a fundo, estuda, observa e confia na própria percepção.',
      'Esse caminho pede equilibrar análise e ação. Quando você espera ter certeza absoluta, o 7 pode pesar como isolamento ou adiamento. Quando confia no que já sabe, ele vira sabedoria prática.',
    ],
    expressao: [
      'Na Expressão, o 7 fala de um jeito de agir pela pesquisa e pela qualidade. Você tende a resolver entendendo a raiz do problema antes de mexer nele.',
      'O desafio desse talento é compartilhar o que você descobriu. O seu conhecimento ganha valor quando sai da sua cabeça.',
    ],
    motivacao: [
      'Na Motivação, o 7 revela uma vontade interior de compreender e de encontrar sentido. Por dentro, você busca respostas que façam sentido de verdade.',
      'Quando essa necessidade não é atendida, pode virar desconfiança ou excesso de análise. Quando é, vira uma intuição afiada.',
    ],
    personalidade: [
      'Na Personalidade, o 7 sugere que as pessoas podem perceber você como alguém reservado, observador e um pouco misterioso.',
      'Essa impressão inspira respeito, mas pode fazer os outros não perceberem o quanto você gostaria de se aproximar. Vale observar esse ponto.',
    ],
    porDentro: 'a vontade de compreender a fundo',
    porFora: 'a impressão de alguém reservado e observador',
    atencao:
      'O cuidado de pensar antes de agir é uma qualidade. Em excesso, pode virar pesquisar tanto que o primeiro passo fica para depois, ou se afastar quando seria hora de pedir ajuda.',
    perguntaAtencao: 'Ainda falta informação ou falta coragem para usar a que eu já tenho?',
    pergunta: 'O que a minha intuição já sabe e eu continuo pedindo provas para aceitar?',
    area: {
      dinheiro: 'No dinheiro, o 7 favorece entender o padrão antes de cortar: descobrir para onde o dinheiro escapa costuma revelar mais do que apertar tudo.',
      reconhecimento: 'No reconhecimento, o 7 favorece mostrar o raciocínio por trás do seu trabalho: é ali que mora o seu valor.',
      projetos: 'Nos projetos, o 7 favorece definir um limite para a pesquisa e uma data para o primeiro teste.',
      recomeco: 'No recomeço, o 7 favorece um tempo de silêncio para ouvir o que você quer, longe das opiniões de todos.',
      amor: 'No amor, o 7 favorece abrir o que você guarda: quem ama você precisa ter acesso ao que você sente.',
      familia: 'Na família, o 7 favorece contar o que você sente em vez de se fechar e esperar que percebam.',
    },
  },
  8: {
    n: 8,
    tema: 'Realização',
    palavras: ['firmeza', 'gestão', 'conquista'],
    tom: 'forca',
    facilidade: 'transformar esforço em resultado concreto e assumir uma decisão difícil',
    cena: 'é preciso decidir algo que pesa e você assume a responsabilidade pelo resultado',
    revelacao:
      'Na leitura numerológica, o 8 traz o tema da realização e da firmeza. Lembre de uma vez em que você assumiu uma situação difícil e levou até o resultado. Essa força de concretizar é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você sente uma vontade forte de ver resultado concreto daquilo em que coloca energia?',
    caminho: [
      'O 8 no Caminho de Vida coloca a realização e os recursos no centro da sua trajetória. Dinheiro, autoridade, gestão, conquistas visíveis: você tende a crescer quando assume o próprio poder de realizar.',
      'Esse caminho pede equilibrar ambição e presença. Quando tudo vira resultado, o 8 pode pesar como cobrança. Quando a conquista tem propósito, ele vira prosperidade com sentido.',
    ],
    expressao: [
      'Na Expressão, o 8 fala de um jeito de agir firme e orientado a resultado. Você tende a resolver organizando recursos, assumindo comando e negociando.',
      'O desafio desse talento é dosar a força. Nem toda situação pede firmeza: algumas pedem paciência e escuta.',
    ],
    motivacao: [
      'Na Motivação, o 8 revela uma vontade interior de realizar e de ser reconhecid{o|a} pelo que constrói. Por dentro, você quer que o esforço vire algo visível.',
      'Quando essa necessidade fica frustrada, pode virar cobrança excessiva. Quando é atendida, vira capacidade de liderança.',
    ],
    personalidade: [
      'Na Personalidade, o 8 traz para a leitura os temas de firmeza e realização: as pessoas podem perceber você como alguém forte, capaz e decidid{o|a}.',
      'Essa impressão transmite segurança, mas pode fazer os outros acharem que você não tem dúvidas ou não precisa de cuidado. Vale observar se isso combina com o que acontece por dentro.',
    ],
    porDentro: 'a vontade de realizar e ver resultado',
    porFora: 'a impressão de firmeza e de alguém que dá conta',
    atencao:
      'A força para realizar é um dom. Em excesso, pode virar carregar tudo para provar que dá conta, ou medir o próprio valor só pelo resultado.',
    perguntaAtencao: 'Estou buscando resultado ou tentando provar alguma coisa?',
    pergunta: 'Que conquista eu já tive e ainda não reconheci como minha?',
    area: {
      dinheiro: 'No dinheiro, o 8 favorece olhar para os números de frente: saber exatamente quanto entra e quanto sai devolve a sensação de comando.',
      reconhecimento: 'No reconhecimento, o 8 favorece negociar a partir do resultado que você entrega, e não do tempo que você gasta.',
      projetos: 'Nos projetos, o 8 favorece metas mensuráveis: um número claro para alcançar dá força ao seu plano.',
      recomeco: 'No recomeço, o 8 favorece decidir com firmeza o que fica e o que sai, sem esperar que a vida decida por você.',
      amor: 'No amor, o 8 favorece escolher quem soma com você e não aceitar menos do que você oferece.',
      familia: 'Na família, o 8 favorece colocar limites, inclusive com o dinheiro, sem culpa.',
    },
  },
  9: {
    n: 9,
    tema: 'Generosidade',
    palavras: ['visão ampla', 'compaixão', 'conclusão'],
    tom: 'horizonte',
    facilidade: 'enxergar o quadro inteiro e ajudar os outros a encontrar sentido no que estão vivendo',
    cena: 'alguém está preso num detalhe e você mostra uma visão mais ampla da situação',
    revelacao:
      'Na leitura numerológica, o 9 traz o tema da generosidade e da visão ampla. Pense numa vez em que você ajudou alguém a ver uma situação de um jeito maior. Esse olhar de horizonte é um jeito concreto de observar o símbolo da sua data.',
    perguntaVogais: 'você sente que precisa que o que faz tenha um sentido maior do que você mesm{o|a}?',
    caminho: [
      'O 9 no Caminho de Vida coloca a generosidade e o sentido no centro da sua trajetória. Você tende a crescer quando o que faz toca outras pessoas e quando aprende a fechar ciclos com gratidão.',
      'Esse caminho pede aprender a soltar. Quando você segura o que já terminou, o 9 pode pesar. Quando conclui e segue, ele vira sabedoria e espaço para o novo.',
    ],
    expressao: [
      'Na Expressão, o 9 fala de um jeito de agir generoso e inspirador. Você tende a resolver pensando no bem do grupo e no que vai fazer sentido no longo prazo.',
      'O desafio desse talento é cuidar da própria parte. Quem se doa ao todo também precisa receber.',
    ],
    motivacao: [
      'Na Motivação, o 9 revela uma vontade interior de fazer diferença e de viver com propósito. Por dentro, causas e pessoas mexem muito com você.',
      'Quando essa necessidade fica sem canal, pode virar frustração com o mundo. Quando encontra um, vira compaixão em ação.',
    ],
    personalidade: [
      'Na Personalidade, o 9 sugere que as pessoas podem perceber você como alguém generoso, compreensivo e de visão ampla.',
      'Essa impressão inspira, mas pode levar os outros a pedir sempre mais do seu tempo e da sua compreensão. Vale observar esse limite.',
    ],
    porDentro: 'a vontade de fazer diferença e viver com propósito',
    porFora: 'a impressão de alguém generoso e compreensivo',
    atencao:
      'A generosidade é um dom raro. Em excesso, pode virar dar mais do que tem, ou adiar o fim de algo que já terminou por apego ao que foi.',
    perguntaAtencao: 'Estou dando o que posso ou o que acho que esperam de mim?',
    pergunta: 'Que ciclo já terminou e ainda ocupa espaço na minha vida?',
    area: {
      dinheiro: 'No dinheiro, o 9 favorece encerrar o que drena: uma assinatura esquecida, uma dívida antiga, um empréstimo que nunca volta.',
      reconhecimento: 'No reconhecimento, o 9 favorece entender que receber bem também é parte da troca.',
      projetos: 'Nos projetos, o 9 favorece concluir antes de começar outro: o fim de um ciclo libera a energia do próximo.',
      recomeco: 'No recomeço, o 9 favorece fechar com cuidado a fase anterior, agradecendo o que ela ensinou, para abrir espaço de verdade.',
      amor: 'No amor, o 9 favorece encerrar o que já acabou para abrir espaço para o que pode começar.',
      familia: 'Na família, o 9 favorece perdoar e encerrar as brigas antigas que ainda pesam nas conversas de hoje.',
    },
  },
  11: {
    n: 11,
    tema: 'Inspiração',
    palavras: ['intuição', 'sensibilidade', 'visão'],
    tom: 'olhar',
    base: 2,
    facilidade: 'perceber possibilidades antes dos outros e inspirar quem está por perto',
    cena: 'você tem uma intuição sobre uma pessoa ou situação e, depois, ela se confirma',
    revelacao:
      'O 11 é um número mestre: na convenção que usamos, ele não é reduzido. Na leitura numerológica, traz o tema da inspiração e da intuição, e carrega também a sensibilidade do 2 (1 + 1). Lembre de uma vez em que você sentiu algo antes de ter qualquer prova, e depois confirmou.',
    perguntaVogais: 'você sente as coisas com uma intensidade que às vezes nem consegue explicar para os outros?',
    caminho: [
      'O 11 no Caminho de Vida é um número mestre. Ele coloca a intuição e a inspiração no centro da sua trajetória: você tende a perceber o que ainda não está visível e a tocar as pessoas pelo exemplo.',
      'Esse caminho pede cuidar da própria sensibilidade. Quando a intensidade vira tensão, o 11 pode pesar como ansiedade ou autocobrança. Quando você confia na sua percepção e descansa, ele vira uma luz rara.',
    ],
    expressao: [
      'Na Expressão, o 11 é um número mestre e fala de um jeito de agir inspirado. Você tende a resolver por intuição, enxergando conexões que os outros demoram a ver.',
      'O desafio desse talento é traduzir a visão em passos. Ideias inspiradas pedem também um chão onde pousar, e é aí que a calma do 2 ajuda.',
    ],
    motivacao: [
      'Na Motivação, o 11 é um número mestre e revela uma vontade interior de sentido e de conexão profunda. Por dentro, você sente muito, e sente antes.',
      'Quando essa sensibilidade fica sem cuidado, pode virar cansaço emocional. Quando é respeitada, vira intuição em que você pode confiar.',
    ],
    personalidade: [
      'Na Personalidade, o 11 é um número mestre e sugere que as pessoas podem perceber você como alguém sensível, intuitivo e diferente do comum.',
      'Essa impressão inspira, mas pode criar expectativa demais sobre você. Vale observar onde isso pesa.',
    ],
    porDentro: 'a vontade de conexão profunda e de sentido',
    porFora: 'a impressão de alguém sensível e inspirador',
    atencao:
      'A sensibilidade aguçada é um dom. Em excesso, pode virar absorver o clima de todo mundo, duvidar da própria intuição ou exigir de si um nível de perfeição que cansa.',
    perguntaAtencao: 'Isto é intuição ou é ansiedade falando mais alto?',
    pergunta: 'Que intuição eu tive e ainda não dei permissão para seguir?',
    area: {
      dinheiro: 'No dinheiro, o 11 favorece ouvir o desconforto: quando algo não parece certo num gasto ou num acordo, vale parar e olhar.',
      reconhecimento: 'No reconhecimento, o 11 favorece valorizar a sua percepção como trabalho: enxergar antes também é entrega.',
      projetos: 'Nos projetos, o 11 favorece começar pela parte que inspira e, logo depois, colocar um passo prático no calendário.',
      recomeco: 'No recomeço, o 11 favorece confiar no chamado que você sente, mesmo que ainda não saiba explicá-lo para os outros.',
      amor: 'No amor, o 11 favorece confiar na intuição sobre quem faz bem a você, e agir com base nela.',
      familia: 'Na família, o 11 favorece ouvir o que não está sendo dito: muitas brigas escondem um pedido.',
    },
  },
  22: {
    n: 22,
    tema: 'Construção',
    palavras: ['visão prática', 'grandeza', 'legado'],
    tom: 'base',
    base: 4,
    facilidade: 'transformar uma visão grande em algo que funciona no mundo real',
    cena: 'um projeto parece impossível e você enxerga as etapas para torná-lo real',
    revelacao:
      'O 22 é um número mestre: na convenção que usamos, ele não é reduzido. Na leitura numerológica, traz o tema da construção em grande escala, e carrega também a estrutura do 4 (2 + 2). Pense numa vez em que você enxergou como algo grande poderia sair do papel.',
    perguntaVogais: 'você sente vontade de construir algo que continue existindo mesmo quando você não estiver olhando?',
    caminho: [
      'O 22 no Caminho de Vida é um número mestre. Ele coloca a construção de algo duradouro no centro da sua trajetória: você tende a unir visão e prática como pouca gente consegue.',
      'Esse caminho pede respeitar o tempo das grandes obras. Quando a visão pesa, o 22 pode virar autocobrança. Quando você constrói um passo de cada vez, ele vira legado.',
    ],
    expressao: [
      'Na Expressão, o 22 é um número mestre e fala de um jeito de agir que une grandeza e método. Você tende a resolver organizando pessoas e recursos em torno de um objetivo maior.',
      'O desafio desse talento é não carregar a obra inteira nos ombros. Construções grandes precisam de equipe.',
    ],
    motivacao: [
      'Na Motivação, o 22 é um número mestre e revela uma vontade interior de construir algo que importe. Por dentro, você pensa em longo prazo.',
      'Quando essa necessidade se choca com o dia a dia, pode virar frustração. Quando ganha etapas, vira persistência.',
    ],
    personalidade: [
      'Na Personalidade, o 22 é um número mestre e sugere que as pessoas podem perceber você como alguém capaz, sólido e de grande responsabilidade.',
      'Essa impressão inspira confiança, mas pode colocar sobre você expectativas maiores do que as que você escolheu. Vale observar isso.',
    ],
    porDentro: 'a vontade de construir algo duradouro',
    porFora: 'a impressão de alguém sólido e capaz',
    atencao:
      'A visão grande é um dom. Em excesso, pode virar o peso de achar que tudo depende de você, ou desvalorizar o pequeno passo porque ele parece pouco perto da obra inteira.',
    perguntaAtencao: 'Estou dando o próximo passo ou tentando carregar o projeto inteiro hoje?',
    pergunta: 'Qual é o menor tijolo da grande obra que eu posso colocar esta semana?',
    area: {
      dinheiro: 'No dinheiro, o 22 favorece um plano de longo prazo com marcos pequenos: ver cada etapa cumprida mantém a visão viva.',
      reconhecimento: 'No reconhecimento, o 22 favorece mostrar a dimensão do que você constrói: o seu trabalho costuma valer mais do que parece por fora.',
      projetos: 'Nos projetos, o 22 favorece dividir o grande em fases e chamar as pessoas certas para cada uma.',
      recomeco: 'No recomeço, o 22 favorece perguntar o que você quer construir nos próximos anos e escolher a primeira fundação.',
      amor: 'No amor, o 22 favorece construir junto: uma relação com planos em comum, e não só com promessas.',
      familia: 'Na família, o 22 favorece construir uma base que funcione para todos, e não só para quem carrega mais.',
    },
  },
  33: {
    n: 33,
    tema: 'Serviço',
    palavras: ['acolhimento', 'ensino', 'compaixão'],
    tom: 'cuidado',
    base: 6,
    facilidade: 'cuidar e ensinar ao mesmo tempo, fazendo as pessoas crescerem perto de você',
    cena: 'alguém aprende algo importante só por conviver com você',
    revelacao:
      'O 33 é um número mestre: na convenção que usamos, ele não é reduzido. Na leitura numerológica, traz o tema do cuidado que ensina, e carrega também a responsabilidade do 6 (3 + 3). Lembre de alguém que cresceu porque você esteve por perto.',
    perguntaVogais: 'você sente que cuidar dos outros é quase uma missão, mesmo quando cansa?',
    caminho: [
      'O 33 no Caminho de Vida é um número mestre. Ele coloca o cuidado que transforma no centro da sua trajetória: você tende a crescer quando ensina, acolhe e inspira pelo exemplo.',
      'Esse caminho pede limites amorosos. Quando você se doa sem medida, o 33 pode pesar como sacrifício. Quando cuida de si também, ele vira uma presença que cura.',
    ],
    expressao: [
      'Na Expressão, o 33 é um número mestre e fala de um jeito de agir pelo cuidado e pelo ensino. Você tende a resolver acolhendo e mostrando caminhos.',
      'O desafio desse talento é não assumir o caminho do outro. Ensinar também é deixar a pessoa andar sozinha.',
    ],
    motivacao: [
      'Na Motivação, o 33 é um número mestre e revela uma vontade interior de servir e de ver os outros bem. Por dentro, o sofrimento alheio mexe muito com você.',
      'Quando essa necessidade fica sem limite, pode virar exaustão. Quando é equilibrada, vira uma força amorosa.',
    ],
    personalidade: [
      'Na Personalidade, o 33 é um número mestre e sugere que as pessoas podem perceber você como alguém acolhedor, sábio e confiável.',
      'Essa impressão aproxima, mas pode fazer muita gente se apoiar em você ao mesmo tempo. Vale observar esse peso.',
    ],
    porDentro: 'a vontade de servir e ver os outros bem',
    porFora: 'a impressão de alguém acolhedor e sábio',
    atencao:
      'A vocação de cuidar é rara. Em excesso, pode virar se sacrificar para que ninguém sofra, ou sentir culpa quando escolhe a si mesm{o|a}.',
    perguntaAtencao: 'Este cuidado está sendo escolhido ou cobrado?',
    pergunta: 'Quem cuida de mim enquanto eu cuido de todos?',
    area: {
      dinheiro: 'No dinheiro, o 33 favorece reservar uma parte para você antes de distribuir para todos.',
      reconhecimento: 'No reconhecimento, o 33 favorece cobrar pelo que você ensina e cuida: valor reconhecido também é cuidado com você.',
      projetos: 'Nos projetos, o 33 favorece projetos que ajudam pessoas, desde que você esteja entre elas.',
      recomeco: 'No recomeço, o 33 favorece perguntar como você quer servir agora, e não como sempre serviu.',
      amor: 'No amor, o 33 favorece amar sem se sacrificar: você também precisa ser cuidad{o|a}.',
      familia: 'Na família, o 33 favorece dividir o peso: quem cuida de todo mundo também precisa de colo.',
    },
  },
};

export const num = (n: number) => NUMEROS[n] ?? NUMEROS[((n - 1) % 9) + 1];

/** Ano Pessoal (1–9): tema do período, leitura e três perguntas para os próximos 30 dias. */
export const ANOS: Record<number, { tema: string; texto: string[]; perguntas: [string, string, string]; mes: string }> = {
  1: {
    tema: 'Começos',
    texto: [
      'O Ano Pessoal 1 abre um novo ciclo de nove anos. É tempo de plantar: decisões tomadas agora tendem a dar o tom dos próximos anos.',
      'É um bom período para começar o que você vem adiando, assumir mais autonomia e confiar no próprio critério.',
    ],
    perguntas: ['O que eu quero começar que ainda não comecei?', 'Que decisão eu posso tomar sem pedir permissão?', 'O que eu quero plantar agora para colher daqui a alguns anos?'],
    mes: 'começar e decidir',
  },
  2: {
    tema: 'Parcerias',
    texto: [
      'O Ano Pessoal 2 é tempo de cultivo. o que foi plantado precisa de paciência, cuidado e boas parcerias para crescer.',
      'É um bom período para acordos, conversas, aproximações e para observar os detalhes antes de acelerar.',
    ],
    perguntas: ['Que parceria merece mais cuidado agora?', 'Onde eu preciso de paciência em vez de pressa?', 'Que conversa adiada pode destravar algo importante?'],
    mes: 'cultivar parcerias',
  },
  3: {
    tema: 'Comunicação',
    texto: [
      'O Ano Pessoal 3 é tempo de se mostrar. É hora de comunicar, criar, aparecer e se permitir alegria.',
      'É um bom período para divulgar um trabalho, retomar algo criativo e ampliar a sua rede, cuidando para não espalhar energia demais.',
    ],
    perguntas: ['O que eu quero mostrar ao mundo este ano?', 'Que conversa ou apresentação pode abrir portas?', 'Onde estou me dispersando e onde quero concentrar?'],
    mes: 'mostrar e se expressar',
  },
  4: {
    tema: 'Bases',
    texto: [
      'O Ano Pessoal 4 é tempo de construção. pede trabalho constante, organização e atenção ao que sustenta a sua vida: saúde, finanças, rotina.',
      'É um bom período para criar sistemas, consolidar o que começou e cuidar das bases.',
    ],
    perguntas: ['Que base da minha vida precisa de reforço?', 'Que hábito pequeno, repetido, faria diferença?', 'O que eu preciso organizar para ter mais tranquilidade?'],
    mes: 'organizar e construir',
  },
  5: {
    tema: 'Mudanças',
    texto: [
      'O Ano Pessoal 5 é tempo de movimento. traz mudanças, novidades, viagens e a vontade de liberdade.',
      'É um bom período para se abrir ao novo, revisar o que ficou pequeno e fazer ajustes, escolhendo bem onde colocar a sua energia.',
    ],
    perguntas: ['O que ficou pequeno para mim?', 'Que mudança eu quero escolher, em vez de esperar que aconteça?', 'Onde eu preciso de mais liberdade e onde preciso de mais foco?'],
    mes: 'mudar e experimentar',
  },
  6: {
    tema: 'Responsabilidades',
    texto: [
      'O Ano Pessoal 6 é tempo de cuidado. família, casa, relações e compromissos ganham destaque.',
      'É um bom período para harmonizar o lar, assumir responsabilidades que fazem sentido e também redistribuir as que pesam demais.',
    ],
    perguntas: ['Que responsabilidade eu quero assumir de verdade?', 'Qual eu posso dividir ou devolver?', 'Como eu posso cuidar de mim com o mesmo carinho com que cuido dos outros?'],
    mes: 'cuidar e harmonizar',
  },
  7: {
    tema: 'Reflexão',
    texto: [
      'O Ano Pessoal 7 é tempo de pausa e aprofundamento. convida ao estudo, a olhar para dentro e a entender o que realmente importa.',
      'É um bom período para aprender, rever escolhas e ouvir a própria intuição, sem pressa de resultados externos.',
    ],
    perguntas: ['O que eu quero entender melhor sobre mim?', 'Que assunto merece o meu estudo agora?', 'Que resposta eu só vou encontrar em silêncio?'],
    mes: 'refletir e aprender',
  },
  8: {
    tema: 'Colheita',
    texto: [
      'O Ano Pessoal 8 é tempo de realização. favorece colher frutos, negociar, organizar finanças e assumir o seu poder pessoal.',
      'É um bom período para olhar números de frente, pedir o que é justo e tomar decisões firmes sobre recursos.',
    ],
    perguntas: ['O que eu já construí e ainda não estou colhendo?', 'Que negociação eu preciso fazer?', 'Que decisão sobre dinheiro eu venho adiando?'],
    mes: 'realizar e negociar',
  },
  9: {
    tema: 'Encerramentos',
    texto: [
      'O Ano Pessoal 9 fecha um ciclo de nove anos. É tempo de concluir, agradecer e soltar o que não cabe mais.',
      'É um bom período para terminar pendências, fazer balanços e abrir espaço para o ciclo que começa no ano seguinte.',
    ],
    perguntas: ['O que eu preciso concluir antes de começar algo novo?', 'O que eu quero deixar para trás neste ciclo?', 'Pelo que eu sou grat{o|a} nesses últimos anos?'],
    mes: 'concluir e soltar',
  },
};

/** Rótulos das posições. */
export const POSICOES = {
  caminho: { nome: 'Caminho de Vida', curto: 'Caminho', fonte: 'data de nascimento', resumo: 'o tema da sua trajetória' },
  expressao: { nome: 'Expressão', curto: 'Expressão', fonte: 'todas as letras do nome', resumo: 'o seu jeito de agir e se expressar' },
  motivacao: { nome: 'Motivação', curto: 'Motivação', fonte: 'vogais do nome', resumo: 'o que move você por dentro' },
  personalidade: { nome: 'Personalidade', curto: 'Personalidade', fonte: 'consoantes do nome', resumo: 'como você pode se apresentar aos outros' },
  ano: { nome: 'Ano Pessoal', curto: 'Ano Pessoal', fonte: 'dia e mês de nascimento + ano atual', resumo: 'o tema do seu período atual' },
} as const;
export type Posicao = keyof typeof POSICOES;
