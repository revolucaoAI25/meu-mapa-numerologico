/** Selo da Casa dos Números (desenhado em SVG a partir do logotipo): lua crescente, estrela e o triângulo de seis casas. */
export function Selo({ className = '', fundo = true, animado = false }: { className?: string; fundo?: boolean; animado?: boolean }) {
  const casas = [
    [62, 78],
    [100, 78],
    [138, 78],
    [81, 111],
    [119, 111],
    [100, 144],
  ];
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Casa dos Números">
      <defs>
        <linearGradient id="ouroSelo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3B6" />
          <stop offset=".5" stopColor="#D9B678" />
          <stop offset="1" stopColor="#B48F4E" />
        </linearGradient>
        <radialGradient id="casaSelo" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#FFF6DD" />
          <stop offset="1" stopColor="#F2DDAE" />
        </radialGradient>
      </defs>
      {fundo && <circle cx="100" cy="100" r="96" fill="#30243B" />}
      <circle cx="100" cy="100" r="95" fill="none" stroke="url(#ouroSelo)" strokeWidth="4" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="url(#ouroSelo)" strokeWidth="1" opacity=".8" />
      <g className={animado ? 'origin-center animate-giraLento' : ''} style={{ transformOrigin: '100px 100px' }}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          const x = Math.round((100 + Math.sin(a) * 80) * 100) / 100;
          const y = Math.round((100 - Math.cos(a) * 80) * 100) / 100;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 360) / 8})`}>
              {[-3, 0, 3].map((d) => (
                <line key={d} x1={d} y1={-4} x2={d} y2={4} stroke="#D9B678" strokeWidth="1.1" />
              ))}
            </g>
          );
        })}
      </g>
      <path d="M102.5 34.0 A66 66 0 1 0 150.6 142.4 A60 60 0 1 1 102.5 34.0 Z" fill="url(#ouroSelo)" opacity=".95" />
      <path d="M150 42 l2.6 9.4 9.4 2.6 -9.4 2.6 -2.6 9.4 -2.6 -9.4 -9.4 -2.6 9.4 -2.6z" fill="#F2DDAE" />
      <g stroke="#D9B678" strokeWidth="1.8">
        <line x1="62" y1="78" x2="138" y2="78" />
        <line x1="62" y1="78" x2="100" y2="144" />
        <line x1="138" y1="78" x2="100" y2="144" />
        <line x1="100" y1="78" x2="81" y2="111" />
        <line x1="100" y1="78" x2="119" y2="111" />
        <line x1="81" y1="111" x2="119" y2="111" />
      </g>
      {casas.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="11" fill="url(#casaSelo)" stroke="#D9B678" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function Marca({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <Selo className="h-11 w-11 drop-shadow-[0_0_14px_rgba(217,182,120,.45)]" />
      <span className="h-8 w-px bg-ouro/50" />
      <span className="font-serif text-[19px] leading-[1.05] text-marfim">
        Casa dos
        <br />
        Números
      </span>
    </div>
  );
}

/** Estrela de quatro pontas (ornamento). */
export function Estrela({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0 C12.6 8 16 11.4 24 12 C16 12.6 12.6 16 12 24 C11.4 16 8 12.6 0 12 C8 11.4 11.4 8 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** Mandala de geometria sagrada que gira devagar atrás de números revelados. */
/** Arredonda coordenadas para o HTML do servidor e do navegador baterem. */
const r2 = (n: number) => Math.round(n * 100) / 100;

export function Mandala({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <g fill="none" stroke="#D9B678">
        <g className="animate-gira" style={{ transformOrigin: '200px 200px' }} opacity=".55">
          <circle cx="200" cy="200" r="190" strokeWidth=".8" />
          <circle cx="200" cy="200" r="182" strokeWidth=".4" strokeDasharray="2 6" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <circle key={i} cx={r2(200 + Math.cos(a) * 95)} cy={r2(200 + Math.sin(a) * 95)} r="95" strokeWidth=".45" />;
          })}
        </g>
        <g className="animate-giraInv" style={{ transformOrigin: '200px 200px' }} opacity=".7">
          <polygon points="200,40 338,280 62,280" strokeWidth=".8" />
          <polygon points="200,360 62,120 338,120" strokeWidth=".8" />
          <circle cx="200" cy="200" r="138" strokeWidth=".6" />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * Math.PI) / 18;
            return <line key={i} x1={r2(200 + Math.cos(a) * 150)} y1={r2(200 + Math.sin(a) * 150)} x2={r2(200 + Math.cos(a) * (i % 3 ? 156 : 164))} y2={r2(200 + Math.sin(a) * (i % 3 ? 156 : 164))} strokeWidth=".8" />;
          })}
        </g>
      </g>
    </svg>
  );
}

/** Faíscas douradas que explodem do centro (revelação de número). Remonte com outra `key` para disparar de novo. */
export function Faiscas({ n = 22 }: { n?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + (i % 2) * 0.2;
        const d = 70 + ((i * 37) % 60);
        return (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 block rounded-full bg-ouro-brilho"
            style={
              {
                width: i % 3 ? 3 : 5,
                height: i % 3 ? 3 : 5,
                boxShadow: '0 0 10px #FFE9B8',
                animation: `faisca 1.1s ${(i % 5) * 0.03}s cubic-bezier(.15,.8,.3,1) both`,
                '--dx': `${Math.cos(a) * d}px`,
                '--dy': `${Math.sin(a) * d}px`,
              } as React.CSSProperties
            }
          />
        );
      })}
      <style>{`@keyframes faisca{0%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.2);opacity:0}}`}</style>
    </div>
  );
}

export function IconeArea({ tipo, className = '' }: { tipo: 'moedas' | 'estrela' | 'foguete' | 'ciclo' | 'coracao' | 'casa' | 'maleta'; className?: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      {tipo === 'moedas' && (
        <g {...p}>
          <ellipse cx="13" cy="9" rx="8" ry="3" />
          <path d="M5 9v5c0 1.7 3.6 3 8 3s8-1.3 8-3V9" />
          <path d="M5 14v5c0 1.7 3.6 3 8 3" />
          <ellipse cx="20" cy="20" rx="7" ry="2.6" />
          <path d="M13 20v4.5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V20" />
        </g>
      )}
      {tipo === 'estrela' && <path {...p} d="M16 4l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1L16 22.6l-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z" />}
      {tipo === 'foguete' && (
        <g {...p}>
          <path d="M18.5 5.5c4.2-1 7.6-.8 8 .1.9 1.1-.2 4.6-1.5 7.9-1.6 4-5.5 7.3-9 9.2l-6.2-6.2c1.9-3.5 5.2-7.4 8.7-11z" />
          <circle cx="20.5" cy="11.5" r="2.2" />
          <path d="M9.8 16.5l-4.3.6 3-4.2 5.2-.3M15.5 22.2l-.6 4.3 4.2-3 .3-5.2M8.5 21.5c-1.6 1.2-2.4 3.4-2.5 5 1.6-.1 3.8-.9 5-2.5" />
        </g>
      )}
      {tipo === 'coracao' && <path {...p} d="M16 26.5S5 19.8 5 12.4C5 8.9 7.6 6.5 10.6 6.5c2.3 0 4.1 1.3 5.4 3.2 1.3-1.9 3.1-3.2 5.4-3.2 3 0 5.6 2.4 5.6 5.9 0 7.4-11 14.1-11 14.1z" />}
      {tipo === 'casa' && (
        <g {...p}>
          <path d="M5 15.5L16 6l11 9.5" />
          <path d="M8 13v13h16V13" />
          <path d="M13.5 26v-6.5h5V26" />
        </g>
      )}
      {tipo === 'maleta' && (
        <g {...p}>
          <rect x="4.5" y="10" width="23" height="15" rx="2.5" />
          <path d="M12 10V7.5c0-1 .8-1.8 1.8-1.8h4.4c1 0 1.8.8 1.8 1.8V10M4.5 16.5h23M14 16.5v2.5h4v-2.5" />
        </g>
      )}
      {tipo === 'ciclo' && (
        <g {...p}>
          <path d="M26 16a10 10 0 1 1-3-7.1" />
          <path d="M23.5 4.5v5h-5" />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none" />
        </g>
      )}
    </svg>
  );
}
