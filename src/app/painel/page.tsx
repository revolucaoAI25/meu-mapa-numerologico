import type { Metadata } from 'next';
import { Painel } from './Painel';

export const metadata: Metadata = { title: 'Painel · Casa dos Números', robots: { index: false, follow: false } };

export default function PainelPage() {
  return <Painel />;
}
