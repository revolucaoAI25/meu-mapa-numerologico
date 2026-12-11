import { pdfDoMapa } from '@/lib/pdf';
import { nomeArquivo, respostasDaUrl } from '@/lib/resolver';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  const { r, bumps } = respostasDaUrl(new URL(req.url));
  if (!r) return new Response('Leitura não encontrada. Abra o mapa pelo link do e-mail.', { status: 404 });
  const uso = (new URL(req.url).searchParams.get('uso') || '').slice(0, 80);
  const pdf = await pdfDoMapa(r, bumps, { uso });
  return new Response(new Uint8Array(pdf), {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': `attachment; filename="${nomeArquivo(r, 'meu-mapa-numerologico')}.pdf"`,
      'cache-control': 'private, max-age=3600',
    },
  });
}
