import PageIntro from '@/components/PageIntro';
import { brand } from '@/data/store';

export default function AboutPage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="À propos de Maison Auréline" subtitle={brand.story} />
      <section className="grid gap-4 md:grid-cols-2">
        <div className="card p-6"><h2 className="text-xl font-semibold">Mission</h2><p className="mt-2 text-black/70">{brand.mission}</p></div>
        <div className="card p-6"><h2 className="text-xl font-semibold">Positionnement</h2><p className="mt-2 text-black/70">Marque premium française, expérience d’achat transparente et service client humain.</p></div>
      </section>
    </div>
  );
}
