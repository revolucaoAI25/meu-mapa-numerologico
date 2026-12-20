import { criarToken, lerToken } from '@/lib/entrega';
import { decodificar } from '@/lib/quiz';
import { consolidar, corrigirLeitura, gravarLeitura } from '@/lib/server/acesso';

export const runtime = 'nodejs';

/** O comprador confirmou nome e data no link do e-mail: grava a leitura e devolve um link que já abre com ela. */
export async function POST(req: Request) {
  const { t, codigo } = await req.json().catch(() => ({}));
  const a = lerToken(typeof t === 'string' ? t : null);
  if (!a) return Response.json({ erro: 'link inválido' }, { status: 401 });
  if (!decodificar(typeof codigo === 'string' ? codigo : '')) return Response.json({ erro: 'dados inválidos' }, { status: 400 });
  if (a.ed) {
    // Link de correção: a leitura nova substitui a antiga e o link devolvido já não edita mais.
    await corrigirLeitura(a.e, codigo).catch(() => {});
    const novo = await consolidar({ e: a.e, n: a.n, o: a.o, b: a.b, r: codigo });
    return Response.json({ t: criarToken({ ...novo, r: codigo }) });
  }
  await gravarLeitura(a.e, codigo).catch(() => {});
  const novo = await consolidar({ ...a, r: a.r && decodificar(a.r) ? a.r : codigo });
  return Response.json({ t: criarToken(novo) });
}
