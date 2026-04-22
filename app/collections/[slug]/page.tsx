import Link from 'next/link';
import { collections, products } from '@/data/store';
import ProductCard from '@/components/ProductCard';

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const collection = collections.find((c) => c.slug === params.slug);
  if (!collection) return <div className="container-premium py-16">Collection introuvable.</div>;
  const list = products.filter((p) => p.collectionSlug === params.slug || p.category.toLowerCase().includes(collection.name.split(' ')[0].toLowerCase()));

  return (
    <div className="container-premium pb-16">
      <section className="py-10">
        <h1 className="text-3xl font-semibold">{collection.name}</h1>
        <p className="mt-3 max-w-3xl text-black/70">{collection.description} Nos pages catégories sont conçues pour une navigation claire, mobile-friendly et rassurante.</p>
      </section>
      <div className="mb-6 grid gap-3 rounded-2xl border border-black/10 bg-white p-4 text-sm md:grid-cols-4">
        <select className="rounded-md border p-2"><option>Trier par</option></select>
        <select className="rounded-md border p-2"><option>Prix</option></select>
        <select className="rounded-md border p-2"><option>Couleur</option></select>
        <select className="rounded-md border p-2"><option>Disponibilité</option></select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      <section className="mt-8 rounded-2xl border border-black/10 bg-white p-6 text-sm text-black/70">
        <h2 className="text-lg font-semibold text-black">Guide d’achat {collection.name.toLowerCase()}</h2>
        <p className="mt-2">Pour choisir votre luminaire, vérifiez la hauteur disponible, la température de couleur souhaitée et la puissance utile selon la pièce. Besoin d’aide? <Link href="/contact" className="underline">Contactez nos conseillers</Link>.</p>
      </section>
    </div>
  );
}
