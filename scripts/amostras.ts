// Mostra a prévia de dois perfis diferentes: npx tsx scripts/amostras.ts
import { mapaCompleto, previa } from '../src/lib/leitura';
import type { Respostas } from '../src/lib/quiz';
const casos: Respostas[] = [
  { nome: 'Joana Prado', dia: 15, mes: 6, ano: 1984, genero: 'f', civil: 2, area: 'dinheiro', cena: 1, consequencia: 0, intencao: 0 },
  { nome: 'Pedro Henrique Souza', dia: 29, mes: 11, ano: 1972, genero: 'm', civil: 3, area: 'recomeco', cena: 2, consequencia: 3, intencao: 2 },
];
for (const r of casos) {
  const p = previa(r);
  const m = mapaCompleto(r);
  console.log(p.manchete);
  console.log(p.numeros.map((n) => `${n.rotulo} ${n.numero}`).join(' | '), '| Expressão', m.resumo[1].numero, '| Ano', m.resumo[4].numero);
  for (const b of p.blocos) console.log(`[${b.titulo}]`, b.paragrafos.join(' '));
  console.log('Chave:', p.chave.nome, '·', p.chave.pratica);
  console.log('---');
}
