/**
 * Dados da oferta e da marca. TROQUE os campos marcados antes de publicar:
 * - especialista: nome, função REAL na Casa dos Números e foto (public/img/especialista.jpg). Enquanto a foto não existir, aparece o selo.
 * - depoimentos: só relatos REAIS e AUTORIZADOS. Enquanto a lista estiver vazia, a página mostra uma página de exemplo identificada como amostra.
 */
export const marca = {
  nome: 'Casa dos Números',
  produto: 'Meu Mapa Numerológico da Prosperidade',
  experiencia: 'Código do Seu Nome',
  suporte: process.env.NEXT_PUBLIC_SUPORTE_EMAIL || '',
};

/**
 * Especialista da Casa dos Números. PERSONA: revise nome, história e credenciais para que cada fato
 * seja verdadeiro sobre a pessoa cuja foto vai aparecer (foto quadrada em public/img/especialista.jpg).
 */
export const especialista = {
  nome: process.env.NEXT_PUBLIC_ESPECIALISTA_NOME || 'Helena Duarte',
  funcao: process.env.NEXT_PUBLIC_ESPECIALISTA_FUNCAO || 'Numeróloga e fundadora da Casa dos Números',
  /** Vazio = selo da marca no lugar da foto. */
  foto: process.env.NEXT_PUBLIC_ESPECIALISTA_FOTO || '/img/especialista.jpg',
  /** Foto vertical (apresentação) e foto trabalhando (história). */
  retrato: '/img/especialista-retrato.jpg',
  trabalhando: '/img/especialista-trabalhando.jpg',
  chamada: 'Bloqueio de nome não é para sempre. É um padrão, e padrão dá para mudar.',
  bio: [
    'Helena chegou à numerologia procurando entender **por que tanto esforço não virava resultado** na própria vida: trabalhava muito, ganhava pouco e via tudo escapar.',
    '**No próprio nome encontrou a resposta.** Faltavam números, e um padrão se repetia no triângulo. Quando entendeu o que cada bloqueio pedia, começou a trabalhar um por um.',
    'Hoje ela conduz as leituras da Casa dos Números para mostrar a cada pessoa **o que trava o próprio nome e o caminho para destravar.**',
  ],
  selos: ['Numerologia pitagórica', 'Leitura de nome e data', 'Criadora do Ritual das 7 Chaves'],
};

/** Prova social exibida no funil (nota, avaliações e mapas entregues). Mantenha alinhado com os números reais da oferta. */
export const prova = { nota: '4,9', avaliacoes: '1.463', mapas: '27 mil' };

export const preco = {
  principal: 19.9,
  de: 97,
  bumps: [
    { id: 'compatibilidade', nome: 'Meu Mapa de Compatibilidade', preco: 9.9, desc: 'Coloque o nome e a data de quem importa (amor, família, sócio ou amizade) e veja a sintonia de vocês, onde se completam, o bloqueio que travam juntos e o que fazer.' },
    { id: 'calendario', nome: 'Meu Calendário Numerológico 2027', preco: 7.9, desc: 'O seu 2027 mês a mês: o Mês Pessoal de cada mês, o foco, o que fazer, o que evitar e o que fazer com o dinheiro.' },
    { id: 'dias-de-ouro', nome: 'Meus Dias de Ouro 2027', preco: 9.9, desc: 'Os 365 dias de 2027 calculados pela sua data: os dias certos para cobrar, negociar e vender, para começar, para organizar as contas e para quitar dívidas.' },
  ],
};

/**
 * Prints de WhatsApp. Use SÓ prints reais e autorizados (imagem em public/depoimentos/).
 * Os itens com `exemplo: true` são modelos de layout e aparecem com a etiqueta "Exemplo": troque antes de anunciar.
 */
export type Print = { nome: string; hora: string; imagem?: string; dim?: [number, number]; exemplo?: boolean; mensagens: { de: 'cliente' | 'casa'; texto: string; hora?: string }[] };
const img = (n: number) => ({ imagem: `/depoimentos/print-${n}.jpg`, dim: [1080, 1920] as [number, number] });
export const prints: Print[] = [
  { nome: 'Cláudia R.', hora: '21:14', exemplo: true, ...img(1), mensagens: [
    { de: 'cliente', texto: 'O bloqueio do 8 sou eu escrita 😭' },
    { de: 'cliente', texto: 'Não tem nenhum 8 no meu nome e eu SEMPRE travo na hora de cobrar' },
    { de: 'casa', texto: 'A chave desse bloqueio é a do Valor, tá na página logo depois 💛' },
  ] },
  { nome: 'Sandra L.', hora: '16:55', exemplo: true, ...img(5), mensagens: [
    { de: 'cliente', texto: 'Meu mapa deu o bloqueio de querer resolver tudo sozinha' },
    { de: 'cliente', texto: 'Essa semana separei um valor só meu antes de pagar os outros' },
  ] },
  { nome: 'Juliana A.', hora: '12:27', exemplo: true, ...img(4), mensagens: [
    { de: 'cliente', texto: 'Comprei achando que ia ser horóscopo genérico' },
    { de: 'cliente', texto: 'Mas ele mostra a conta do meu nome letra por letra' },
  ] },
  { nome: 'Márcia T.', hora: '10:30', exemplo: true, ...img(7), mensagens: [
    { de: 'cliente', texto: 'O mapa diz que 2027 é meu Ano Pessoal 1, ano de começar' },
    { de: 'cliente', texto: 'Chorei lendo, parecia que alguém tinha escrito pra mim' },
  ] },
  { nome: 'Renata S.', hora: '19:40', exemplo: true, ...img(3), mensagens: [
    { de: 'cliente', texto: 'Terminei o ritual das 7 chaves hoje' },
    { de: 'cliente', texto: 'Pela primeira vez consegui ver o padrão de fora' },
  ] },
  { nome: 'Ricardo P.', hora: '18:59', exemplo: true, ...img(8), mensagens: [
    { de: 'cliente', texto: 'A parte do "por dentro e por fora" acertou em cheio' },
  ] },
  { nome: 'Aline F.', hora: '22:11', exemplo: true, ...img(6), mensagens: [
    { de: 'cliente', texto: 'Coloquei a Carta de papel de parede 😍' },
  ] },
  { nome: 'Patrícia M.', hora: '08:20', exemplo: true, ...img(2), mensagens: [
    { de: 'cliente', texto: 'Fiquei arrepiada com a parte do Ano Pessoal ✨' },
  ] },
];

/** Relatos em texto (opcional, só reais). */
export type Depoimento = { nome: string; cidade?: string; texto: string; trecho?: string; foto?: string };
export const depoimentos: Depoimento[] = [];

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/**
 * Famosos que ficaram conhecidos por outro nome. Fotos do Wikimedia Commons (licença livre), crédito obrigatório.
 * Números = Expressão (todas as letras), mesma convenção do site.
 */
export type Famoso = { id: string; nome: string; nascimento: string; foto: string; credito: string; nota: string };
export const famosos: Famoso[] = [
  { id: 'silvio', nome: 'Silvio Santos', nascimento: 'Senor Abravanel', foto: '/img/famosos/silvio.jpg', credito: 'Alan Santos/PR, CC BY 2.0', nota: 'Senor virou Silvio e manteve o 3, o número da comunicação. Virou o maior comunicador da TV.' },
  { id: 'bonner', nome: 'William Bonner', nascimento: 'William Bonemer Júnior', foto: '/img/famosos/bonner.jpg', credito: 'Leo Cabral, CC BY 2.0', nota: 'Saiu do 4, o número do esforço, para o 3 da comunicação. Virou a voz do jornal mais visto do país.' },
  { id: 'anitta', nome: 'Anitta', nascimento: 'Larissa de Macedo Machado', foto: '/img/anitta.jpg', credito: 'Jorge Jaramillo (JJxFile), CC BY-SA 4.0', nota: 'Do 3 para o 2, o número das parcerias. Poucas artistas cantaram com tanta gente.' },
  { id: 'pele', nome: 'Pelé', nascimento: 'Edson Arantes do Nascimento', foto: '/img/pele.jpg', credito: 'El Gráfico (1970), domínio público', nota: 'Do 6 para o 2: o apelido vibra no mesmo número da data em que ele nasceu.' },
];
