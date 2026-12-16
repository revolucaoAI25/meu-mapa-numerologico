'use client';

import { ArrowRight, Check, PenLine, Sparkles } from 'lucide-react';
import type { NomeIdeal } from '@/lib/leitura';
import { gen, type Genero } from '@/lib/quiz';

const Bola = ({ n, ouro, className = '' }: { n: number; ouro?: boolean; className?: string }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-full font-serif ${ouro ? 'bg-gradient-to-b from-ouro-claro to-ouro text-ameixa shadow-brilho' : 'border border-marfim/25 text-marfim/70'} ${className}`}
  >
    {n}
  </span>
);

/** Capítulo "Seu Nome Ideal" do mapa completo. */
export function NomeIdealView({ ni, g }: { ni: NomeIdeal; g?: Genero }) {
  const rec = ni.recomendado;
  const atualNoAlvo = ni.atual.base === ni.alvo;
  return (
    <div className="space-y-4">
      <p className="texto text-[15.5px]">
        Você não precisa ir ao cartório. Mas pode escolher a forma do seu nome com que você assina, se apresenta e é {gen('chamad{o|a}', g)}. Foi o que Anitta, Pelé e William Bonner fizeram, e{' '}
        <b className="text-marfim">essa forma também vibra</b>: é ela que se repete todos os dias na sua vida.
      </p>

      {/* Número ideal */}
      <div className="moldura relative overflow-hidden rounded-[26px] border border-ouro/50 bg-gradient-to-b from-[#3A2C48] to-ameixa-noite px-5 py-6 text-center">
        <p className="rotulo">O número ideal para o seu nome de uso</p>
        <Bola n={ni.alvo} ouro className="mx-auto mt-4 h-20 w-20 text-[40px]" />
        <p className="mt-3 font-serif text-[21px] text-ouro-claro">{ni.alvoTema}</p>
        <p className="mt-2 text-[14.5px] leading-snug text-marfim/80">{ni.porque}</p>
      </div>

      {/* Hoje */}
      <div className={`rounded-2xl border px-4 py-4 ${atualNoAlvo ? 'border-ouro/40 bg-ouro/10' : 'border-alerta-vivo/45 bg-alerta-fundo'}`}>
        <p className={`text-[11px] font-bold uppercase tracking-[.18em] ${atualNoAlvo ? 'text-ouro' : 'text-alerta-vivo'}`}>Seus dois primeiros nomes</p>
        <div className="mt-2 flex items-center gap-3">
          <p className="min-w-0 flex-1 font-serif text-[22px] leading-tight text-marfim">{ni.atual.nome}</p>
          <Bola n={ni.atual.numero} ouro={atualNoAlvo} className="h-11 w-11 text-[20px]" />
        </div>
        <p className="mt-2 text-[14px] leading-snug text-marfim/80">
          {atualNoAlvo
            ? `Boa notícia: os seus dois primeiros nomes já vibram no ${ni.alvo}. Use com intenção, em tudo o que você assina.`
            : `Vibra no ${ni.atual.numero}, e não no ${ni.alvo}. Se é assim que te chamam ou que você assina, você reforça a vibração que já tem, e não a que falta.`}
        </p>
      </div>

      {/* Recomendado */}
      <div className="rounded-[24px] border-2 border-ouro/70 bg-ouro/[.08] px-5 py-5 text-center shadow-brilho">
        <p className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[.2em] text-ouro">
          <Sparkles size={13} /> O seu Nome Ideal
        </p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <p className="font-serif text-[28px] leading-tight text-marfim">{rec.nome}</p>
          <Bola n={rec.numero} ouro className="h-12 w-12 text-[22px]" />
        </div>
        <p className="mt-2 text-[14px] leading-snug text-marfim/80">
          {rec.origem === 'forma' && `Uma forma do seu próprio nome que já vibra no ${ni.alvo}. Nenhuma letra nova: só a escolha certa de quais partes usar.`}
          {rec.origem === 'ajuste' && `Uma forma do seu nome com um ajuste na escrita (${rec.como}): passa a vibrar no ${ni.alvo}. Foi o que Anitta fez ao acrescentar um T.`}
          {rec.origem === 'harmonia' && `Nenhuma forma do seu nome chega ao ${ni.alvo} sem mudar letras. Esta é a que mais se harmoniza com o seu Caminho ${ni.caminho}: use-a e traga o ${ni.alvo} pela prática das chaves.`}
        </p>
      </div>

      {/* Formas */}
      <div className="vidro px-4 py-5">
        <p className="rotulo">As formas do seu nome, número por número</p>
        <ul className="mt-3 space-y-2">
          {ni.formas.slice(0, 6).map((f) => {
            const top = f.nome === rec.nome;
            return (
              <li key={f.nome} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${top ? 'bg-ouro/15 ring-1 ring-ouro/60' : 'bg-white/[.03]'}`}>
                <Bola n={f.numero} ouro={f.base === ni.alvo} className="h-9 w-9 text-[16px]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[15.5px] leading-tight text-marfim">{f.nome}</p>
                  {f.motivos.length > 0 && <p className="mt-0.5 text-[12.5px] leading-snug text-ouro-claro/85">{f.motivos.join(' · ')}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Ajustes */}
      {ni.ajustes.length > 0 && (
        <div className="vidro px-4 py-5">
          <p className="rotulo">Ajustes na escrita que levam ao {ni.alvo}</p>
          <p className="mt-1 text-[13.5px] text-marfim/65">Como o T a mais de Anitta: a pronúncia continua a mesma, a vibração muda.</p>
          <ul className="mt-3 space-y-2.5">
            {ni.ajustes.map((a) => (
              <li key={a.para} className="rounded-xl bg-white/[.03] px-3 py-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[14px] text-marfim/50 line-through decoration-marfim/30">{a.de}</span>
                  <ArrowRight size={14} className="text-ouro" />
                  <span className="font-serif text-[19px] text-marfim">{a.para}</span>
                  <Bola n={a.numero} ouro className="h-8 w-8 text-[15px]" />
                </div>
                <p className="mt-1 text-[12.5px] text-marfim/60">{a.como.charAt(0).toUpperCase() + a.como.slice(1)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Letras */}
      <div className="vidro px-4 py-5">
        <p className="rotulo">Se for escolher um apelido ou nome profissional</p>
        <p className="mt-2 text-[14.5px] leading-snug text-marfim/80">Prefira um nome que tenha as letras que carregam o {ni.alvo}:</p>
        <div className="mt-3 flex gap-2">
          {ni.letrasAlvo.map((l) => (
            <span key={l} className="flex h-12 w-12 items-center justify-center rounded-xl border border-ouro/60 bg-ouro/10 font-serif text-[24px] text-ouro-claro">{l}</span>
          ))}
        </div>
      </div>

      {/* Onde usar */}
      <div className="vidro px-4 py-5">
        <p className="rotulo flex items-center gap-1.5"><PenLine size={13} /> Onde usar o seu Nome Ideal</p>
        <ul className="mt-3 space-y-2 text-[14.5px] leading-snug text-marfim/85">
          {ni.usos.map((u) => (
            <li key={u} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-ouro" /> {u}</li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-white/[.04] px-3 py-3 text-[13.5px] leading-snug text-marfim/70">
          Use por 21 dias seguidos e anote o que muda na forma como as pessoas te respondem. Documentos e cartório continuam com o seu nome de registro.
        </p>
      </div>
    </div>
  );
}
