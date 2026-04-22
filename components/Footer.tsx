import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 bg-sable">
      <div className="container-premium grid gap-8 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold">Maison Auréline</p>
          <p className="mt-3 text-sm text-black/70">La lumière signature des intérieurs exigeants.</p>
          <p className="mt-3 text-sm text-black/70">Service client: +33 1 89 71 45 20</p>
          <p className="text-sm text-black/70">contact@maison-aureline.fr</p>
        </div>
        <div>
          <p className="font-medium">Boutique</p>
          <ul className="mt-3 space-y-2 text-sm text-black/70">
            <li><Link href="/boutique">Tous les luminaires</Link></li>
            <li><Link href="/collections/suspensions">Suspensions</Link></li>
            <li><Link href="/collections/lampadaires">Lampadaires</Link></li>
            <li><Link href="/collections/lampes-a-poser">Lampes à poser</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Confiance & aide</p>
          <ul className="mt-3 space-y-2 text-sm text-black/70">
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/livraison-retours">Livraison & retours</Link></li>
            <li><Link href="/suivi-commande">Suivi de commande</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Juridique</p>
          <ul className="mt-3 space-y-2 text-sm text-black/70">
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/cgv">CGV</Link></li>
            <li><Link href="/politique-confidentialite">Politique de confidentialité</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
