import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { collections } from '@/data/store';

export default function CollectionsIndexPage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="Toutes les collections" subtitle="Explorez nos univers d’éclairage par style et par usage." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="card p-5 hover:border-black/30">
            <h2 className="font-semibold">{c.name}</h2>
            <p className="mt-2 text-sm text-black/70">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
