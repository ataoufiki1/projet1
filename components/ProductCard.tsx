import Link from 'next/link';
import type { Product } from '@/data/store';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-stone-100 to-stone-200 p-4">
        <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-black/20 text-sm text-black/60">
          Image produit
        </div>
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wider text-black/50">{product.category}</p>
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-sm text-black/70">{product.shortDescription}</p>
        <div className="flex items-center gap-2">
          <span className="font-semibold">{product.price} €</span>
          {product.compareAtPrice && <span className="text-sm text-black/50 line-through">{product.compareAtPrice} €</span>}
        </div>
        <Link href={`/produit/${product.slug}`} className="inline-block rounded-full bg-encre px-4 py-2 text-sm text-white">
          Voir le produit
        </Link>
      </div>
    </article>
  );
}
