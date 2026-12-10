import { lerToken } from '@/lib/entrega';
import { decodificar, type Respostas } from '@/lib/quiz';

/** Leitura a partir do token do e-mail (?t=) ou do código da leitura (?r=, usado na página de obrigado). */
export function respostasDaUrl(url: URL): { r: Respostas | null; bumps: string[] } {
  const t = url.searchParams.get('t');
  if (t) {
    const a = lerToken(t);
    return { r: a ? decodificar(a.r) : null, bumps: a?.b || [] };
  }
  return { r: decodificar(url.searchParams.get('r')), bumps: [] };
}

export const nomeArquivo = (r: Respostas, sufixo: string) =>
  `${sufixo}-${r.nome.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z]+/g, '-').replace(/^-|-$/g, '').toLowerCase()}`;
