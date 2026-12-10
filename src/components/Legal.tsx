import Link from 'next/link';
import { marca } from '@/config/oferta';

export function Legal({ titulo, itens }: { titulo: string; itens: [string, string][] }) {
  return (
    <main className="wrap py-12">
      <Link href="/" className="text-[13px] text-ouro">← {marca.nome}</Link>
      <h1 className="titulo mt-4">{titulo}</h1>
      {itens.map(([h, t]) => (
        <section key={h} className="mt-6">
          <h2 className="font-serif text-[19px] text-marfim">{h}</h2>
          <p className="texto mt-2 text-[15px]">{t}</p>
        </section>
      ))}
      {marca.suporte && <p className="texto mt-8 text-[14px]">Contato: {marca.suporte}</p>}
    </main>
  );
}
