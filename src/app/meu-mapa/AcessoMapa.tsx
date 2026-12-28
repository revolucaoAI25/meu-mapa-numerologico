'use client';

import { useEffect, useState } from 'react';
import { FormLeitura, MapaView } from '@/components/MapaView';
import { codificar, decodificar, type Respostas } from '@/lib/quiz';

/** Mapa do comprador. Se o pedido chegou sem a leitura, pede nome e data (ou usa a leitura salva neste aparelho). */
export function AcessoMapa({ r, nome, bumps, token, editar = false, v }: { r: Respostas | null; nome: string; bumps: string[]; token: string; editar?: boolean; v?: 2 }) {
  const [resp, setResp] = useState<Respostas | null>(r);
  const [pronto, setPronto] = useState(!!r);
  const [tok, setTok] = useState(token);
  const [salvo, setSalvo] = useState(!!r);
  useEffect(() => {
    if (r || editar) {
      setPronto(true);
      return;
    }
    try {
      const salvo = JSON.parse(localStorage.getItem('cdn:leitura') || 'null');
      const dec = decodificar(salvo?.codigo);
      if (dec) {
        setResp({ ...dec, nome: salvo.r?.nome || dec.nome });
        confirmar(salvo.codigo);
      }
    } catch {
      /* ignore */
    }
    setPronto(true);
  }, [r, editar]);
  // Grava a leitura no pedido: o link do e-mail e o PDF passam a abrir com ela em qualquer aparelho.
  async function confirmar(codigo: string) {
    try {
      const res = await fetch('/api/confirmar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ t: token, codigo }) });
      const j = await res.json();
      if (j.t) {
        setTok(j.t);
        setSalvo(true);
      }
    } catch {
      /* segue com o mapa calculado neste aparelho */
    }
  }
  if (!pronto) return null;
  if (!resp)
    return (
      <div className="pt-10">
        <h1 className="titulo text-center">{editar ? 'Corrija seus dados' : 'Vamos calcular o seu mapa'}</h1>
        {editar && <p className="texto mt-2 text-center">Confira o nome completo de nascimento e a data. Ao confirmar, seu mapa é refeito com os dados corretos.</p>}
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
              confirmar(codificar(x));
            }}
          />
        </div>
      </div>
    );
  // Com token: o PDF sai pelo token se o pedido trouxe a leitura; senão, pelo código calculado aqui.
  return <MapaView r={resp} bumps={bumps} token={r || salvo ? tok : undefined} v={v} />;
}
