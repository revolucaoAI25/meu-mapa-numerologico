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

export const especialista = {
  /** TROCAR: nome real da especialista (vazio = aparece só "Especialista da Casa dos Números"). */
  nome: process.env.NEXT_PUBLIC_ESPECIALISTA_NOME || '',
  /** TROCAR: função real. */
  funcao: process.env.NEXT_PUBLIC_ESPECIALISTA_FUNCAO || 'Numeróloga e responsável pelas leituras da Casa dos Números',
  /** Foto em public/img/ (quadrada, rosto centralizado). Vazio = selo da marca no lugar da foto. */
  foto: process.env.NEXT_PUBLIC_ESPECIALISTA_FOTO || '',
};

export const preco = {
  principal: 19.9,
  de: 97,
  bumps: [
    { id: 'nome-de-uso', nome: 'Meu Nome de Uso', preco: 9.9, desc: 'Compare o nome de nascimento com uma segunda grafia: nome profissional, apelido ou nome adotado depois do casamento.' },
    { id: 'calendario', nome: 'Meu Calendário Numerológico', preco: 7.9, desc: 'Leitura simbólica dos próximos 12 meses, com o tema de cada mês e espaço para uma intenção.' },
  ],
};

export type Depoimento = { nome: string; cidade?: string; texto: string; trecho?: string; foto?: string };
/** Só relatos reais e autorizados. Vazio = mostra a página de amostra. */
export const depoimentos: Depoimento[] = [];

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Fotos de famosos (Wikimedia Commons, licença livre). Crédito obrigatório: aparece embaixo da foto. */
export const famosos = {
  anitta: { foto: '/img/anitta.jpg', credito: 'Jorge Jaramillo (JJxFile), CC BY-SA 4.0, via Wikimedia Commons' },
  pele: { foto: '/img/pele.jpg', credito: 'El Gráfico (1970), domínio público, via Wikimedia Commons' },
};
