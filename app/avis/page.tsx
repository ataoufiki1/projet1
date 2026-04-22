import PageIntro from '@/components/PageIntro';

export default function ReviewsPage() {
  return <div className="container-premium pb-16"><PageIntro title="Avis clients" subtitle="Retours d’expérience sur la qualité produit, la livraison et le service." /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3,4,5,6].map((i)=><article key={i} className="card p-5 text-sm"><p className="font-medium">★★★★★</p><p className="mt-2">Commande reçue conforme, très belle lumière et service client réactif.</p><p className="mt-2 text-black/60">Client vérifié — Avril 2026</p></article>)}</div></div>;
}
