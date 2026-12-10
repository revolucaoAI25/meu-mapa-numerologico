/**
 * Motor de numerologia da Casa dos Números. É a ÚNICA fonte dos cálculos: quiz, prévia, mapa completo, PDF e bônus usam estas funções.
 *
 * Convenção (fechada; não mude depois de vender, senão o mapa de quem já comprou muda):
 * - Tabela pitagórica: A J S = 1 · B K T = 2 · C L U = 3 · D M V = 4 · E N W = 5 · F O X = 6 · G P Y = 7 · H Q Z = 8 · I R = 9.
 * - Acentos e cedilha saem antes da conta (Á = A, Ç = C). Espaços, hífens e apóstrofos não contam.
 * - Vogais: A E I O U. O Y e o W contam sempre como consoantes.
 * - Redução: soma dos algarismos até sobrar um dígito. 11, 22 e 33 são números mestres e não são reduzidos
 *   no Caminho de Vida, na Expressão, na Motivação e na Personalidade (o total é somado antes de reduzir).
 * - Caminho de Vida: soma de todos os algarismos da data (05/04/1990 → 0+5+0+4+1+9+9+0 = 28 → 10 → 1).
 * - Expressão: todas as letras do nome completo de nascimento. Motivação: só as vogais. Personalidade: só as consoantes.
 * - Ano Pessoal: dia + mês de nascimento + ano de referência (ano do calendário, de janeiro a dezembro), reduzido a 1–9.
 * - Mês Pessoal: Ano Pessoal + número do mês do calendário, reduzido a 1–9.
 * - Triângulo: a primeira linha são os valores das letras; cada casa de baixo é a soma das duas de cima reduzida a um dígito
 *   (4 + 1 = 5; 9 + 9 = 18 → 9), até sobrar uma casa só, a ponta.
 */

export const TABELA: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

export const VOGAIS = new Set(['A', 'E', 'I', 'O', 'U']);
export const MESTRES = new Set([11, 22, 33]);

/** Tira acentos e tudo que não for letra; mantém os espaços entre as palavras. */
export function normalizarNome(nome: string): string {
  return nome
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const letras = (nome: string) => normalizarNome(nome).replace(/\s/g, '').split('');
export const valor = (l: string) => TABELA[l] ?? 0;
const somaDigitos = (n: number) => String(n).split('').reduce((s, d) => s + Number(d), 0);

/** Reduz mostrando cada passo: [47, 11] ou [28, 10, 1]. Com `mestres`, para em 11, 22 e 33. */
export function reducao(total: number, mestres = true): number[] {
  const passos = [total];
  let n = total;
  while (n > 9 && !(mestres && MESTRES.has(n))) {
    n = somaDigitos(n);
    passos.push(n);
  }
  return passos;
}

export const reduzir = (total: number, mestres = true) => reducao(total, mestres).at(-1)!;

/** Um passo do triângulo: soma de duas casas reduzida a um dígito (sem mestres). */
export const casa = (a: number, b: number) => reduzir(a + b, false);

export type Conta = {
  /** Valores somados (letras ou algarismos), na ordem. */
  partes: { rotulo: string; valor: number }[];
  total: number;
  /** Passos da redução, do total ao número final: [47, 11]. */
  passos: number[];
  numero: number;
};

function conta(partes: { rotulo: string; valor: number }[], mestres = true): Conta {
  const total = partes.reduce((s, p) => s + p.valor, 0);
  const passos = reducao(total, mestres);
  return { partes, total, passos, numero: passos.at(-1)! };
}

export type Data = { dia: number; mes: number; ano: number };

export function dataValida(d: Partial<Data>): d is Data {
  if (!d.dia || !d.mes || !d.ano) return false;
  const dt = new Date(Date.UTC(d.ano, d.mes - 1, d.dia));
  return dt.getUTCFullYear() === d.ano && dt.getUTCMonth() === d.mes - 1 && dt.getUTCDate() === d.dia;
}

export const dd = (n: number) => String(n).padStart(2, '0');
export const dataTexto = (d: Data) => `${dd(d.dia)}/${dd(d.mes)}/${d.ano}`;

export function idade(d: Data, hoje = new Date()): number {
  let i = hoje.getFullYear() - d.ano;
  if (hoje.getMonth() + 1 < d.mes || (hoje.getMonth() + 1 === d.mes && hoje.getDate() < d.dia)) i--;
  return i;
}

/** Caminho de Vida: soma de todos os algarismos da data completa. */
export function caminhoDeVida(d: Data): Conta {
  const algs = `${dd(d.dia)}${dd(d.mes)}${d.ano}`.split('').map((a) => ({ rotulo: a, valor: Number(a) }));
  return conta(algs);
}

const contaLetras = (nome: string, filtro: (l: string) => boolean) =>
  conta(letras(nome).filter(filtro).map((l) => ({ rotulo: l, valor: valor(l) })));

export const expressao = (nome: string) => contaLetras(nome, () => true);
export const motivacao = (nome: string) => contaLetras(nome, (l) => VOGAIS.has(l));
export const personalidade = (nome: string) => contaLetras(nome, (l) => !VOGAIS.has(l));

/** Ano de referência do Ano Pessoal, da Bússola e do Calendário (edição da oferta). */
export const ANO_REF = 2027;

/** Ano Pessoal: dia + mês de nascimento + ano de referência, reduzido a 1–9. */
export function anoPessoal(d: Data, anoRef: number): Conta {
  const partes = [
    ...`${dd(d.dia)}${dd(d.mes)}`.split('').map((a) => ({ rotulo: a, valor: Number(a) })),
    ...String(anoRef).split('').map((a) => ({ rotulo: a, valor: Number(a) })),
  ];
  return conta(partes, false);
}

/** Mês Pessoal: Ano Pessoal + mês do calendário (1–12), reduzido a 1–9. */
export function mesPessoal(d: Data, anoRef: number, mes: number): Conta {
  const ap = anoPessoal(d, anoRef).numero;
  return conta(
    [
      { rotulo: `Ano ${ap}`, valor: ap },
      { rotulo: `Mês ${mes}`, valor: mes },
    ],
    false,
  );
}

/** Triângulo do nome: linhas da primeira (valores das letras) até a ponta. */
export function triangulo(nome: string): { letras: string[]; linhas: number[][] } {
  const ls = letras(nome);
  const linhas = [ls.map(valor)];
  while (linhas.at(-1)!.length > 1) {
    const l = linhas.at(-1)!;
    linhas.push(l.slice(1).map((v, i) => casa(l[i], v)));
  }
  return { letras: ls, linhas: ls.length ? linhas : [] };
}

/** Sequências de três ou mais algarismos iguais seguidos numa linha do triângulo (ex.: 4 4 4). */
export function sequencias(linhas: number[][]): { numero: number; linha: number; inicio: number; tamanho: number }[] {
  const out: { numero: number; linha: number; inicio: number; tamanho: number }[] = [];
  linhas.forEach((l, li) => {
    let i = 0;
    while (i < l.length) {
      let j = i;
      while (j + 1 < l.length && l[j + 1] === l[i]) j++;
      if (j - i + 1 >= 3) out.push({ numero: l[i], linha: li, inicio: i, tamanho: j - i + 1 });
      i = j + 1;
    }
  });
  return out;
}

export const primeiroNome = (nome: string) => normalizarNome(nome).split(' ')[0] ?? '';

/** Nome como a pessoa escreveu, com a primeira letra de cada palavra maiúscula (de, da, do, dos, das, e minúsculos). */
export function nomeBonito(nome: string): string {
  const min = new Set(['de', 'da', 'do', 'dos', 'das', 'e']);
  return nome
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((p, i) => (i > 0 && min.has(p.toLowerCase()) ? p.toLowerCase() : p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()))
    .join(' ');
}

export type Mapa = {
  nome: string;
  data: Data;
  anoRef: number;
  caminho: Conta;
  expressao: Conta;
  motivacao: Conta;
  personalidade: Conta;
  ano: Conta;
};

export function calcularMapa(nome: string, data: Data, anoRef = ANO_REF): Mapa {
  return {
    nome,
    data,
    anoRef,
    caminho: caminhoDeVida(data),
    expressao: expressao(nome),
    motivacao: motivacao(nome),
    personalidade: personalidade(nome),
    ano: anoPessoal(data, anoRef),
  };
}

/** Texto curto da redução: "28 → 10 → 1". */
export const setas = (c: Conta) => c.passos.join(' → ');
