'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Pencil } from 'lucide-react';
import { FormLeitura, MapaView } from '@/components/MapaView';
import { preco } from '@/config/oferta';
import { AREAS, codificar, decodificar, type Respostas } from '@/lib/quiz';

const dois = (n: number) => String(n).padStart(2, '0');

/** Complementos: chegam por e-mail com um link que abre o mapa já com eles. “Não recebi” reenvia o acesso. */
function AvisoComplementos() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [enviando, setEnviando] = useState(false);
  async function reenviar() {
    setEnviando(true);
    try {
      const r = await fetch('/api/reenviar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) });
      const j = await r.json();
      setMsg(j.msg || j.erro || '');
    } catch {
      setMsg('Não conseguimos reenviar agora. Tente de novo em instantes.');
    }
    setEnviando(false);
  }
  return (
    <div className="vidro mt-6 px-5 py-5 text-left">
      <p className="flex items-center gap-2 font-serif text-[18px] text-marfim">
        <Mail size={18} className="text-ouro" /> Seu acesso também foi para o seu e-mail
      </p>
      <p className="mt-2 text-[14.5px] leading-relaxed text-marfim/75">
        Se você levou algum complemento ({preco.bumps.map((b, i) => (<span key={b.id}>{i ? (i === preco.bumps.length - 1 ? ' ou ' : ', ') : ''}<b className="text-marfim">{b.nome}</b></span>))}), ele chega no e-mail em alguns minutos. <b className="text-ouro">O link do e-mail abre o seu mapa já com tudo o que você comprou.</b>
      </p>
      <p className="mt-4 text-[13px] text-marfim/55">Não chegou em 10 minutos? Olhe o spam ou peça de novo:</p>
      <div className="mt-2 flex gap-2">
        <input type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="o e-mail da compra" className="min-w-0 flex-1 rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[16px] text-marfim outline-none focus:border-ouro" />
        <button type="button" disabled={enviando || !email} onClick={reenviar} className="shrink-0 rounded-2xl bg-ouro px-4 text-[14px] font-semibold text-ameixa disabled:opacity-50">
          {enviando ? '...' : 'Reenviar'}
        </button>
      </div>
      {msg && <p className="mt-3 text-[13.5px] leading-relaxed text-ouro-claro">{msg}</p>}
    </div>
  );
}

export function Obrigado() {
  const [r, setR] = useState<Respostas | null>(null);
  const [pronto, setPronto] = useState(false);
  const [confirmado, setConfirmado] = useState(false);
  const [corrigir, setCorrigir] = useState(false);
  const [v2, setV2] = useState(false);
  useEffect(() => {
    try {
      const url = new URL(location.href);
      // Produto da V2: ?v=2 na página de obrigado da Kiwify ou a marca gravada no clique do checkout da V2 (vale 3 horas).
      const marcaV2 = Number(localStorage.getItem('cdn:v2') || 0);
      setV2(url.searchParams.get('v') === '2' || Date.now() - marcaV2 < 3 * 3600e3);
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

  const salvar = (x: Respostas) => {
    try {
      localStorage.setItem('cdn:leitura', JSON.stringify({ r: x, codigo: codificar(x), em: Date.now() }));
    } catch {
      /* ignore */
    }
    setR(x);
    setCorrigir(false);
    setConfirmado(true);
  };

  if (!r || corrigir)
    return (
      <div className="pt-10">
        <h1 className="titulo text-center">{r ? 'Corrija seus dados' : 'Pagamento confirmado ✦'}</h1>
        <p className="texto mt-3 text-center">Seu mapa é calculado a partir do nome completo de nascimento e da data. Confira com atenção:</p>
        <div className="mt-6">
          <FormLeitura nomeInicial={r?.nome || ''} onPronto={salvar} />
        </div>
        {!r && <AvisoComplementos />}
      </div>
    );

  if (!confirmado)
    return (
      <div className="pt-10 text-center">
        <CheckCircle2 className="mx-auto text-ouro" size={34} />
        <h1 className="titulo mt-3">Pagamento confirmado ✦</h1>
        <p className="texto mt-2">Antes de abrir, confira se os dados do seu mapa estão certos:</p>
        <div className="vidro mt-6 space-y-3 px-5 py-5 text-left">
          <div>
            <p className="rotulo">Nome completo de nascimento</p>
            <p className="mt-1 font-serif text-[20px] leading-tight text-marfim">{r.nome}</p>
          </div>
          <div className="flex gap-6">
            <div>
              <p className="rotulo">Nascimento</p>
              <p className="mt-1 text-[18px] font-semibold text-marfim">{dois(r.dia)}/{dois(r.mes)}/{r.ano}</p>
            </div>
            <div>
              <p className="rotulo">Área</p>
              <p className="mt-1 text-[16px] text-marfim">{AREAS[r.area]?.titulo || ''}</p>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => setConfirmado(true)} className="mt-5 w-full rounded-2xl bg-ouro px-5 py-4 text-[17px] font-semibold text-ameixa">
          Está certo, abrir meu mapa
        </button>
        <button type="button" onClick={() => setCorrigir(true)} className="mt-3 inline-flex items-center gap-1.5 text-[14px] text-marfim/70 underline underline-offset-4">
          <Pencil size={14} /> Corrigir nome ou data
        </button>
        <AvisoComplementos />
      </div>
    );

  return <MapaView r={r} avisoBumps v={v2 ? 2 : undefined} />;
}
