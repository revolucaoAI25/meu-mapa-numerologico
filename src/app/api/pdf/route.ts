import { pdfDoMapa } from '@/lib/pdf';
import { nomeArquivo, respostasDaUrl } from '@/lib/resolver';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  const { r, bumps, v } = await respostasDaUrl(new URL(req.url));
  if (!r) return new Response('Leitura não encontrada. Abra o mapa pelo link do e-mail.', { status: 404 });
  const par = (new URL(req.url).searchParams.get('par') || '').slice(0, 120);
  let pdf: Buffer;
  try {
    pdf = await pdfDoMapa(r, bumps, { par, v });
  } catch (e) {
    const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
    console.error('[api/pdf] falha ao gerar', msg, e instanceof Error ? e.stack : '');
    return new Response(`Falha ao gerar o PDF. (${msg.slice(0, 300)})`, { status: 500 });
  }
  return new Response(new Uint8Array(pdf), {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': `attachment; filename="${nomeArquivo(r, 'meu-mapa-numerologico')}.pdf"`,
      'cache-control': 'private, max-age=3600',
    },
  });
}
