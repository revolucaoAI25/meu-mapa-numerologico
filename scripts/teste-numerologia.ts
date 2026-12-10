import assert from 'node:assert/strict';
import { calcularMapa, expressao, triangulo, primeiroNome, setas, anoPessoal, mesPessoal, normalizarNome } from '../src/lib/numerologia';

// Exemplos do briefing
const m = calcularMapa('Marina Silva', { dia: 5, mes: 4, ano: 1990 }, 2026);
assert.equal(setas(m.caminho), '28 → 10 → 1');
assert.equal(setas(m.motivacao), '21 → 3');
assert.equal(setas(m.personalidade), '26 → 8');
assert.equal(setas(m.expressao), '47 → 11');
assert.deepEqual(triangulo('Marina').linhas[0], [4, 1, 9, 9, 5, 1]);
assert.equal(triangulo('Marina').linhas[1][0], 5);
assert.equal(setas(expressao('Anita')), '18 → 9');
assert.equal(setas(expressao('Anitta')), '20 → 2');
assert.equal(normalizarNome('  Conceição  d\'Ávila-Souza '), 'CONCEICAO D AVILA SOUZA');
assert.equal(primeiroNome('Marina Silva'), 'MARINA');
// Ano Pessoal 2026 de 05/04: 0+5+0+4+2+0+2+6 = 19 → 10 → 1
assert.equal(anoPessoal({ dia: 5, mes: 4, ano: 1990 }, 2026).numero, 1);
assert.equal(mesPessoal({ dia: 5, mes: 4, ano: 1990 }, 2026, 12).numero, 4);
// Mestre no Caminho: 29/11/1975 → 2+9+1+1+1+9+7+5 = 35 → 8 ; 11/11/1990 → 1+1+1+1+1+9+9+0 = 23 → 5 ; 29/09/1974 → 2+9+0+9+1+9+7+4=41→5
// 01/01/1999 → 0+1+0+1+1+9+9+9 = 30 → 3 ; 18/07/1985 → 1+8+0+7+1+9+8+5 = 39 → 12 → 3 ; 02/09/1980 → 0+2+0+9+1+9+8+0 = 29 → 11
assert.equal(calcularMapa('X', { dia: 2, mes: 9, ano: 1980 }).caminho.numero, 11);
console.log('Marina', m.caminho.numero, m.expressao.numero, m.motivacao.numero, m.personalidade.numero, m.ano.numero);
console.log('triângulo Marina', triangulo('Marina').linhas.map((l) => l.join(' ')).join(' / '));
const p = calcularMapa('Edson Arantes do Nascimento', { dia: 23, mes: 10, ano: 1940 });
console.log('Edson Arantes do Nascimento: expr', setas(p.expressao), '· Pelé', setas(expressao('Pelé')), '· caminho', setas(p.caminho));
console.log('Larissa de Macedo Machado', setas(expressao('Larissa de Macedo Machado')));
console.log('ok');
