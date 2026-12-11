/**
 * Calendário pessoal: Mês Pessoal (complemento "Meu Calendário Numerológico") e Dia Pessoal
 * (complemento "Meus Dias de Ouro"). Mesma convenção do mapa:
 * - Ano Pessoal = dia + mês de nascimento + ano de referência, reduzido a 1–9.
 * - Mês Pessoal = Ano Pessoal + número do mês (1–12), reduzido a 1–9.
 * - Dia Pessoal = Mês Pessoal + dia do calendário (1–31), reduzido a 1–9.
 */
import { anoPessoal, mesPessoal, reduzir, type Data } from './numerologia';
import { gen, MESES, type Genero } from './quiz';

/** O que cada Mês Pessoal pede: foco, o que fazer, o que evitar e o tema do dinheiro. */
export const MES_PESSOAL: Record<number, { nome: string; foco: string; fazer: string[]; evitar: string; dinheiro: string }> = {
  1: {
    nome: 'Mês de começar',
    foco: 'Abrir um ciclo novo. O que você inicia agora ganha força nos meses seguintes.',
    fazer: ['Tomar a decisão que está adiando', 'Começar um projeto, curso ou fonte de renda', 'Agir antes de ter tudo perfeito'],
    evitar: 'Esperar aprovação dos outros para dar o primeiro passo.',
    dinheiro: 'Abra a reserva, a planilha ou a conta separada que você vive adiando.',
  },
  2: {
    nome: 'Mês de parceria',
    foco: 'Cultivar o que já começou, com paciência e boas alianças.',
    fazer: ['Ter a conversa que vem adiando', 'Fechar acordos e combinados por escrito', 'Pedir ajuda a quem entende do assunto'],
    evitar: 'Atropelar as pessoas por pressa de ver resultado.',
    dinheiro: 'Combine as contas da casa com quem divide a vida com você. Acordo claro evita vazamento.',
  },
  3: {
    nome: 'Mês de mostrar',
    foco: 'Expressão, comunicação e visibilidade. É hora de aparecer.',
    fazer: ['Falar do seu trabalho para mais gente', 'Divulgar, postar, apresentar', 'Retomar contatos e indicações'],
    evitar: 'Espalhar energia em mil ideias e gastos por impulso social.',
    dinheiro: 'Venda o que você sabe fazer: quem não é visto não é lembrado na hora de contratar.',
  },
  4: {
    nome: 'Mês de organizar',
    foco: 'Base, rotina e método. O que você arruma agora sustenta o resto do ano.',
    fazer: ['Listar todas as contas e dívidas', 'Montar o orçamento do mês', 'Criar uma rotina simples e cumprir'],
    evitar: 'Largar a organização na primeira semana difícil.',
    dinheiro: 'Mês ideal para colocar cada real no papel e cortar o que escapa sem você perceber.',
  },
  5: {
    nome: 'Mês de mudar',
    foco: 'Movimento, novidade e liberdade. Algo pede para sair do lugar.',
    fazer: ['Testar um caminho diferente', 'Renegociar o que ficou pequeno', 'Aceitar um convite fora da rotina'],
    evitar: 'Decisões por impulso e compras para aliviar a ansiedade.',
    dinheiro: 'Bom para buscar uma renda extra. Ruim para gastar o que levou tempo para juntar.',
  },
  6: {
    nome: 'Mês de cuidar',
    foco: 'Casa, família e responsabilidade. O afeto pede atenção.',
    fazer: ['Resolver pendências da casa', 'Cuidar da saúde e da rotina da família', 'Incluir você na lista de quem merece cuidado'],
    evitar: 'Assumir a conta e o problema de todo mundo.',
    dinheiro: 'Antes de ajudar alguém com dinheiro, separe primeiro a sua parte.',
  },
  7: {
    nome: 'Mês de entender',
    foco: 'Pausa, estudo e intuição. Menos pressa, mais clareza.',
    fazer: ['Estudar antes de investir', 'Rever o que deu certo e o que não deu', 'Reservar tempo de silêncio para decidir'],
    evitar: 'Grandes compras, empréstimos e decisões no calor do momento.',
    dinheiro: 'Analise antes de assinar. É um mês para planejar o dinheiro, não para arriscar.',
  },
  8: {
    nome: 'Mês de colher',
    foco: 'Resultado, poder pessoal e dinheiro. O mês mais forte do ano para prosperidade.',
    fazer: ['Cobrar o que te devem', 'Pedir aumento ou ajustar o seu preço', 'Fechar negócios e propostas'],
    evitar: 'Recuar na hora de dizer o seu valor.',
    dinheiro: 'Negocie, venda e cobre. O que você pedir com firmeza neste mês tende a vir.',
  },
  9: {
    nome: 'Mês de soltar',
    foco: 'Encerramento e limpeza. Abra espaço para o que vem.',
    fazer: ['Quitar ou renegociar uma dívida', 'Cancelar o que só pesa (assinaturas, compromissos)', 'Doar, vender ou desapegar do que não usa'],
    evitar: 'Começar algo grande sem fechar o que está aberto.',
    dinheiro: 'Feche ralos: dívida, juros, assinatura esquecida. O que sai agora libera o próximo ciclo.',
  },
};

/** Categorias do Dia Pessoal no complemento "Meus Dias de Ouro". */
export type CategoriaDia = 'ouro' | 'inicio' | 'base' | 'soltar' | 'pausa' | 'mostrar' | 'parceria' | 'movimento' | 'cuidado';
export const DIA_PESSOAL: Record<number, { cat: CategoriaDia; nome: string; uso: string }> = {
  1: { cat: 'inicio', nome: 'Dia de começar', uso: 'Começar, lançar, mandar a primeira mensagem, dar o primeiro passo.' },
  2: { cat: 'parceria', nome: 'Dia de parceria', uso: 'Conversar, combinar, pedir ajuda, fechar acordo com calma.' },
  3: { cat: 'mostrar', nome: 'Dia de mostrar', uso: 'Divulgar, postar, apresentar o seu trabalho, falar em público.' },
  4: { cat: 'base', nome: 'Dia de organizar', uso: 'Pagar contas, fazer orçamento, arrumar papéis e planilhas.' },
  5: { cat: 'movimento', nome: 'Dia de movimento', uso: 'Mudanças, viagens, testar algo novo. Cuidado com compras por impulso.' },
  6: { cat: 'cuidado', nome: 'Dia de cuidar', uso: 'Casa, família, saúde. Ajudar sem esquecer de você.' },
  7: { cat: 'pausa', nome: 'Dia de pausa', uso: 'Estudar, planejar, ouvir a intuição. Evite assinar e gastar alto.' },
  8: { cat: 'ouro', nome: 'Dia de Ouro', uso: 'Cobrar, negociar, vender, pedir aumento, assinar contrato.' },
  9: { cat: 'soltar', nome: 'Dia de soltar', uso: 'Quitar, cancelar, encerrar, desapegar, perdoar uma dívida antiga.' },
};

export type MesDetalhado = {
  mes: number;
  nome: string;
  ano: number;
  numero: number;
  conta: string;
  tema: (typeof MES_PESSOAL)[number];
};

export function calendarioDetalhado(d: Data, ano: number): MesDetalhado[] {
  const ap = anoPessoal(d, ano).numero;
  return Array.from({ length: 12 }, (_, i) => {
    const mes = i + 1;
    const n = mesPessoal(d, ano, mes).numero;
    return { mes, nome: MESES[i], ano, numero: n, conta: `${ap} + ${mes} = ${ap + mes}${ap + mes > 9 ? ` → ${n}` : ''}`, tema: MES_PESSOAL[n] };
  });
}

export type DiaOuro = { dia: number; semana: number; numero: number; cat: CategoriaDia; duplo: boolean };
export type MesDias = { mes: number; nome: string; numeroMes: number; inicioSemana: number; dias: DiaOuro[] };

/** Todos os dias do ano com o Dia Pessoal. `duplo` = Dia de Ouro (8) dentro de um mês de colher (8) ou de começar (1). */
export function diasDoAno(d: Data, ano: number): MesDias[] {
  return Array.from({ length: 12 }, (_, i) => {
    const mes = i + 1;
    const numeroMes = mesPessoal(d, ano, mes).numero;
    const total = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
    const inicioSemana = new Date(Date.UTC(ano, i, 1)).getUTCDay();
    const dias = Array.from({ length: total }, (_, k) => {
      const dia = k + 1;
      const numero = reduzir(numeroMes + reduzir(dia, false), false);
      return { dia, semana: (inicioSemana + k) % 7, numero, cat: DIA_PESSOAL[numero].cat, duplo: numero === 8 && (numeroMes === 8 || numeroMes === 1) };
    });
    return { mes, nome: MESES[i], numeroMes, inicioSemana, dias };
  });
}

/** Resumo do ano para a abertura do complemento. */
export function resumoDias(meses: MesDias[]) {
  const todos = meses.flatMap((m) => m.dias.map((x) => ({ ...x, mes: m.mes, nomeMes: m.nome })));
  const conta = (c: CategoriaDia) => todos.filter((x) => x.cat === c).length;
  return {
    ouro: conta('ouro'),
    inicio: conta('inicio'),
    base: conta('base'),
    soltar: conta('soltar'),
    pausa: conta('pausa'),
    duplos: todos.filter((x) => x.duplo),
    mesOuro: meses.find((m) => m.numeroMes === 8),
  };
}

export const textoGen = (s: string, g?: Genero) => gen(s, g);
