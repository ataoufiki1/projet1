import PageIntro from '@/components/PageIntro';
import { faqs } from '@/data/store';

export default function FaqPage() {
  return <div className="container-premium pb-16"><PageIntro title="FAQ" subtitle="Réponses claires pour une expérience d’achat rassurante." /><div className="space-y-3">{faqs.map((f)=> <details key={f.q} className="card p-4"><summary className="font-medium">{f.q}</summary><p className="mt-2 text-black/70">{f.a}</p></details>)}</div></div>;
}
