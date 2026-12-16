import { dbOn, rest, type Pedido } from '@/lib/server/db';
import { ehAdmin, json } from '@/lib/server/painel';

export const runtime = 'nodejs';

/** Período no fuso de Brasília. */
function periodo(p: string): { desde: Date; ate: Date } {
  const agora = new Date();
  const br = new Date(agora.getTime() - 3 * 3600e3);
  const meiaNoite = new Date(Date.UTC(br.getUTCFullYear(), br.getUTCMonth(), br.getUTCDate()) + 3 * 3600e3);
  if (p === 'ontem') return { desde: new Date(meiaNoite.getTime() - 864e5), ate: meiaNoite };
  if (p === '7d') return { desde: new Date(meiaNoite.getTime() - 6 * 864e5), ate: agora };
  if (p === '30d') return { desde: new Date(meiaNoite.getTime() - 29 * 864e5), ate: agora };
  return { desde: meiaNoite, ate: agora };
}

export async function GET(req: Request) {
  if (!(await ehAdmin())) return json({ erro: 'unauthorized' }, 401);
  if (!dbOn()) return json({ erro: 'Supabase não configurado (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY).' }, 503);
  const u = new URL(req.url).searchParams;
  const { desde, ate } = periodo(u.get('p') || 'hoje');
  const campanha = u.get('campanha') || null;
  const anuncio = u.get('anuncio') || null;
  const [f, o, pd] = await Promise.all([
    rest<{ evento: string; sessoes: number }[]>('rpc/cdn_funil', { method: 'POST', body: JSON.stringify({ desde, ate, campanha, anuncio }) }),
    rest<{ utm_campaign: string; utm_content: string; sessoes: number; checkouts: number }[]>('rpc/cdn_origens', { method: 'POST', body: JSON.stringify({ desde, ate }) }),
    rest<Pedido[]>(`cdn_pedidos?select=tipo,status,valor_centavos,email,utms&criado_em=gte.${desde.toISOString()}&criado_em=lt.${ate.toISOString()}`),
  ]);
  if (!f.ok) return json({ erro: f.erro }, 500);
  let pedidos = (pd.data || []).filter((p) => p.status === 'pago');
  if (campanha) pedidos = pedidos.filter((p) => String(p.utms?.utm_campaign ?? '') === campanha);
  if (anuncio) pedidos = pedidos.filter((p) => String(p.utms?.utm_content ?? '') === anuncio);
  const principais = pedidos.filter((p) => p.tipo === 'principal');
  const porTipo: Record<string, number> = {};
  for (const p of pedidos) porTipo[p.tipo] = (porTipo[p.tipo] || 0) + 1;
  return json({
    etapas: Object.fromEntries((f.data || []).map((x) => [x.evento, Number(x.sessoes)])),
    origens: o.data || [],
    vendas: {
      principal: principais.length,
      porTipo,
      receitaCentavos: pedidos.reduce((s, p) => s + (p.valor_centavos || 0), 0),
      reembolsos: (pd.data || []).filter((p) => p.status !== 'pago').length,
    },
  });
}
