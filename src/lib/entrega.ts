// Entrega por e-mail: token de acesso assinado + e-mail via Resend. Só roda no servidor.
import { createHmac, timingSafeEqual } from 'crypto';
import { marca, preco } from '@/config/oferta';
import { decodificar } from '@/lib/quiz';
import { PRODUTO_V2 } from '@/lib/v2';

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
const segredo = () => process.env.ENTREGA_SECRET || '';

/** e: e-mail · n: nome · o: pedido · b: complementos comprados · r: leitura (código cdn_… do quiz) */
/** ed = link de correção liberado no painel: reabre o formulário e a nova leitura substitui a anterior. */
/** v = 2: comprou o produto da V2 (Meu Mapa Numerológico Completo). */
export type Acesso = { e: string; n?: string; o?: string; b?: string[]; r?: string; ed?: 1; v?: 2 };

/** Produto principal da V2 na Kiwify: o nome tem "Completo". */
export const ehProdutoV2 = (nomeProduto: string | null | undefined) => /completo/i.test(String(nomeProduto || ''));
export const nomeDoProduto = (a: Pick<Acesso, 'v'>) => (a.v === 2 ? PRODUTO_V2 : marca.produto);

export const BUMP_IDS = preco.bumps.map((b) => b.id);

/** Reconhece o complemento pelo nome do produto na Kiwify (o produto do bump precisa ter esse nome). */
export function bumpDoProduto(nomeProduto: string) {
  const n = nomeProduto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if (/compatibilidade/.test(n)) return preco.bumps.find((b) => b.id === 'compatibilidade');
  if (/dias de ouro/.test(n)) return preco.bumps.find((b) => b.id === 'dias-de-ouro');
  if (/calendario/.test(n)) return preco.bumps.find((b) => b.id === 'calendario');
  return undefined;
}

const b64 = (s: string) => Buffer.from(s).toString('base64url');
const assinar = (d: string) => createHmac('sha256', segredo()).update(d).digest('base64url').slice(0, 32);

export function criarToken(a: Acesso): string {
  if (!segredo()) throw new Error('ENTREGA_SECRET não configurado');
  const d = b64(JSON.stringify(a));
  return `${d}.${assinar(d)}`;
}

export function lerToken(t: string | null | undefined): Acesso | null {
  if (!t || !segredo()) return null;
  const [d, sig] = t.split('.');
  if (!d || !sig) return null;
  const ok = Buffer.from(assinar(d));
  const rec = Buffer.from(sig);
  if (ok.length !== rec.length || !timingSafeEqual(ok, rec)) return null;
  try {
    const a = JSON.parse(Buffer.from(d, 'base64url').toString()) as Acesso;
    if (!a?.e) return null;
    if (a.r && !decodificar(a.r)) delete a.r;
    a.b = (a.b || []).filter((x) => BUMP_IDS.includes(x));
    return a;
  } catch {
    return null;
  }
}

/** Pega o código da leitura (cdn_…) dos parâmetros que a Kiwify devolve. */
export function leituraDoPedido(tp: Record<string, unknown>): string | undefined {
  for (const k of ['sck', 'src', 'utm_term', 'utm_content']) {
    const m = /cdn_[A-Za-z-]+_[0-9]{8}-[a-z0-9]+/.exec(String(tp[k] ?? ''));
    if (m && decodificar(m[0])) return m[0];
  }
  return undefined;
}

export const linkMapa = (t: string) => `${siteUrl()}/meu-mapa?t=${encodeURIComponent(t)}`;
export const linkPdf = (t: string) => `${siteUrl()}/api/pdf?t=${encodeURIComponent(t)}`;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const K = { ameixa: '#30243B', noite: '#1B1323', ouro: '#D9B678', marfim: '#F8F2E6', malva: '#E7DEEA', uva: '#66586A' };

function moldura(titulo: string, texto: string, miolo: string) {
  return `<!doctype html><html><body style="margin:0;background:${K.noite};font-family:Arial,Helvetica,sans-serif;color:${K.marfim}">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:${K.ameixa};border:1px solid ${K.ouro};border-radius:22px;padding:30px 26px">
<tr><td align="center"><img src="${siteUrl()}/img/selo.png" width="64" height="64" alt="" style="display:block;border-radius:32px"></td></tr>
<tr><td align="center" style="padding-top:10px;font-size:11px;letter-spacing:4px;color:${K.ouro};font-weight:bold">CASA DOS NÚMEROS</td></tr>
<tr><td align="center" style="padding-top:16px;font-family:Georgia,serif;font-size:26px;line-height:1.25;color:${K.marfim}">${titulo}</td></tr>
<tr><td align="center" style="padding-top:10px;font-size:16px;line-height:1.55;color:${K.malva}">${texto}</td></tr>
${miolo}
<tr><td style="padding-top:24px;font-size:12px;line-height:1.5;color:#B9A9BE">Guarde este e-mail: o link do seu mapa vale sempre.${marca.suporte ? ` Dúvidas: ${esc(marca.suporte)}.` : ' Dúvidas? Responda este e-mail.'}</td></tr>
</table>
<p style="max-width:540px;font-size:11px;line-height:1.5;color:#8E7F93;padding:14px 10px 0">A numerologia é apresentada como ferramenta simbólica de autoconhecimento e não substitui orientação profissional.</p>
</td></tr></table></body></html>`;
}
const botao = (href: string, t: string, claro = false) =>
  `<tr><td align="center" style="padding-top:18px"><a href="${href}" style="background:${claro ? 'transparent' : K.ouro};color:${claro ? K.ouro : K.ameixa};border:1px solid ${K.ouro};text-decoration:none;font-weight:bold;font-size:16px;padding:14px 26px;border-radius:30px;display:inline-block">${t}</a></td></tr>`;

async function enviar(to: string, subject: string, html: string, chave?: string): Promise<{ ok: boolean; erro?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, erro: 'RESEND_API_KEY ou EMAIL_FROM não configurados' };
  const headers: Record<string, string> = { authorization: `Bearer ${key}`, 'content-type': 'application/json' };
  if (chave) headers['Idempotency-Key'] = chave.slice(0, 256);
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers, body: JSON.stringify({ from, to, reply_to: marca.suporte || undefined, subject, html }) });
    if (!r.ok) {
      const txt = await r.text();
      console.error('resend', r.status, txt);
      return { ok: false, erro: `Resend ${r.status}: ${txt.slice(0, 200)}` };
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, erro: String(e) };
  }
}

const primeiro = (a: Acesso) => esc((a.n || '').trim().split(/\s+/)[0] || '');

/** E-mail do produto principal. `chave` evita e-mail repetido quando a Kiwify reenvia o aviso. */
export async function enviarMapa(a: Acesso, chave?: string) {
  if (!segredo()) return { ok: false, erro: 'ENTREGA_SECRET não configurado' };
  const t = criarToken(a);
  const p = primeiro(a);
  const miolo =
    botao(linkMapa(t), 'Ler meu mapa no celular') +
    (a.r ? botao(linkPdf(t), 'Baixar meu PDF', true) : '') +
    `<tr><td style="padding-top:22px;font-size:15px;line-height:1.6;color:${K.marfim}"><b style="color:${K.ouro}">Por onde começar:</b> leia “Seu mapa em uma página” e, amanhã, abra a primeira das suas <b>7 Chaves</b>. São cinco minutos por dia.</td></tr>` +
    (a.r ? '' : `<tr><td style="padding-top:14px;font-size:14px;line-height:1.55;color:${K.malva}">Ao abrir o link, confirme seu nome completo de nascimento e sua data: o mapa é calculado na hora.</td></tr>`);
  return enviar(a.e, `${p ? `${p}, seu` : 'Seu'} mapa numerológico está pronto ✦`, moldura(`${p ? `${p}, seu` : 'Seu'} mapa está pronto`, `<b>${esc(nomeDoProduto(a))}</b> + Ritual das 7 Chaves, Bússola do Ano Pessoal e Carta do Meu Nome.`, miolo), chave);
}

/** Complemento aprovado (a Kiwify registra como compra à parte). */
export async function enviarBump(a: Acesso, bumpId: string, chave?: string) {
  if (!segredo()) return { ok: false, erro: 'ENTREGA_SECRET não configurado' };
  const bump = preco.bumps.find((b) => b.id === bumpId);
  if (!bump) return { ok: false, erro: 'complemento desconhecido' };
  const t = criarToken({ ...a, b: [bumpId] });
  const p = primeiro(a);
  const ancora = `#${bumpId}`;
  return enviar(
    a.e,
    `Seu complemento chegou: ${bump.nome} ✦`,
    moldura(`${p ? `${p}, seu` : 'Seu'} complemento chegou`, `<b>${esc(bump.nome)}</b><br>${esc(bump.desc)}`, botao(`${linkMapa(t)}${ancora}`, `Abrir ${bump.nome}`) + `<tr><td style="padding-top:16px;font-size:13px;line-height:1.5;color:${K.malva}">Este link abre o seu mapa completo já com o complemento, na parte “Complementos”. Se comprou mais de um, qualquer um dos links mostra todos.</td></tr>`),
    chave,
  );
}
