import type { Metadata } from 'next';
import { criarToken, lerToken } from '@/lib/entrega';
import { consolidar } from '@/lib/server/acesso';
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
  // Junta a leitura e todos os complementos pagos por este e-mail (pedidos chegam separados da Kiwify).
  const tudo = await consolidar(a).catch(() => a);
  const token = tudo === a ? t! : criarToken(tudo);
  // Link de correção: abre o formulário mesmo que já exista leitura (o token original segue para o /api/confirmar).
  if (a.ed) {
    return (
      <main className="wrap">
        <AcessoMapa r={null} nome={tudo.n || ''} bumps={tudo.b || []} token={t!} editar />
      </main>
    );
  }
  return (
    <main className="wrap">
      <AcessoMapa r={decodificar(tudo.r)} nome={tudo.n || ''} bumps={tudo.b || []} token={token} v={tudo.v} />
    </main>
  );
}
