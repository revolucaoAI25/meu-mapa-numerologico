import { lerToken } from '@/lib/entrega';
import { consolidar } from '@/lib/server/acesso';
import { decodificar, type Respostas } from '@/lib/quiz';

/** Leitura a partir do token do e-mail (?t=) ou do código da leitura (?r=, usado na página de obrigado). */
export async function respostasDaUrl(url: URL): Promise<{ r: Respostas | null; bumps: string[]; v?: 2 }> {
  const t = url.searchParams.get('t');
  if (t) {
    const a = lerToken(t);
    if (!a) return { r: null, bumps: [] };
    // Usa a leitura salva no pedido (pode ter sido corrigida pelo painel depois que o link foi enviado).
    const tudo = await consolidar(a).catch(() => a);
    return { r: decodificar(tudo.r) || decodificar(a.r), bumps: tudo.b || a.b || [], v: tudo.v || a.v };
  }
  return { r: decodificar(url.searchParams.get('r')), bumps: [], v: url.searchParams.get('v') === '2' ? 2 : undefined };
}

export const nomeArquivo = (r: Respostas, sufixo: string) =>
  `${sufixo}-${r.nome.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z]+/g, '-').replace(/^-|-$/g, '').toLowerCase()}`;
