import PageIntro from '@/components/PageIntro';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/store';

export default function SearchPage() {
  return <div className="container-premium pb-16"><PageIntro title="Recherche" subtitle="Résultats de recherche avec informations produit claires." /><input className="mb-6 w-full rounded-full border p-3" placeholder="Rechercher un luminaire, une matière ou une pièce..." /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{products.slice(0,8).map((p)=><ProductCard key={p.slug} product={p} />)}</div></div>;
}
