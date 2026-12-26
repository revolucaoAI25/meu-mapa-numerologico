'use client';

/** Etapas do funil, na ordem em que aparecem no painel. Só o nome da etapa é enviado (nunca respostas). */
export const ETAPAS_FUNIL = [
  ['abertura', 'Abriu a página'],
  ['comecou', 'Clicou em começar'],
  ['cena', 'Escolheu a área da vida'],
  ['tempo', 'Marcou a situação'],
  ['genero', 'Disse há quanto tempo'],
  ['data', 'Escolheu o gênero'],
  ['caminho', 'Preencheu a data'],
  ['famosos', 'Viu o Caminho de Vida'],
  ['nome', 'Viu os famosos'],
  ['vogais', 'Digitou o nome'],
  ['depoimento', 'Viu as vogais e o triângulo'],
  ['especialista', 'Viu os depoimentos'],
  ['trava', 'Viu a especialista'],
  ['resultado', 'Chegou ao diagnóstico'],
  ['solucao', 'Abriu “Como destravar”'],
  ['preco', 'Viu o preço'],
  ['checkout', 'Clicou em comprar'],
] as const;
export type EtapaFunil = (typeof ETAPAS_FUNIL)[number][0];

let SESSAO = 'cdn:sessao';
let FEITAS = 'cdn:etapas';
let PREFIXO = '';

/** A V2 do quiz conta as etapas numa sessão própria (id começa com "v2"), separada da V1 no banco. */
export function usarVersao(v: 'v2') {
  SESSAO = `cdn:${v}:sessao`;
  FEITAS = `cdn:${v}:etapas`;
  PREFIXO = v;
}

function sessao(): string {
  try {
    let s = localStorage.getItem(SESSAO);
    if (!s) {
      s = PREFIXO + (crypto.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`).replace(/-/g, '').slice(0, 24);
      localStorage.setItem(SESSAO, s);
    }
    return s;
  } catch {
    return '';
  }
}

/** Registra a etapa uma vez por visitante (o banco também ignora repetição). */
export function etapa(e: EtapaFunil) {
  try {
    const s = sessao();
    if (!s) return;
    const feitas: string[] = JSON.parse(localStorage.getItem(FEITAS) || '[]');
    if (feitas.includes(e)) return;
    feitas.push(e);
    localStorage.setItem(FEITAS, JSON.stringify(feitas));
    let utms: Record<string, string> = {};
    try {
      utms = JSON.parse(localStorage.getItem('cdn:utms') || '{}');
    } catch {
      /* ignore */
    }
    const q = new URLSearchParams(location.search);
    const body = JSON.stringify({
      s,
      e,
      src: q.get('utm_source') || utms.utm_source || null,
      cmp: q.get('utm_campaign') || utms.utm_campaign || null,
      ad: q.get('utm_content') || utms.utm_content || null,
    });
    const blob = new Blob([body], { type: 'application/json' });
    if (!navigator.sendBeacon?.('/api/eventos', blob)) fetch('/api/eventos', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
  } catch {
    /* nunca atrapalha o funil */
  }
}
