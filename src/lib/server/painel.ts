import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'cdn_painel';
const senha = () => process.env.ADMIN_PASSWORD || '';
export const tokenPainel = () => createHmac('sha256', senha()).update('casa-dos-numeros/painel').digest('base64url');

export function senhaOk(s: string): boolean {
  const a = Buffer.from(s || '');
  const b = Buffer.from(senha());
  return !!senha() && a.length === b.length && timingSafeEqual(a, b);
}

export async function ehAdmin(): Promise<boolean> {
  if (!senha()) return false;
  const c = (await cookies()).get(COOKIE)?.value || '';
  const t = tokenPainel();
  return c.length === t.length && timingSafeEqual(Buffer.from(c), Buffer.from(t));
}

export const json = (d: unknown, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'no-store' } });
