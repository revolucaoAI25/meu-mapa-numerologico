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
  foto: process.env.NEXT_PUBLIC_ESPECIALISTA_FOTO || '',
  chamada: 'Bloqueio de nome não é sentença. É um padrão. E padrão se trabalha.',
  bio: [
    'Helena chegou à numerologia procurando entender por que tanto esforço não virava resultado na própria vida: trabalhava muito, ganhava pouco e via tudo escapar.',
    'No próprio nome encontrou a resposta. Faltavam números, e um padrão se repetia no triângulo. Quando entendeu o que cada bloqueio pedia, começou a trabalhar um por um.',
    'Hoje ela conduz as leituras da Casa dos Números para mostrar a cada pessoa o que trava o próprio nome e o caminho para destravar.',
  ],
  selos: ['Numerologia pitagórica', 'Leitura de nome e data', 'Criadora do Ritual das 7 Chaves'],
};

export const preco = {
  principal: 19.9,
  de: 97,
  bumps: [
    { id: 'nome-de-uso', nome: 'Meu Nome de Uso', preco: 9.9, desc: 'Compare o nome de nascimento com uma segunda grafia: nome profissional, apelido ou nome adotado depois do casamento.' },
    { id: 'calendario', nome: 'Meu Calendário Numerológico', preco: 7.9, desc: 'O seu 2027 mês a mês: o número de cada mês, o tema, uma pergunta e espaço para a sua intenção.' },
  ],
};

/**
 * Prints de WhatsApp. Use SÓ prints reais e autorizados (imagem em public/depoimentos/).
 * Os itens com `exemplo: true` são modelos de layout e aparecem com a etiqueta "Exemplo": troque antes de anunciar.
 */
export type Print = { nome: string; hora: string; imagem?: string; exemplo?: boolean; mensagens: { de: 'cliente' | 'casa'; texto: string; hora?: string }[] };
export const prints: Print[] = [
  { nome: 'Cláudia R.', hora: '21:14', exemplo: true, mensagens: [
    { de: 'cliente', texto: 'Gente, a parte das travas sou eu escrita 😭' },
    { de: 'cliente', texto: 'Não tem o 8 no meu nome e eu SEMPRE travo na hora de cobrar' },
    { de: 'casa', texto: 'O mapa completo tem a prática certinha pra isso, Cláudia 💛' },
  ] },
  { nome: 'Patrícia M.', hora: '08:02', exemplo: true, mensagens: [
    { de: 'cliente', texto: 'Li meu mapa ontem à noite e fiquei arrepiada com a parte do Ano Pessoal' },
    { de: 'cliente', texto: 'Faz todo sentido com o que eu tô vivendo agora ✨' },
  ] },
  { nome: 'Renata S.', hora: '19:40', exemplo: true, mensagens: [
    { de: 'cliente', texto: 'Achei que ia ser genérico, mas tem a conta do meu nome todinha, letra por letra' },
    { de: 'cliente', texto: 'Muito bem feito, de verdade' },
  ] },
  { nome: 'Juliana A.', hora: '12:27', exemplo: true, mensagens: [
    { de: 'cliente', texto: 'Comecei as 7 chaves hoje. Dia 1 feito 🔑' },
    { de: 'cliente', texto: 'A pergunta do dia mexeu comigo' },
  ] },
  { nome: 'Sandra L.', hora: '16:55', exemplo: true, mensagens: [
    { de: 'cliente', texto: 'Mostrei o “por dentro e por fora” pro meu marido e ele falou: é exatamente você kkkkk' },
    { de: 'cliente', texto: 'Agora ele quer fazer o dele' },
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
  { id: 'anitta', nome: 'Anitta', nascimento: 'Larissa de Macedo Machado', foto: '/img/anitta.jpg', credito: 'Jorge Jaramillo (JJxFile), CC BY-SA 4.0', nota: 'Do 3 para o 2, o número das parcerias. Poucas artistas fizeram tantos feats.' },
  { id: 'pele', nome: 'Pelé', nascimento: 'Edson Arantes do Nascimento', foto: '/img/pele.jpg', credito: 'El Gráfico (1970), domínio público', nota: 'Do 6 para o 2: o apelido vibra no mesmo número da data em que ele nasceu.' },
];
