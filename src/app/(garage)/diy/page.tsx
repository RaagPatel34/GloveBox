import { DiyGlovebox } from '@/components/diy/DiyGlovebox';

export default function DiyPage() {
  return <div className="space-y-6"><div><h1 className="text-2xl font-medium tracking-tight">Your DIY glovebox.</h1><p className="mt-2 text-muted">Three small jobs. Clear steps. Know when to get help.</p></div><DiyGlovebox initiallyOpen/></div>;
}
