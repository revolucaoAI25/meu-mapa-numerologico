import { BUMP_IDS, criarToken, ehProdutoV2, enviarMapa, linkMapa } from '@/lib/entrega';
import { dbOn, rest, type Pedido } from '@/lib/server/db';
import { ehAdmin, json } from '@/lib/server/painel';

export const runtime = 'nodejs';

type Cliente = { email: string; nome: string | null; leitura: string | null; bumps: string[]; v?: 2; pedidos: Pedido[]; ultimo: string; link: string | null; linkEditar: string | null; principal: boolean; estornado: boolean };

/** Junta os pedidos de um e-mail: um link só, com a leitura e todos os complementos pagos. */
function agrupar(pedidos: Pedido[]): Cliente[] {
  const m = new Map<string, Pedido[]>();
  for (const p of pedidos) m.set(p.email, [...(m.get(p.email) || []), p]);
  return [...m.entries()].map(([email, ps]) => {
    const pagos = ps.filter((p) => p.status === 'pago');
    const bumps = [...new Set(pagos.map((p) => p.tipo).filter((t) => BUMP_IDS.includes(t)))];
    const leitura = ps.find((p) => p.tipo === 'principal' && p.leitura)?.leitura || ps.find((p) => p.leitura)?.leitura || null;
    const nome = ps.find((p) => p.nome)?.nome || null;
    const v = pagos.some((p) => p.tipo === 'principal' && ehProdutoV2(p.produto)) ? (2 as const) : undefined;
    let link: string | null = null;
    let linkEditar: string | null = null;
    try {
      link = linkMapa(criarToken({ e: email, n: nome || undefined, r: leitura || undefined, b: bumps, o: ps[0]?.pedido, v }));
      // Link de correção: reabre o formulário de nome e data; a nova leitura substitui a antiga.
      linkEditar = linkMapa(criarToken({ e: email, n: nome || undefined, b: bumps, o: ps[0]?.pedido, ed: 1, v }));
    } catch {
      link = null;
    }
    return {
      email,
      nome,
      leitura,
      bumps,
      v,
      pedidos: ps,
      ultimo: ps.map((p) => p.criado_em).sort().pop() || '',
      link,
      linkEditar,
      principal: pagos.some((p) => p.tipo === 'principal'),
      estornado: ps.some((p) => p.tipo === 'principal' && p.status !== 'pago'),
    };
  });
}

async function doEmail(email: string) {
  const r = await rest<Pedido[]>(`cdn_pedidos?email=eq.${encodeURIComponent(email)}&select=*`);
  return agrupar(r.data || [])[0];
}

/** Busca por e-mail ou nome (vazio = últimos 40 clientes). */
export async function GET(req: Request) {
  if (!(await ehAdmin())) return json({ erro: 'unauthorized' }, 401);
  if (!dbOn()) return json({ erro: 'Supabase não configurado (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY).' }, 503);
  const q = (new URL(req.url).searchParams.get('q') || '').trim().toLowerCase().replace(/[(),*%]/g, '');
  const filtro = q ? `&or=(email.ilike.*${encodeURIComponent(q)}*,nome.ilike.*${encodeURIComponent(q)}*)` : '';
  const r = await rest<Pedido[]>(`cdn_pedidos?select=*&order=criado_em.desc&limit=200${filtro}`);
  if (!r.ok) return json({ erro: r.erro }, 500);
  const clientes = agrupar(r.data || []).sort((a, b) => (a.ultimo < b.ultimo ? 1 : -1)).slice(0, 40);
  return json({ clientes });
}

/** Ações: reenviar o e-mail do mapa, ou trocar o e-mail (cliente digitou errado) e reenviar. */
export async function POST(req: Request) {
  if (!(await ehAdmin())) return json({ erro: 'unauthorized' }, 401);
  const { acao, email, novo } = await req.json().catch(() => ({}));
  const c = await doEmail(String(email || '').toLowerCase());
  if (!c) return json({ erro: 'Cliente não encontrado' }, 404);
  let destino = c.email;
  if (acao === 'email') {
    const em = String(novo || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return json({ erro: 'E-mail inválido' }, 400);
    const up = await rest(`cdn_pedidos?email=eq.${encodeURIComponent(c.email)}`, { method: 'PATCH', prefer: 'return=minimal', body: JSON.stringify({ email: em, atualizado_em: new Date().toISOString() }) });
    if (!up.ok) return json({ erro: up.erro }, 500);
    destino = em;
  } else if (acao !== 'reenviar') return json({ erro: 'ação' }, 400);
  const r = await enviarMapa({ e: destino, n: c.nome || undefined, r: c.leitura || undefined, b: c.bumps, o: c.pedidos[0]?.pedido, v: c.v });
  return json({ ok: r.ok, erro: r.erro, email: destino });
}
