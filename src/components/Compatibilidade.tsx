'use client';
import { useEffect, useMemo, useState } from 'react';
import { Download, HeartHandshake, Sparkles, TriangleAlert } from 'lucide-react';
import { compatibilidade, codificarPar, dadosValidos, TIPOS, type Pessoa, type TipoRelacao } from '@/lib/compatibilidade';
import type { Respostas } from '@/lib/quiz';

const COR = {
  espelho: { borda: 'border-ouro/40', chip: 'bg-ouro/15 text-ouro-claro', nome: 'Espelho' },
  harmonia: { borda: 'border-[#7fd1a8]/40', chip: 'bg-[#7fd1a8]/15 text-[#a6e6c4]', nome: 'Harmonia' },
  desafio: { borda: 'border-alerta/40', chip: 'bg-alerta-fundo text-alerta', nome: 'Desafio' },
} as const;

function ler<T>(k: string, d: T): T {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
}

export function CompatibilidadeView({ r, q, codigo }: { r: Respostas; q: string; codigo: string }) {
  const chave = `cdn:par:${codigo}`;
  const [nome, setNome] = useState('');
  const [dia, setDia] = useState('');
  const [mes, setMes] = useState('');
  const [ano, setAno] = useState('');
  const [tipo, setTipo] = useState<TipoRelacao>('amor');
  useEffect(() => {
    const s = ler<{ nome: string; dia: string; mes: string; ano: string; tipo: TipoRelacao } | null>(chave, null);
    if (s) { setNome(s.nome); setDia(s.dia); setMes(s.mes); setAno(s.ano); setTipo(s.tipo); }
  }, [chave]);
  useEffect(() => {
    try { localStorage.setItem(chave, JSON.stringify({ nome, dia, mes, ano, tipo })); } catch {}
  }, [chave, nome, dia, mes, ano, tipo]);

  const outro: Pessoa | null = useMemo(() => {
    const p = { nome, data: { dia: +dia, mes: +mes, ano: +ano } };
    return dadosValidos(p) && nome.trim().split(/\s+/).length >= 2 ? p : null;
  }, [nome, dia, mes, ano]);
  const c = useMemo(
    () => (outro ? compatibilidade({ nome: r.nome, data: { dia: r.dia, mes: r.mes, ano: r.ano } }, outro, tipo) : null),
    [outro, r, tipo],
  );
  const campo = 'w-full rounded-2xl border border-ouro/30 bg-white/[.05] px-4 py-3 text-[17px] text-marfim outline-none focus:border-ouro';
  const so = (v: string, n: number) => v.replace(/\D/g, '').slice(0, n);

  return (
    <div className="mt-6 space-y-4">
      <div className="vidro px-5 py-6">
        <p className="texto text-[15px]">
          Coloque o <b className="text-marfim">nome completo de nascimento</b> e a <b className="text-marfim">data</b> da outra pessoa. O mapa dela é calculado com as mesmas regras do seu e cruzado com o seu na hora.
        </p>
        <p className="rotulo mt-5">Quem é essa pessoa para você?</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(Object.keys(TIPOS) as TipoRelacao[]).map((t) => (
            <button key={t} type="button" onClick={() => setTipo(t)} className={`rounded-2xl border px-3 py-2.5 text-left transition ${tipo === t ? 'border-ouro bg-ouro/10' : 'border-white/10 bg-white/[.03]'}`}>
              <span className="block text-[15px] font-semibold text-marfim">{TIPOS[t].rotulo}</span>
              <span className="block text-[12px] text-marfim/55">{TIPOS[t].exemplo}</span>
            </button>
          ))}
        </div>
        <p className="rotulo mt-5">Nome completo de nascimento</p>
        <input value={nome} onChange={(e) => setNome(e.target.value.slice(0, 80))} placeholder="Ex.: Carlos Eduardo Santos" className={`${campo} mt-2`} />
        <p className="rotulo mt-4">Data de nascimento</p>
        <div className="mt-2 grid grid-cols-[1fr_1fr_1.5fr] gap-2">
          <input inputMode="numeric" value={dia} onChange={(e) => setDia(so(e.target.value, 2))} placeholder="dia" className={`${campo} text-center`} />
          <input inputMode="numeric" value={mes} onChange={(e) => setMes(so(e.target.value, 2))} placeholder="mês" className={`${campo} text-center`} />
          <input inputMode="numeric" value={ano} onChange={(e) => setAno(so(e.target.value, 4))} placeholder="ano" className={`${campo} text-center`} />
        </div>
        {!c && <p className="mt-4 text-[13px] text-marfim/55">Preencha o nome com pelo menos um sobrenome e a data completa para ver o resultado.</p>}
      </div>

      {c && (
        <>
          {/* Placar */}
          <div className="vidro border-ouro/40 px-5 py-6 text-center">
            <p className="rotulo">{TIPOS[tipo].rotulo} · {c.a.primeiro} e {c.b.primeiro}</p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <div>
                <p className="numero-grande text-[44px] text-ouro-claro">{c.a.caminho}</p>
                <p className="text-[11px] text-marfim/55">{c.a.primeiro}</p>
              </div>
              <HeartHandshake className="text-ouro" size={30} />
              <div>
                <p className="numero-grande text-[44px] text-ouro-claro">{c.b.caminho}</p>
                <p className="text-[11px] text-marfim/55">{c.b.primeiro}</p>
              </div>
            </div>
            <div className="mx-auto mt-5 max-w-[280px]">
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-ouro to-ouro-claro" style={{ width: `${c.sintonia}%` }} />
              </div>
              <p className="mt-2 font-serif text-[22px] text-marfim">{c.sintonia}% de sintonia</p>
              <p className="text-[13px] text-ouro">{c.sintoniaRotulo}</p>
            </div>
          </div>

          {/* Número da relação */}
          <div className="vidro px-5 py-6">
            <p className="rotulo">O número da relação</p>
            <div className="mt-3 flex items-center gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ouro/60 bg-ouro/10 font-serif text-[30px] text-ouro-claro">{c.relacao.n}</span>
              <div>
                <p className="font-serif text-[20px] leading-tight text-marfim">{c.relacao.nome}</p>
                <p className="text-[12px] text-marfim/50">{c.a.caminho} + {c.b.caminho} (os dois Caminhos de Vida)</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-marfim/85">{c.relacao.texto}</p>
            <div className="mt-4 rounded-2xl border border-alerta/40 bg-alerta-fundo px-4 py-3">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.12em] text-alerta"><TriangleAlert size={14} /> O risco desta relação</p>
              <p className="mt-1 text-[14.5px] text-marfim/90">{c.relacao.risco.charAt(0).toUpperCase() + c.relacao.risco.slice(1)}.</p>
            </div>
            <div className="mt-3 rounded-2xl border border-ouro/30 bg-ouro/[.07] px-4 py-3">
              <p className="text-[12px] font-bold uppercase tracking-[.12em] text-ouro">Juntos no dinheiro</p>
              <p className="mt-1 text-[14.5px] text-marfim/90">O dinheiro de vocês {c.relacao.dinheiro}.</p>
            </div>
          </div>

          {/* Três encontros */}
          <p className="rotulo pt-2 text-center">Onde vocês se encontram</p>
          {c.encontros.map((e) => (
            <div key={e.posicao} className={`rounded-[22px] border bg-white/[.03] px-5 py-5 ${COR[e.tipo].borda}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[.14em] text-marfim/50">{e.posicao}</p>
                  <p className="text-[12px] text-marfim/45">{e.sobre}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[12px] font-bold ${COR[e.tipo].chip}`}>{COR[e.tipo].nome}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="numero-grande text-[30px] text-marfim">{e.a}</span>
                <span className="text-marfim/40">×</span>
                <span className="numero-grande text-[30px] text-marfim">{e.b}</span>
                <span className="ml-1 font-serif text-[18px] text-ouro-claro">{e.titulo}</span>
              </div>
              <p className="mt-2 text-[14.5px] leading-relaxed text-marfim/80">{e.texto}</p>
            </div>
          ))}

          {/* Trocas */}
          {(c.bTrazParaA.length > 0 || c.aTrazParaB.length > 0) && (
            <div className="vidro px-5 py-6">
              <p className="rotulo flex items-center gap-2"><Sparkles size={14} /> O que um traz para o outro</p>
              {c.bTrazParaA.map((x) => (
                <div key={`b${x.n}`} className="mt-4 flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ouro font-serif text-[20px] text-ameixa">{x.n}</span>
                  <p className="text-[14.5px] leading-snug text-marfim/85"><b className="text-marfim">{c.b.primeiro} tem o {x.n} que falta no seu nome</b> ({x.titulo}). {x.texto.replace('essa pessoa', c.b.primeiro)}</p>
                </div>
              ))}
              {c.aTrazParaB.map((x) => (
                <div key={`a${x.n}`} className="mt-4 flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ouro/60 font-serif text-[20px] text-ouro-claro">{x.n}</span>
                  <p className="text-[14.5px] leading-snug text-marfim/85"><b className="text-marfim">Você tem o {x.n} que falta em {c.b.primeiro}</b> ({x.titulo}). {x.texto.replace('essa pessoa', c.b.primeiro)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Bloqueio em comum */}
          {c.emComum.length > 0 && (
            <div className="rounded-[22px] border border-alerta-vivo/50 bg-alerta-fundo px-5 py-6">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.14em] text-alerta"><TriangleAlert size={14} /> Bloqueio em comum</p>
              {c.emComum.map((x) => (
                <div key={x.n} className="mt-3 flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alerta-vivo font-serif text-[20px] text-white">{x.n}</span>
                  <p className="text-[14.5px] leading-snug text-marfim/90"><b>Falta o {x.n} nos dois nomes</b> ({x.titulo}). {x.texto}</p>
                </div>
              ))}
            </div>
          )}

          {/* Ano */}
          <div className="vidro px-5 py-5">
            <p className="rotulo">{c.ano.ref} de vocês</p>
            <div className="mt-3 flex gap-3">
              <span className="rounded-xl bg-white/[.06] px-3 py-1.5 text-[13px] text-marfim">{c.a.primeiro}: Ano {c.a.ano}</span>
              <span className="rounded-xl bg-white/[.06] px-3 py-1.5 text-[13px] text-marfim">{c.b.primeiro}: Ano {c.b.ano}</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-marfim/80">{c.ano.texto}</p>
          </div>

          {/* Práticas */}
          <div className="vidro border-ouro/40 px-5 py-6">
            <p className="rotulo">Para fortalecer esta relação</p>
            <ol className="mt-3 space-y-3">
              {c.praticas.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ouro text-[13px] font-bold text-ameixa">{i + 1}</span>
                  <p className="text-[14.5px] leading-snug text-marfim/90">{p}</p>
                </li>
              ))}
            </ol>
          </div>

          {outro && (
            <a href={`/api/pdf?${q}&par=${encodeURIComponent(codificarPar(outro, tipo))}`} className="btn-vidro">
              <Download size={18} /> Baixar meu mapa com esta compatibilidade
            </a>
          )}
          <p className="text-center text-[12.5px] text-marfim/50">Quer comparar com outra pessoa? É só trocar o nome e a data acima.</p>
        </>
      )}
    </div>
  );
}
