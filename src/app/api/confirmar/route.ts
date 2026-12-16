import { criarToken, lerToken } from '@/lib/entrega';
import { decodificar } from '@/lib/quiz';
import { consolidar, gravarLeitura } from '@/lib/server/acesso';

export const runtime = 'nodejs';

/** O comprador confirmou nome e data no link do e-mail: grava a leitura e devolve um link que já abre com ela. */
export async function POST(req: Request) {
  const { t, codigo } = await req.json().catch(() => ({}));
  const a = lerToken(typeof t === 'string' ? t : null);
  if (!a) return Response.json({ erro: 'link inválido' }, { status: 401 });
  if (!decodificar(typeof codigo === 'string' ? codigo : '')) return Response.json({ erro: 'dados inválidos' }, { status: 400 });
  await gravarLeitura(a.e, codigo).catch(() => {});
  const novo = await consolidar({ ...a, r: a.r && decodificar(a.r) ? a.r : codigo });
  return Response.json({ t: criarToken(novo) });
}
