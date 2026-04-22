import Link from 'next/link';
import PageIntro from '@/components/PageIntro';

export default function CartPage() {
  return <div className="container-premium pb-16"><PageIntro title="Panier" subtitle="Résumé transparent avant paiement." /><div className="card p-6"><p>Votre panier est actuellement vide.</p><Link href="/boutique" className="mt-4 inline-block rounded-full bg-encre px-4 py-2 text-white">Continuer vos achats</Link></div></div>;
}
