import PageIntro from '@/components/PageIntro';

export default function PrivacyPage() {
  return <div className="container-premium pb-16"><PageIntro title="Politique de confidentialité" subtitle="Transparence sur la collecte et l’utilisation de vos données personnelles." /><div className="card p-6 text-sm text-black/75"><p>Données collectées: identité, contact, commande, navigation.</p><p>Usage: traitement commandes, support client, amélioration du service.</p><p>Vos droits: accès, rectification, suppression via dpo@maison-aureline.fr.</p></div></div>;
}
