import { readFile } from 'fs/promises';
import path from 'path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Código do Seu Nome · Casa dos Números';

export default async function Og() {
  const [serif, selo] = await Promise.all([readFile(path.join(process.cwd(), 'assets', 'fontes', 'serif.woff')), readFile(path.join(process.cwd(), 'public', 'img', 'selo.png'))]);
  const linha = [4, 1, 9, 9, 5, 1];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: 'radial-gradient(circle at 70% 40%, #4A3858, #140E1A 70%)', color: '#F8F2E6', padding: 70, fontFamily: 'Serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 640 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${selo.toString('base64')}`} width={110} height={110} alt="" />
          <div style={{ fontSize: 26, letterSpacing: 8, color: '#D9B678', marginTop: 30 }}>CÓDIGO DO SEU NOME</div>
          <div style={{ fontSize: 68, lineHeight: 1.1, marginTop: 16 }}>Descubra a numerologia do seu nome e da sua data de nascimento</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginLeft: 50 }}>
          {[0, 1, 2, 3, 4, 5].map((l) => (
            <div key={l} style={{ display: 'flex', marginTop: 8 }}>
              {linha.slice(0, 6 - l).map((_, i) => {
                let v = linha.slice();
                for (let k = 0; k < l; k++) v = v.slice(1).map((x, j) => ((v[j] + x - 1) % 9) + 1);
                return (
                  <div key={i} style={{ width: 56, height: 56, margin: 3, borderRadius: 28, border: '2px solid #D9B678', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, background: l === 5 ? '#D9B678' : 'rgba(48,36,59,.8)', color: l === 5 ? '#30243B' : '#F8F2E6' }}>
                    {String(v[i])}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Serif', data: serif, weight: 400 }] },
  );
}
