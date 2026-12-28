'use client';

import { useCallback, useEffect, useState } from 'react';
import { ETAPAS_FUNIL } from '@/lib/funil';
import { preco } from '@/config/oferta';

type Pedido = { pedido: string; tipo: string; produto: string | null; valor_centavos: number | null; status: string; email_ok: boolean | null; email_erro: string | null; criado_em: string };
type Cliente = { email: string; nome: string | null; leitura: string | null; bumps: string[]; pedidos: Pedido[]; ultimo: string; link: string | null; linkEditar: string | null; principal: boolean; estornado: boolean };
type Funil = {
  etapas: Record<string, number>;
  origens: { utm_campaign: string; utm_content: string; sessoes: number; checkouts: number }[];
  vendas: { principal: number; porTipo: Record<string, number>; receitaCentavos: number; reembolsos: number };
};

const NOME_TIPO: Record<string, string> = { principal: 'Mapa da Prosperidade', ...Object.fromEntries(preco.bumps.map((b) => [b.id, b.nome])) };
const reais = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dataBr = (s: string) => new Date(s).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(a / b < 0.1 ? 1 : 0)}%` : '—');

async function api<T>(url: string, body?: unknown): Promise<T & { erro?: string }> {
  const r = await fetch(url, body === undefined ? { cache: 'no-store' } : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({ erro: `HTTP ${r.status}` }));
  if (r.status === 401) throw new Error('401');
  return d;
}

export function Painel() {
  const [logado, setLogado] = useState<boolean | null>(null);
  const [aba, setAba] = useState<'pedidos' | 'funil' | 'link'>('pedidos');

  useEffect(() => {
    api('/api/painel/pedidos?q=__ping__')
      .then(() => setLogado(true))
      .catch(() => setLogado(false));
  }, []);

  if (logado === null) return <div className="p-10 text-center text-malva">Carregando…</div>;
  if (!logado) return <Login onOk={() => setLogado(true)} />;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-20 pt-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-ouro">Casa dos Números</p>
          <h1 className="font-serif text-2xl text-marfim">Painel</h1>
        </div>
        <nav className="flex gap-1 rounded-full border border-ouro/30 bg-ameixa/60 p-1 text-sm">
          {(['pedidos', 'funil', 'link'] as const).map((a) => (
            <button key={a} onClick={() => setAba(a)} className={`rounded-full px-4 py-2 font-semibold transition ${aba === a ? 'bg-ouro text-ameixa' : 'text-malva hover:text-marfim'}`}>
              {a === 'pedidos' ? 'Pedidos' : a === 'funil' ? 'Funil' : 'Gerar link'}
            </button>
          ))}
        </nav>
        <button
          onClick={async () => {
            await api('/api/painel/login', { sair: true }).catch(() => {});
            setLogado(false);
          }}
          className="text-xs text-malva underline"
        >
          Sair
        </button>
      </header>
      {aba === 'pedidos' && <Pedidos />}
      {aba === 'funil' && <FunilView />}
      {aba === 'link' && <LinkManual />}
    </main>
  );
}

function Login({ onOk }: { onOk: () => void }) {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5">
      <form
        className="cartao space-y-4 p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          setErro('');
          const r = await fetch('/api/painel/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ senha }) });
          const d = await r.json().catch(() => ({}));
          if (r.ok) onOk();
          else setErro(d.erro || 'Erro');
        }}
      >
        <h1 className="font-serif text-2xl text-marfim">Painel</h1>
        <input type="password" autoFocus value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Senha" className="w-full rounded-xl border border-ouro/30 bg-ameixa-fundo px-4 py-3 text-marfim outline-none focus:border-ouro" />
        {erro && <p className="text-sm text-red-300">{erro}</p>}
        <button className="btn-ouro w-full">Entrar</button>
      </form>
    </main>
  );
}

function Copiar({ texto, rotulo = 'Copiar link' }: { texto: string; rotulo?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(texto);
        setOk(true);
        setTimeout(() => setOk(false), 1600);
      }}
      className="rounded-full bg-ouro px-4 py-2 text-xs font-bold text-ameixa"
    >
      {ok ? 'Copiado ✓' : rotulo}
    </button>
  );
}

function Pedidos() {
  const [q, setQ] = useState('');
  const [lista, setLista] = useState<Cliente[] | null>(null);
  const [erro, setErro] = useState('');
  const buscar = useCallback(async (termo: string) => {
    setErro('');
    const d = await api<{ clientes: Cliente[] }>(`/api/painel/pedidos?q=${encodeURIComponent(termo)}`).catch(() => ({ clientes: [], erro: 'Sessão expirou: recarregue a página.' }));
    if (d.erro) setErro(d.erro);
    setLista(d.clientes || []);
  }, []);
  useEffect(() => {
    buscar('');
  }, [buscar]);
  return (
    <section className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          buscar(q);
        }}
        className="flex gap-2"
      >
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por e-mail ou nome" className="min-w-0 flex-1 rounded-full border border-ouro/30 bg-ameixa/60 px-5 py-3 text-marfim outline-none focus:border-ouro" />
        <button className="btn-ouro !min-h-[48px] !w-auto shrink-0 !px-6">Buscar</button>
      </form>
      {erro && <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-200">{erro}</p>}
      {lista === null && <p className="text-malva">Carregando…</p>}
      {lista?.length === 0 && !erro && <p className="text-malva">Nenhum pedido encontrado.</p>}
      {lista?.map((c) => <ClienteCard key={c.email} c={c} onMudou={() => buscar(q)} />)}
    </section>
  );
}

function ClienteCard({ c, onMudou }: { c: Cliente; onMudou: () => void }) {
  const [msg, setMsg] = useState('');
  const [trocando, setTrocando] = useState(false);
  const [novo, setNovo] = useState('');
  const acao = async (acao: string, extra: object = {}) => {
    setMsg('Enviando…');
    const d = await api<{ ok: boolean; email?: string }>('/api/painel/pedidos', { acao, email: c.email, ...extra }).catch(() => ({ ok: false, email: undefined as string | undefined, erro: 'Sessão expirou' }));
    setMsg(d.ok ? `E-mail reenviado para ${d.email}` : `Falhou: ${d.erro}`);
    if (d.ok && acao === 'email') {
      setTrocando(false);
      onMudou();
    }
  };
  const falhou = c.pedidos.some((p) => p.status === 'pago' && p.email_ok === false);
  return (
    <article className="cartao p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-semibold text-marfim">{c.nome || '(sem nome)'}</p>
          <p className="break-all text-sm text-malva">{c.email}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
          {!c.principal && !c.estornado && <span className="rounded-full bg-amber-500/20 px-2.5 py-1 text-amber-200">Só complemento</span>}
          {c.estornado && <span className="rounded-full bg-red-500/20 px-2.5 py-1 text-red-200">Reembolsado</span>}
          {!c.leitura && c.principal && <span className="rounded-full bg-malva/15 px-2.5 py-1 text-malva">Sem leitura: o link pede nome e data</span>}
          {falhou && <span className="rounded-full bg-red-500/20 px-2.5 py-1 text-red-200">E-mail falhou</span>}
        </div>
      </div>
      <ul className="mt-3 divide-y divide-ouro/10 text-sm">
        {c.pedidos.map((p) => (
          <li key={p.pedido + p.tipo} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className="text-marfim">
              {(p.tipo === 'principal' && p.produto) || NOME_TIPO[p.tipo] || p.produto} <span className="text-malva">· {dataBr(p.criado_em)}</span>
            </span>
            <span className="flex items-center gap-2">
              {p.valor_centavos ? <span className="text-malva">{reais(p.valor_centavos)}</span> : null}
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${p.status === 'pago' ? 'bg-emerald-500/15 text-emerald-200' : 'bg-red-500/20 text-red-200'}`}>{p.status}</span>
              {p.email_ok === false && <span title={p.email_erro || ''} className="text-[11px] text-red-200">e-mail não saiu</span>}
            </span>
          </li>
        ))}
      </ul>
      {c.link && !c.estornado && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Copiar texto={c.link} rotulo="Copiar link do mapa" />
          {c.linkEditar && <Copiar texto={c.linkEditar} rotulo="Copiar link de correção dos dados" />}
          <a href={c.link} target="_blank" rel="noreferrer" className="rounded-full border border-ouro/40 px-4 py-2 text-xs font-bold text-ouro">
            Abrir
          </a>
          <button onClick={() => acao('reenviar')} className="rounded-full border border-ouro/40 px-4 py-2 text-xs font-bold text-ouro">
            Reenviar e-mail
          </button>
          <button onClick={() => setTrocando((v) => !v)} className="rounded-full px-3 py-2 text-xs text-malva underline">
            Trocar e-mail
          </button>
        </div>
      )}
      {trocando && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            acao('email', { novo });
          }}
          className="mt-3 flex gap-2"
        >
          <input value={novo} onChange={(e) => setNovo(e.target.value)} placeholder="E-mail correto" className="min-w-0 flex-1 rounded-full border border-ouro/30 bg-ameixa-fundo px-4 py-2 text-sm text-marfim outline-none" />
          <button className="rounded-full bg-ouro px-4 py-2 text-xs font-bold text-ameixa">Trocar e reenviar</button>
        </form>
      )}
      {msg && <p className="mt-2 text-xs text-malva">{msg}</p>}
      {c.bumps.length > 0 && <p className="mt-2 text-[11px] text-malva">O link já abre com: {c.bumps.map((b) => NOME_TIPO[b]).join(', ')}.</p>}
    </article>
  );
}

function FunilView() {
  const [p, setP] = useState('hoje');
  const [origem, setOrigem] = useState('');
  const [d, setD] = useState<Funil | null>(null);
  const [erro, setErro] = useState('');
  useEffect(() => {
    setD(null);
    setErro('');
    const [campanha, anuncio] = origem ? origem.split('\u0001') : ['', ''];
    const qs = new URLSearchParams({ p });
    if (campanha && campanha !== '(sem campanha)') qs.set('campanha', campanha);
    if (anuncio && anuncio !== '(sem anúncio)') qs.set('anuncio', anuncio);
    api<Funil>(`/api/painel/funil?${qs}`)
      .then((x) => (x.erro ? setErro(x.erro) : setD(x)))
      .catch(() => setErro('Sessão expirou: recarregue a página.'));
  }, [p, origem]);
  const topo = d?.etapas.abertura || 0;
  let maiorQueda = { etapa: '', perda: 0 };
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {[
          ['hoje', 'Hoje'],
          ['ontem', 'Ontem'],
          ['7d', '7 dias'],
          ['30d', '30 dias'],
        ].map(([k, t]) => (
          <button key={k} onClick={() => setP(k)} className={`rounded-full px-4 py-2 text-sm font-semibold ${p === k ? 'bg-ouro text-ameixa' : 'border border-ouro/30 text-malva'}`}>
            {t}
          </button>
        ))}
        <select value={origem} onChange={(e) => setOrigem(e.target.value)} className="min-w-0 max-w-full flex-1 rounded-full border border-ouro/30 bg-ameixa/60 px-4 py-2 text-sm text-marfim">
          <option value="">Todas as campanhas e anúncios</option>
          {d?.origens.map((o) => (
            <option key={o.utm_campaign + o.utm_content} value={`${o.utm_campaign}\u0001${o.utm_content}`}>
              {o.utm_content.split('|')[0]} · {o.utm_campaign.split('|')[0]} ({o.sessoes} visitas, {o.checkouts} checkouts)
            </option>
          ))}
        </select>
      </div>
      {erro && <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-200">{erro}</p>}
      {!d && !erro && <p className="text-malva">Carregando…</p>}
      {d && (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Num rotulo="Visitantes" v={String(topo)} />
            <Num rotulo="Vendas do mapa" v={String(d.vendas.principal)} sub={`conversão ${pct(d.vendas.principal, topo)}`} />
            <Num rotulo="Receita (Kiwify)" v={reais(d.vendas.receitaCentavos)} />
            <Num rotulo="Checkout → venda" v={pct(d.vendas.principal, d.etapas.checkout || 0)} sub={`${d.etapas.checkout || 0} cliques`} />
          </div>
          <div className="cartao overflow-hidden p-0">
            <table className="w-full text-sm">
              <thead className="bg-ameixa/80 text-left text-[11px] uppercase tracking-wider text-malva">
                <tr>
                  <th className="px-3 py-2">Etapa</th>
                  <th className="px-3 py-2 text-right">Pessoas</th>
                  <th className="hidden px-3 py-2 text-right sm:table-cell">Do total</th>
                  <th className="px-3 py-2 text-right">Saíram aqui</th>
                </tr>
              </thead>
              <tbody>
                {ETAPAS_FUNIL.map(([k, rot], i) => {
                  const n = d.etapas[k] || 0;
                  const ant = i ? d.etapas[ETAPAS_FUNIL[i - 1][0]] || 0 : n;
                  const perda = i && ant ? 1 - n / ant : 0;
                  if (i && ant - n > 0 && perda > maiorQueda.perda && ant >= 5) maiorQueda = { etapa: rot, perda };
                  return (
                    <tr key={k} className="border-t border-ouro/10">
                      <td className="relative px-3 py-2">
                        <span className="absolute inset-y-1 left-0 rounded-r bg-ouro/15" style={{ width: `${topo ? (n / topo) * 100 : 0}%` }} />
                        <span className="relative text-marfim">{rot}</span>
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-marfim">{n}</td>
                      <td className="hidden px-3 py-2 text-right text-malva sm:table-cell">{pct(n, topo)}</td>
                      <td className={`px-3 py-2 text-right ${perda > 0.25 ? 'font-bold text-red-300' : 'text-malva'}`}>{i ? (ant ? `${Math.round(perda * 100)}%` : '—') : ''}</td>
                    </tr>
                  );
                })}
                <tr className="border-t border-ouro/30 bg-ameixa/50">
                  <td className="px-3 py-2 font-semibold text-ouro">Comprou (webhook da Kiwify)</td>
                  <td className="px-3 py-2 text-right font-bold text-ouro">{d.vendas.principal}</td>
                  <td className="hidden px-3 py-2 text-right text-malva sm:table-cell">{pct(d.vendas.principal, topo)}</td>
                  <td className="px-3 py-2 text-right text-malva">{d.etapas.checkout ? `${Math.max(0, Math.round((1 - d.vendas.principal / d.etapas.checkout) * 100))}%` : '—'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {maiorQueda.etapa && (
            <p className="text-sm text-malva">
              Maior perda no período: <b className="text-red-300">{Math.round(maiorQueda.perda * 100)}%</b> saem antes de “{maiorQueda.etapa.toLowerCase()}”.
            </p>
          )}
          <div className="cartao p-4 text-sm">
            <p className="mb-2 font-semibold text-marfim">Complementos (order bumps)</p>
            {preco.bumps.map((b) => (
              <p key={b.id} className="flex justify-between border-t border-ouro/10 py-1.5 text-malva">
                <span>{b.nome}</span>
                <span>
                  <b className="text-marfim">{d.vendas.porTipo[b.id] || 0}</b> · {pct(d.vendas.porTipo[b.id] || 0, d.vendas.principal)} das vendas
                </span>
              </p>
            ))}
            {d.vendas.reembolsos > 0 && <p className="mt-2 text-red-200">Reembolsos/chargebacks no período: {d.vendas.reembolsos}</p>}
          </div>
          <p className="text-[11px] leading-relaxed text-malva">
            Cada pessoa conta uma vez por etapa (mesmo aparelho). “Saíram aqui” = quem chegou à etapa anterior e não passou para esta. Vendas e receita vêm do webhook da Kiwify; o filtro de anúncio usa as UTMs do link.
          </p>
        </>
      )}
    </section>
  );
}

function Num({ rotulo, v, sub }: { rotulo: string; v: string; sub?: string }) {
  return (
    <div className="cartao p-3">
      <p className="text-[11px] uppercase tracking-wider text-malva">{rotulo}</p>
      <p className="mt-1 font-serif text-2xl text-marfim">{v}</p>
      {sub && <p className="text-[11px] text-malva">{sub}</p>}
    </div>
  );
}

function LinkManual() {
  const [f, setF] = useState({ email: '', nome: '', leitura: '' });
  const [bumps, setBumps] = useState<string[]>([]);
  const [res, setRes] = useState<{ link?: string; pdf?: string | null; erro?: string } | null>(null);
  return (
    <section className="cartao space-y-3 p-5">
      <p className="text-sm text-malva">
        Para quem comprou antes do painel existir ou cujo pedido não aparece. Sem o código da leitura, o link pede o nome e a data ao abrir.
      </p>
      {(['email', 'nome', 'leitura'] as const).map((k) => (
        <input
          key={k}
          value={f[k]}
          onChange={(e) => setF({ ...f, [k]: e.target.value })}
          placeholder={k === 'email' ? 'E-mail da compra' : k === 'nome' ? 'Nome (opcional)' : 'Código da leitura cdn_… (opcional, vem no sck da Kiwify)'}
          className="w-full rounded-xl border border-ouro/30 bg-ameixa-fundo px-4 py-3 text-sm text-marfim outline-none focus:border-ouro"
        />
      ))}
      <div className="flex flex-wrap gap-3 text-sm text-marfim">
        {preco.bumps.map((b) => (
          <label key={b.id} className="flex items-center gap-2">
            <input type="checkbox" checked={bumps.includes(b.id)} onChange={(e) => setBumps(e.target.checked ? [...bumps, b.id] : bumps.filter((x) => x !== b.id))} />
            {b.nome}
          </label>
        ))}
      </div>
      <button onClick={async () => setRes(await api('/api/painel/link', { ...f, bumps }).catch(() => ({ erro: 'Sessão expirou' })))} className="btn-ouro">
        Gerar link
      </button>
      {res?.erro && <p className="text-sm text-red-200">{res.erro}</p>}
      {res?.link && (
        <div className="space-y-2 break-all rounded-xl bg-ameixa-fundo p-3 text-xs text-malva">
          <p>{res.link}</p>
          <div className="flex gap-2">
            <Copiar texto={res.link} />
            {res.pdf && <Copiar texto={res.pdf} rotulo="Copiar link do PDF" />}
          </div>
        </div>
      )}
    </section>
  );
}
