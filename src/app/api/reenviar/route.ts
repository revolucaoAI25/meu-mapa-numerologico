import { enviarMapa } from '@/lib/entrega';
import { consolidar } from '@/lib/server/acesso';
import { dbOn, rest } from '@/lib/server/db';

export const runtime = 'nodejs';

const ultimo = new Map<string, number>();
const RESPOSTA = 'Se existe uma compra aprovada neste e-mail, o acesso acabou de ser reenviado. Confira também a caixa de spam e promoções.';

/** “Não recebi”: reenvia um único link com o mapa e todos os complementos pagos por este e-mail. */
export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  const e = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return Response.json({ erro: 'Digite um e-mail válido.' }, { status: 400 });
  if (!dbOn()) return Response.json({ msg: RESPOSTA });
  const agora = Date.now();
  if (agora - (ultimo.get(e) || 0) < 120_000) return Response.json({ msg: 'Acabamos de reenviar. Aguarde dois minutos antes de pedir de novo.' });
  ultimo.set(e, agora);
  const q = await rest<{ tipo: string; pedido: string }[]>(`cdn_pedidos?email=eq.${encodeURIComponent(e)}&status=eq.pago&select=tipo,pedido`);
  const ls = q.data || [];
  if (ls.length) {
    const a = await consolidar({ e, o: ls.find((l) => l.tipo === 'principal')?.pedido || ls[0].pedido });
    await enviarMapa(a).catch(() => {});
  }
  return Response.json({ msg: RESPOSTA });
}
