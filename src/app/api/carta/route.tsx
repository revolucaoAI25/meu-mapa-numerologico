import { readFile } from 'fs/promises';
import path from 'path';
import { ImageResponse } from 'next/og';
import { mapaCompleto } from '@/lib/leitura';
import { nomeArquivo, respostasDaUrl } from '@/lib/resolver';

export const runtime = 'nodejs';

const fonte = (f: string) => readFile(path.join(process.cwd(), 'assets', 'fontes', f));

/** Carta do Meu Nome em PNG no formato de tela de celular (1080×1920). */
export async function GET(req: Request) {
  const { r } = await respostasDaUrl(new URL(req.url));
  if (!r) return new Response('Leitura não encontrada.', { status: 404 });
  const c = mapaCompleto(r).carta;
  const [serif, sans] = await Promise.all([fonte('serif.woff'), fonte('sans-700.woff')]);
  const img = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 50% 30%, #4A3858, #1B1323 70%)' }}>
        <div style={{ width: 860, height: 1480, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 70, borderRadius: 60, border: '3px solid #D9B678', background: 'linear-gradient(180deg, #3A2C48, #1B1323)', color: '#F8F2E6' }}>
          <div style={{ fontFamily: 'Sans', fontSize: 30, letterSpacing: 10, color: '#D9B678' }}>CARTA DO MEU NOME</div>
          <div style={{ fontFamily: 'Serif', fontSize: 80, marginTop: 70 }}>{c.nome}</div>
          <div style={{ fontFamily: 'Serif', fontSize: 360, color: '#F2DDAE', lineHeight: 1, marginTop: 30, textShadow: '0 0 60px rgba(242,221,174,.6)' }}>{String(c.numero)}</div>
          <div style={{ fontFamily: 'Sans', fontSize: 34, letterSpacing: 8, color: '#E7DEEA', marginTop: 10 }}>{c.posicao.toUpperCase()}</div>
          <div style={{ display: 'flex', fontFamily: 'Serif', fontSize: 46, textAlign: 'center', marginTop: 80, lineHeight: 1.3 }}>{`${c.potencial[0].toUpperCase()}${c.potencial.slice(1)}.`}</div>
          <div style={{ display: 'flex', marginTop: 'auto', padding: 40, borderRadius: 36, background: 'rgba(255,255,255,.07)', fontFamily: 'Serif', fontSize: 44, color: '#F2DDAE', textAlign: 'center', lineHeight: 1.3 }}>{c.pergunta}</div>
          <div style={{ fontFamily: 'Sans', fontSize: 24, letterSpacing: 8, color: '#D9B678', marginTop: 50 }}>CASA DOS NÚMEROS</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920, fonts: [{ name: 'Serif', data: serif, weight: 400 }, { name: 'Sans', data: sans, weight: 700 }] },
  );
  const buf = await img.arrayBuffer();
  return new Response(buf, { headers: { 'content-type': 'image/png', 'content-disposition': `attachment; filename="${nomeArquivo(r, 'carta-do-meu-nome')}.png"`, 'cache-control': 'private, max-age=3600' } });
}
