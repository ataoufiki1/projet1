import Link from 'next/link';
import PageIntro from '@/components/PageIntro';

export default function InspirationsPage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="Inspirations & idées pièces" subtitle="Guides visuels pour composer des ambiances lumineuses cohérentes." />
      <div className="grid gap-4 md:grid-cols-3">
        {['Salon contemporain', 'Chambre apaisante', 'Entrée architecturale'].map((c) => (
          <article key={c} className="card p-5"><div className="mb-3 h-36 rounded-xl bg-stone-200" /><h3 className="font-medium">{c}</h3><p className="mt-2 text-sm text-black/70">Conseils de température de couleur, hauteur et intensité.</p><Link href="/boutique" className="mt-3 inline-block text-sm underline">Voir les produits associés</Link></article>
        ))}
      </div>
    </div>
  );
}
