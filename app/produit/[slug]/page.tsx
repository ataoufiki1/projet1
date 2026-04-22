import Link from 'next/link';
import { faqs, products } from '@/data/store';
import ProductCard from '@/components/ProductCard';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return <div className="container-premium py-16">Produit introuvable.</div>;
  const related = products.filter((p) => p.collectionSlug === product.collectionSlug && p.slug !== product.slug).slice(0, 4);

  return (
    <div className="container-premium pb-16 pt-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="card flex h-96 items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 text-black/60">Galerie image principale</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card flex h-28 items-center justify-center text-xs text-black/60">Vue 1</div>
            <div className="card flex h-28 items-center justify-center text-xs text-black/60">Vue 2</div>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-black/50">SKU {product.sku}</p>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-3 text-black/70">{product.shortDescription}</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold">{product.price} €</span>
            {product.compareAtPrice && <span className="text-black/50 line-through">{product.compareAtPrice} €</span>}
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs">{product.stock}</span>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <p><strong>Coloris:</strong> {product.colors.join(', ')}</p>
            <p><strong>Dimensions:</strong> {product.dimensions}</p>
            <p><strong>Matières:</strong> {product.materials}</p>
          </div>
          <div className="mt-6 flex gap-3">
            <input type="number" defaultValue={1} className="w-20 rounded-full border px-3 py-2" />
            <button className="rounded-full bg-encre px-6 py-3 text-white">Ajouter au panier</button>
            <button className="rounded-full border border-black/20 px-6 py-3">Achat immédiat</button>
          </div>
          <div className="mt-6 rounded-2xl border border-black/10 bg-sable p-4 text-sm">
            <p>Livraison: {product.delivery}</p>
            <p>Retours: {product.returns}</p>
            <p>Installation: {product.installation}</p>
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h2 className="text-xl font-semibold">Description détaillée</h2>
          <p className="mt-3 text-black/70">{product.longDescription}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-black/80">{product.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="mt-4 text-sm"><strong>Conseil pièce:</strong> {product.roomSuggestion}</p>
          <p className="mt-1 text-sm"><strong>Entretien:</strong> {product.care}</p>
        </div>
        <div className="card p-5 text-sm">
          <h3 className="font-semibold">Confiance & transparence</h3>
          <p className="mt-2">Marchand identifié, prix TTC, disponibilité affichée en temps réel et support client accessible.</p>
          <Link href="/mentions-legales" className="mt-3 inline-block underline">Voir les informations légales</Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">FAQ produit</h2>
        <div className="mt-3 space-y-3">{faqs.map((f) => <details key={f.q} className="card p-4"><summary>{f.q}</summary><p className="mt-2 text-sm text-black/70">{f.a}</p></details>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Avis clients vérifiés</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => <div key={i} className="card p-4 text-sm"><p className="font-medium">★ ★ ★ ★ ★</p><p className="mt-2">Très belle finition, conforme à la fiche produit et livraison soignée.</p></div>)}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Produits associés</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
    </div>
  );
}
