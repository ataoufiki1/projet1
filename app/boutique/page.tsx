import PageIntro from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/store';

export default function BoutiquePage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="Boutique luminaires" subtitle="Catalogue complet pensé pour Google Shopping: titres précis, prix transparents, informations produit détaillées." />
      <div className="mb-6 grid gap-3 rounded-2xl border border-black/10 bg-white p-4 text-sm md:grid-cols-4">
        <select className="rounded-md border p-2"><option>Trier: popularité</option></select>
        <select className="rounded-md border p-2"><option>Type de pièce</option></select>
        <select className="rounded-md border p-2"><option>Matière</option></select>
        <select className="rounded-md border p-2"><option>Budget</option></select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
