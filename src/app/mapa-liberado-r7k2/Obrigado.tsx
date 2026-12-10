'use client';

import { useEffect, useState } from 'react';
import { FormLeitura, MapaView } from '@/components/MapaView';
import { codificar, decodificar, type Respostas } from '@/lib/quiz';

export function Obrigado() {
  const [r, setR] = useState<Respostas | null>(null);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    try {
      const url = new URL(location.href);
      const doLink = decodificar(url.searchParams.get('sck') || url.searchParams.get('r'));
      const salvo = JSON.parse(localStorage.getItem('cdn:leitura') || 'null');
      const dec = decodificar(salvo?.codigo);
      if (dec) setR({ ...dec, nome: salvo.r?.nome || dec.nome });
      else if (doLink) setR(doLink);
    } catch {
      /* ignore */
    }
    setPronto(true);
  }, []);
  if (!pronto) return null;
  if (!r)
    return (
      <div className="pt-10">
        <h1 className="titulo text-center">Pagamento confirmado ✦</h1>
        <p className="texto mt-3 text-center">O link do seu mapa também chegou no seu e-mail. Para abrir agora, confirme seus dados:</p>
        <div className="mt-6">
          <FormLeitura
            onPronto={(x) => {
              try {
                localStorage.setItem('cdn:leitura', JSON.stringify({ r: x, codigo: codificar(x), em: Date.now() }));
              } catch {
                /* ignore */
              }
              setR(x);
            }}
          />
        </div>
      </div>
    );
  return <MapaView r={r} avisoBumps />;
}
