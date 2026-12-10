'use client';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const KEY = 'cdn:utms';
const TRACK = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'src', 'sck', 'xcod', 'fbclid'];

/** Guarda as UTMs da primeira página (o link do checkout é montado só no clique). */
export function captureUtms() {
  try {
    const q = new URLSearchParams(location.search);
    const found: Record<string, string> = {};
    TRACK.forEach((k) => {
      const v = q.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) localStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    /* modo privado */
  }
}

/** Link do checkout com as UTMs (da URL atual ou guardadas). */
export function checkoutUrl(base: string): string {
  if (!base) return '';
  try {
    const url = new URL(base);
    let saved: Record<string, string> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch {
      /* ignore */
    }
    const cur = new URLSearchParams(location.search);
    TRACK.forEach((k) => {
      const v = cur.get(k) || saved[k];
      if (v && !url.searchParams.has(k)) url.searchParams.set(k, v);
    });
    return url.toString();
  } catch {
    return base;
  }
}

/** Evento no Pixel da Meta. Com o Pixel da Utmify ligado não faz nada: a Utmify detecta o clique e manda o evento com deduplicação. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID) return;
  try {
    window.fbq?.('track', event, params);
  } catch {
    /* ignore */
  }
}

/**
 * Link final do checkout. Prefere o link como o script de UTMs da Utmify deixou nos botões
 * (ele grava os dados que casam a venda com o anúncio) e só completa o que faltar.
 */
export function destinoCheckout(base: string, hrefAtual?: string): string {
  let destino = checkoutUrl(base);
  try {
    const b = new URL(base);
    const candidatos = [hrefAtual, ...Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]')).map((a) => a.href)];
    const decorado = candidatos.find((h) => {
      if (!h) return false;
      const u = new URL(h, location.href);
      return u.host === b.host && u.pathname === b.pathname && u.search.length > 1;
    });
    if (decorado) {
      const atual = new URL(decorado, location.href);
      new URL(destino).searchParams.forEach((v, k) => {
        if (!atual.searchParams.has(k)) atual.searchParams.set(k, v);
      });
      destino = atual.toString();
    }
  } catch {
    /* usa o destino montado pelo site */
  }
  return destino;
}

/** Evento personalizado (etapas do quiz). Nunca envie respostas: só o número da etapa. */
export function trackCustom(event: string, params: Record<string, unknown> = {}) {
  try {
    window.fbq?.('trackCustom', event, params);
  } catch {
    /* ignore */
  }
}


/** Coloca a leitura no link do checkout (sck=cdn_...): a Kiwify devolve no webhook e o e-mail manda o mapa certo. */
export function comLeitura(url: string, codigo?: string): string {
  if (!url || !codigo) return url;
  try {
    const u = new URL(url);
    const atual = (u.searchParams.get('sck') || '').replace(/_?cdn_[A-Za-z-]+_[0-9]{8}-[a-z0-9]+/g, '').replace(/^_+|_+$/g, '');
    u.searchParams.set('sck', atual ? `${atual}_${codigo}` : codigo);
    return u.toString();
  } catch {
    return url;
  }
}
