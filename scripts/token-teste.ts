// Gera um link de teste do mapa do comprador: npx tsx scripts/token-teste.ts "cdn_MARINA-SILVA_05041990-f1r010" calendario,nome-de-uso
import { criarToken, linkMapa } from '../src/lib/entrega';
const [r, b] = process.argv.slice(2);
console.log(linkMapa(criarToken({ e: 'teste@example.com', n: 'Marina Silva', r: r || undefined, b: b ? b.split(',') : [] })));
