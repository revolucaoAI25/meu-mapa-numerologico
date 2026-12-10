import type { Metadata } from 'next';
import { Obrigado } from './Obrigado';

export const metadata: Metadata = { title: 'Seu mapa está pronto · Casa dos Números', robots: { index: false, follow: false } };

/** Página de obrigado (configure na Kiwify como página de compra aprovada). Usa a leitura salva neste aparelho. */
export default function Page() {
  return (
    <main className="wrap">
      <Obrigado />
    </main>
  );
}
