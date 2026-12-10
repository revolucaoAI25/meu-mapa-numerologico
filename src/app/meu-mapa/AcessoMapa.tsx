'use client';

import { useEffect, useState } from 'react';
import { FormLeitura, MapaView } from '@/components/MapaView';
import { codificar, decodificar, type Respostas } from '@/lib/quiz';

/** Mapa do comprador. Se o pedido chegou sem a leitura, pede nome e data (ou usa a leitura salva neste aparelho). */
export function AcessoMapa({ r, nome, bumps, token }: { r: Respostas | null; nome: string; bumps: string[]; token: string }) {
  const [resp, setResp] = useState<Respostas | null>(r);
  const [pronto, setPronto] = useState(!!r);
  useEffect(() => {
    if (r) return;
    try {
      const salvo = JSON.parse(localStorage.getItem('cdn:leitura') || 'null');
      const dec = decodificar(salvo?.codigo);
      if (dec) setResp({ ...dec, nome: salvo.r?.nome || dec.nome });
    } catch {
      /* ignore */
    }
    setPronto(true);
  }, [r]);
  if (!pronto) return null;
  if (!resp)
    return (
      <div className="pt-10">
        <h1 className="titulo text-center">Vamos calcular o seu mapa</h1>
        <div className="mt-6">
          <FormLeitura
            nomeInicial={nome}
            onPronto={(x) => {
              try {
                localStorage.setItem('cdn:leitura', JSON.stringify({ r: x, codigo: codificar(x), em: Date.now() }));
              } catch {
                /* ignore */
              }
              setResp(x);
            }}
          />
        </div>
      </div>
    );
  // Com token: o PDF sai pelo token se o pedido trouxe a leitura; senão, pelo código calculado aqui.
  return <MapaView r={resp} bumps={bumps} token={r ? token : undefined} />;
}
