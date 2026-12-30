import type { Area } from './numeros';
import { diasParaAno } from './diagnostico';

/** V2 do quiz: nome do produto, caminhos da primeira pergunta e textos que mudam por área. */
export const PRODUTO_V2 = 'Meu Mapa Numerológico Completo';

export type CaminhoV2 = 'dinheiro' | 'trabalho' | 'amor' | 'familia' | 'rumo';

/** Cada caminho mostra 4 cenas; cada cena aponta para a área e a cena do conteúdo. */
export const CAMINHOS_V2: Record<CaminhoV2, { opcao: string; desc: string; icone: 'moedas' | 'maleta' | 'coracao' | 'casa' | 'ciclo'; cenas: [Area, number][] }> = {
  dinheiro: { opcao: 'Dinheiro', desc: 'Trabalho, me esforço e o dinheiro não fica.', icone: 'moedas', cenas: [['dinheiro', 0], ['dinheiro', 1], ['dinheiro', 2], ['dinheiro', 3]] },
  trabalho: { opcao: 'Trabalho', desc: 'Não me valorizam, ou nada do que eu começo vai para a frente.', icone: 'maleta', cenas: [['reconhecimento', 0], ['reconhecimento', 1], ['projetos', 0], ['projetos', 1]] },
  amor: { opcao: 'Amor', desc: 'Os relacionamentos acabam do mesmo jeito, ou a relação esfriou.', icone: 'coracao', cenas: [['amor', 0], ['amor', 1], ['amor', 2], ['amor', 3]] },
  familia: { opcao: 'Família', desc: 'Carrego todo mundo nas costas, ou a convivência virou briga.', icone: 'casa', cenas: [['familia', 0], ['familia', 1], ['familia', 2], ['familia', 3]] },
  rumo: { opcao: 'Rumo na vida', desc: 'A vida mudou e não sei qual caminho seguir agora.', icone: 'ciclo', cenas: [['recomeco', 0], ['recomeco', 1], ['recomeco', 2]] },
};
export const CAMINHO_IDS_V2 = Object.keys(CAMINHOS_V2) as CaminhoV2[];

export const caminhoDaArea = (a: Area): CaminhoV2 =>
  a === 'reconhecimento' || a === 'projetos' ? 'trabalho' : a === 'recomeco' ? 'rumo' : (a as CaminhoV2);

/** "...bloqueios impedindo que ele vire ___" */
export const VIRA: Record<Area, string> = {
  dinheiro: 'prosperidade',
  reconhecimento: 'reconhecimento',
  projetos: 'resultado',
  recomeco: 'um novo caminho',
  amor: 'um amor que dá certo',
  familia: 'paz na sua família',
};

/** "O que trava ___ não é falta de esforço" */
export const TRAVA_OBJ: Record<Area, string> = {
  dinheiro: 'a sua prosperidade',
  reconhecimento: 'o seu reconhecimento',
  projetos: 'os seus projetos',
  recomeco: 'o seu recomeço',
  amor: 'o seu amor',
  familia: 'a paz na sua família',
};

export const PADRAO_CONTINUA: Record<Area, string> = {
  dinheiro: 'Sem destravar, o padrão continua: mais esforço, o mesmo resultado.',
  reconhecimento: 'Sem destravar, o padrão continua: você entrega mais, e quem aparece são os outros.',
  projetos: 'Sem destravar, o padrão continua: mais um começo, o mesmo abandono.',
  recomeco: 'Sem destravar, o padrão continua: mais um ano esperando a hora certa.',
  amor: 'Sem destravar, o padrão continua: outra pessoa, a mesma história.',
  familia: 'Sem destravar, o padrão continua: o mesmo peso, as mesmas brigas.',
};

/** Linha abaixo do nome do produto. */
export const SUBTITULO_V2: Record<Area, string> = {
  dinheiro: 'o que o seu nome e a sua data revelam sobre o seu dinheiro, e como destravar',
  reconhecimento: 'o que o seu nome e a sua data revelam sobre o seu trabalho, e como destravar',
  projetos: 'o que o seu nome e a sua data revelam sobre o seu trabalho, e como destravar',
  recomeco: 'o que o seu nome e a sua data revelam sobre o seu próximo caminho, e como destravar',
  amor: 'o que o seu nome e a sua data revelam sobre o seu amor, e como destravar',
  familia: 'o que o seu nome e a sua data revelam sobre a sua família, e como destravar',
};

/** "Um capítulo inteiro sobre ___" */
export const SOBRE: Record<Area, string> = {
  dinheiro: 'o seu dinheiro',
  reconhecimento: 'o seu trabalho',
  projetos: 'o seu trabalho',
  recomeco: 'o seu próximo caminho',
  amor: 'o seu amor',
  familia: 'a sua família',
};

export const BIO_V2 = [
  'Helena chegou à numerologia procurando entender **por que os mesmos problemas se repetiam** na própria vida: no dinheiro, no amor e dentro de casa.',
  '**No próprio nome encontrou a resposta.** Faltavam números, e um padrão se repetia no triângulo. Quando entendeu o que cada bloqueio pedia, começou a trabalhar um por um.',
  'Hoje ela conduz as leituras da Casa dos Números para mostrar a cada pessoa **o que trava o próprio nome e o caminho para destravar.**',
];

export type Urgencia = { tipo: 'antes' | 'inicio' | 'andamento'; dias: number; curto: string };

/**
 * Urgência do Ano Pessoal. Antes da virada: contagem até 1º de janeiro.
 * Depois: contagem até o fim dos primeiros 90 dias do ano, que definem o ritmo do ciclo.
 */
export function urgencia(anoRef: number, agora = new Date()): Urgencia {
  const antes = diasParaAno(anoRef);
  if (antes > 0) return { tipo: 'antes', dias: antes, curto: `seu Ano Pessoal ${anoRef} começa em ${antes} ${antes === 1 ? 'dia' : 'dias'}` };
  const inicio = new Date(anoRef, 0, 1).getTime();
  const passados = Math.floor((agora.getTime() - inicio) / 86400000);
  const restam = 90 - passados;
  if (restam > 0) return { tipo: 'inicio', dias: restam, curto: `${restam} ${restam === 1 ? 'dia' : 'dias'} para fechar os 90 primeiros dias do seu ${anoRef}` };
  return { tipo: 'andamento', dias: 0, curto: `seu Ano Pessoal ${anoRef} já está em andamento` };
}

/** "Como aparece ___" / "E não fica só ___" */
export const NA_AREA: Record<Area, string> = {
  dinheiro: 'no seu dinheiro',
  reconhecimento: 'no seu trabalho',
  projetos: 'nos seus projetos',
  recomeco: 'no seu recomeço',
  amor: 'no seu amor',
  familia: 'na sua família',
};

/** Nome do produto na entrega: Amor e Família só existem na V2. */
export const produtoDaArea = (a: Area, padrao: string) => (a === 'amor' || a === 'familia' ? PRODUTO_V2 : padrao);
