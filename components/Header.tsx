import Link from 'next/link';

const links = [
  ['Boutique', '/boutique'],
  ['Collections', '/collections/suspensions'],
  ['Inspirations', '/inspirations'],
  ['Avis', '/avis'],
  ['À propos', '/a-propos'],
  ['Contact', '/contact']
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-ivoire/95 backdrop-blur">
      <div className="container-premium flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-semibold tracking-wide">
          MAISON AURÉLINE
        </Link>
        <nav className="hidden gap-6 text-sm lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-bronze">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/recherche">Recherche</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/panier" className="rounded-full border border-black/20 px-3 py-1 hover:border-black">
            Panier (0)
          </Link>
        </div>
      </div>
    </header>
  );
}
