import PageIntro from '@/components/PageIntro';

export default function ShippingReturnsPage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="Livraison & retours" subtitle="Politique claire pour renforcer la confiance et la conformité e-commerce." />
      <div className="card space-y-3 p-6 text-sm text-black/75">
        <p><strong>Livraison France métropolitaine:</strong> 2 à 8 jours ouvrés selon article.</p>
        <p><strong>Frais:</strong> affichés avant validation panier; livraison offerte dès 250 €.</p>
        <p><strong>Retours:</strong> 30 jours après réception, produit complet, non détérioré.</p>
        <p><strong>Remboursement:</strong> sous 7 jours ouvrés après contrôle retour.</p>
      </div>
    </div>
  );
}
