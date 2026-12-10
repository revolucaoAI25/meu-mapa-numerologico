import type { Metadata } from 'next';
import { lerToken } from '@/lib/entrega';
import { decodificar } from '@/lib/quiz';
import { AcessoMapa } from './AcessoMapa';

export const metadata: Metadata = { title: 'Meu Mapa · Casa dos Números', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const a = lerToken(t);
  if (!a) {
    return (
      <main className="wrap flex min-h-dvh flex-col items-center justify-center text-center">
        <h1 className="titulo">Link inválido</h1>
        <p className="texto mt-3">Abra o mapa pelo botão do e-mail que você recebeu depois da compra.</p>
      </main>
    );
  }
  return (
    <main className="wrap">
      <AcessoMapa r={decodificar(a.r)} nome={a.n || ''} bumps={a.b || []} token={t!} />
    </main>
  );
}
