import { dbOn, rest } from '@/lib/server/db';

export const runtime = 'nodejs';

const VALIDAS = new Set(['abertura', 'comecou', 'cena', 'tempo', 'genero', 'data', 'caminho', 'famosos', 'nome', 'vogais', 'depoimento', 'especialista', 'trava', 'resultado', 'solucao', 'preco', 'checkout']);
const corta = (v: unknown, n: number) => (typeof v === 'string' && v ? v.slice(0, n) : null);

/** Etapas do funil para o painel. Sempre responde 204 e nunca atrasa a página. */
export async function POST(req: Request) {
  if (!dbOn()) return new Response(null, { status: 204 });
  try {
    const b = JSON.parse(await req.text());
    const sessao = corta(b.s, 40);
    const evento = typeof b.e === 'string' && VALIDAS.has(b.e) ? b.e : null;
    if (sessao && evento && /^[a-z0-9]+$/i.test(sessao)) {
      await rest('cdn_eventos?on_conflict=sessao,evento', {
        method: 'POST',
        prefer: 'resolution=ignore-duplicates,return=minimal',
        body: JSON.stringify({ sessao, evento, utm_source: corta(b.src, 80), utm_campaign: corta(b.cmp, 160), utm_content: corta(b.ad, 160) }),
      });
    }
  } catch {
    /* ignore */
  }
  return new Response(null, { status: 204 });
}
