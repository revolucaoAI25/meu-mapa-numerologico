import { BUMP_IDS, criarToken, linkMapa, linkPdf } from '@/lib/entrega';
import { ehAdmin, json } from '@/lib/server/painel';
import { decodificar } from '@/lib/quiz';

export const runtime = 'nodejs';

/** Link manual (compras de antes do painel, ou pedido que não chegou pelo webhook). */
export async function POST(req: Request) {
  if (!(await ehAdmin())) return json({ erro: 'unauthorized' }, 401);
  const { email, nome, leitura, bumps } = await req.json().catch(() => ({}));
  const e = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return json({ erro: 'E-mail inválido' }, 400);
  const cod = /cdn_[A-Za-z-]+_[0-9]{8}-[a-z0-9]+/.exec(String(leitura || ''))?.[0];
  if (leitura && !(cod && decodificar(cod))) return json({ erro: 'Código da leitura inválido (começa com cdn_)' }, 400);
  try {
    const t = criarToken({ e, n: String(nome || '').trim() || undefined, r: cod, b: (Array.isArray(bumps) ? bumps : []).filter((b: string) => BUMP_IDS.includes(b)) });
    return json({ link: linkMapa(t), pdf: cod ? linkPdf(t) : null });
  } catch (err) {
    return json({ erro: String(err) }, 500);
  }
}
