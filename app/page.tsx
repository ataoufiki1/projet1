import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { brand, collections, faqs, products, trustBullets } from '@/data/store';

export default function HomePage() {
  return (
    <div>
      <section className="container-premium grid gap-8 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-bronze">Nouvelle maison de luminaires premium</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{brand.tagline}</h1>
          <p className="mt-4 text-black/70">{brand.mission}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/boutique" className="rounded-full bg-encre px-6 py-3 text-white">Découvrir la boutique</Link>
            <Link href="/a-propos" className="rounded-full border border-black/20 px-6 py-3">Notre histoire</Link>
          </div>
        </div>
        <div className="card flex h-80 items-center justify-center bg-gradient-to-br from-stone-200 to-stone-100 text-black/60">Visuel lifestyle premium</div>
      </section>

      <section className="container-premium py-8">
        <h2 className="text-2xl font-semibold">Catégories phares</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.slice(0, 8).map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="card p-5 hover:border-black/30">
              <p className="font-medium">{c.name}</p>
              <p className="mt-2 text-sm text-black/70">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-premium py-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Meilleures ventes</h2>
          <Link href="/boutique" className="text-sm underline">Voir tout</Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="container-premium py-8">
        <div className="card p-8">
          <h2 className="text-2xl font-semibold">Pourquoi choisir Maison Auréline</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {trustBullets.map((item) => <p key={item} className="text-sm text-black/80">• {item}</p>)}
          </div>
        </div>
      </section>

      <section className="container-premium grid gap-6 py-8 lg:grid-cols-3">
        <div className="card p-6"><h3 className="font-semibold">Livraison claire</h3><p className="mt-2 text-sm text-black/70">Délais affichés avant paiement. Aucun frais caché.</p></div>
        <div className="card p-6"><h3 className="font-semibold">Retours simplifiés</h3><p className="mt-2 text-sm text-black/70">30 jours pour changer d’avis avec procédure documentée.</p></div>
        <div className="card p-6"><h3 className="font-semibold">Support humain</h3><p className="mt-2 text-sm text-black/70">Équipe basée en France, réponse sous 24h ouvrées.</p></div>
      </section>

      <section className="container-premium py-8">
        <h2 className="text-2xl font-semibold">FAQ rapide</h2>
        <div className="mt-5 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card p-4">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-sm text-black/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-premium py-12">
        <div className="card bg-encre p-8 text-white">
          <h2 className="text-2xl font-semibold">Recevez nos inspirations lumineuses</h2>
          <p className="mt-2 text-white/80">Conseils d’agencement, nouveautés et guides d’achat premium.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <input className="rounded-full px-4 py-2 text-encre" placeholder="Votre e-mail" />
            <button className="rounded-full border border-white/40 px-4 py-2">S’inscrire</button>
          </div>
        </div>
      </section>
    </div>
  );
}
