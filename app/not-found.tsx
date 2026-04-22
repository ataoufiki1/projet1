import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-premium py-20 text-center">
      <h1 className="text-4xl font-semibold">404</h1>
      <p className="mt-3 text-black/70">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-encre px-5 py-3 text-white">Retour à l’accueil</Link>
    </div>
  );
}
