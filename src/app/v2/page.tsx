import type { Metadata } from 'next';
import { FunilV2 } from '@/components/v2/FunilV2';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Page() {
  return <FunilV2 />;
}
