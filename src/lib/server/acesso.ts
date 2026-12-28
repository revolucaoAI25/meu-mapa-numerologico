import { BUMP_IDS, ehProdutoV2, type Acesso } from '@/lib/entrega';
import { decodificar } from '@/lib/quiz';
import { dbOn, rest } from '@/lib/server/db';

type Linha = { tipo: string; status: string; leitura: string | null; nome: string | null; produto: string | null };

/**
 * Junta tudo o que o e-mail do token comprou: qualquer link (do mapa ou de um complemento) abre o mapa
 * com todos os complementos pagos e com a leitura, mesmo que ela tenha chegado em outro pedido.
 */
export async function consolidar(a: Acesso): Promise<Acesso> {
  if (!dbOn() || !a.e) return a;
  const q = await rest<Linha[]>(`cdn_pedidos?email=eq.${encodeURIComponent(a.e)}&select=tipo,status,leitura,nome,produto`);
  const ls = q.data || [];
  if (!ls.length) return a;
  const pagos = ls.filter((l) => l.status === 'pago');
  const bumps = [...new Set([...(a.b || []), ...pagos.map((l) => l.tipo).filter((t) => BUMP_IDS.includes(t))])];
  // A leitura salva no pedido vale mais que a do link: se o painel liberou uma correção, links antigos já abrem corrigidos.
  const doPedido = ls.find((l) => l.tipo === 'principal' && l.leitura && decodificar(l.leitura))?.leitura || ls.find((l) => l.leitura && decodificar(l.leitura))?.leitura;
  const leitura = doPedido || (a.r && decodificar(a.r) ? a.r : undefined);
  const v2 = a.v === 2 || pagos.some((l) => l.tipo === 'principal' && ehProdutoV2(l.produto));
  return { ...a, b: bumps, r: leitura, n: a.n || ls.find((l) => l.nome)?.nome || undefined, v: v2 ? 2 : undefined };
}

/** Grava a leitura confirmada pelo comprador nos pedidos dele que ainda não tinham leitura. */
export async function gravarLeitura(email: string, codigo: string) {
  if (!dbOn()) return;
  await rest(`cdn_pedidos?email=eq.${encodeURIComponent(email)}&leitura=is.null`, { method: 'PATCH', prefer: 'return=minimal', body: JSON.stringify({ leitura: codigo, atualizado_em: new Date().toISOString() }) });
}

/** Correção liberada no painel: substitui a leitura em todos os pedidos do e-mail. */
export async function corrigirLeitura(email: string, codigo: string) {
  if (!dbOn()) return;
  await rest(`cdn_pedidos?email=eq.${encodeURIComponent(email)}`, { method: 'PATCH', prefer: 'return=minimal', body: JSON.stringify({ leitura: codigo, atualizado_em: new Date().toISOString() }) });
}
