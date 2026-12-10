import { previa, mapaCompleto } from '../src/lib/leitura';
import { codificar, decodificar, type Respostas } from '../src/lib/quiz';
const r: Respostas = { nome: 'Marina Silva', dia: 5, mes: 4, ano: 1990, genero: 'f', civil: 2, area: 'reconhecimento', cena: 0, consequencia: 3, intencao: 0 };
const p = previa(r, 2026);
console.log(p.manchete); console.log(p.numeros.map(n=>`${n.numero} ${n.rotulo}`).join(' · '));
for (const b of p.blocos) { console.log('\n## '+b.titulo); b.paragrafos.forEach(x=>console.log(x)); }
console.log('\nCHAVE', p.chave);
const c = codificar(r); console.log(c, JSON.stringify(decodificar(c)));
const r2 = { ...r, nome: 'João Pedro Albuquerque', dia: 2, mes: 9, ano: 1980, genero: 'm' as const, area: 'dinheiro' as const, cena: 1, consequencia: 2, intencao: 1 };
const p2 = previa(r2, 2026); console.log('\n'+p2.manchete); p2.blocos.forEach(b=>{console.log('## '+b.titulo); b.paragrafos.forEach(x=>console.log(x));});
const mc = mapaCompleto(r2, 2026); console.log(mc.resumo, mc.calendario.slice(0,3), mc.chaves[5]);
