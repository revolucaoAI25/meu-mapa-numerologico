import { COOKIE, json, senhaOk, tokenPainel } from '@/lib/server/painel';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const { senha, sair } = await req.json().catch(() => ({}));
  if (sair) {
    const r = json({ ok: true });
    r.headers.append('set-cookie', `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
    return r;
  }
  if (!process.env.ADMIN_PASSWORD) return json({ erro: 'Configure ADMIN_PASSWORD na Vercel.' }, 503);
  if (!senhaOk(String(senha || ''))) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ erro: 'Senha incorreta' }, 401);
  }
  const r = json({ ok: true });
  r.headers.append('set-cookie', `${COOKIE}=${tokenPainel()}; Path=/; Max-Age=${60 * 60 * 24 * 30}; HttpOnly; Secure; SameSite=Lax`);
  return r;
}
