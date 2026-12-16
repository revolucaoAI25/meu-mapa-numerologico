
/**
 * Supabase pela API REST (PostgREST), só no servidor e com a service role.
 * Sem SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY o site funciona normalmente: só não guarda pedidos nem o funil.
 */
export const dbOn = () => !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

export async function rest<T = unknown>(path: string, init: RequestInit & { prefer?: string } = {}): Promise<{ ok: boolean; data: T | null; erro?: string }> {
  const url = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!url || !key) return { ok: false, data: null, erro: 'Supabase não configurado' };
  // Aceita a chave nova (sb_secret_…, vai só no apikey) e a antiga service_role (JWT, vai também no Authorization).
  const headers: Record<string, string> = { apikey: key, 'content-type': 'application/json' };
  if (key.startsWith('eyJ')) headers.authorization = `Bearer ${key}`;
  if (init.prefer) headers.prefer = init.prefer;
  try {
    const r = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers as Record<string, string>) }, cache: 'no-store' });
    const txt = await r.text();
    if (!r.ok) {
      console.error('supabase', r.status, txt.slice(0, 200));
      return { ok: false, data: null, erro: `Supabase ${r.status}: ${txt.slice(0, 160)}` };
    }
    return { ok: true, data: txt ? (JSON.parse(txt) as T) : null };
  } catch (e) {
    return { ok: false, data: null, erro: String(e).slice(0, 160) };
  }
}

export type Pedido = {
  pedido: string;
  email: string;
  nome: string | null;
  produto: string | null;
  tipo: string; // 'principal' ou o id do complemento
  valor_centavos: number | null;
  status: string; // pago | reembolsado | chargeback
  leitura: string | null;
  metodo: string | null;
  utms: Record<string, unknown> | null;
  email_ok: boolean | null;
  email_erro: string | null;
  criado_em: string;
  atualizado_em: string;
};

/** Grava ou atualiza o pedido (chave = id do pedido na Kiwify + tipo). Falha aqui nunca bloqueia a entrega. */
export async function salvarPedido(p: Partial<Pedido> & { pedido: string; email: string; tipo: string; status: string }) {
  if (!dbOn() || !p.pedido) return;
  const linha = { ...p, atualizado_em: new Date().toISOString() };
  await rest('cdn_pedidos?on_conflict=pedido,tipo', { method: 'POST', prefer: 'resolution=merge-duplicates,return=minimal', body: JSON.stringify(linha) });
}
