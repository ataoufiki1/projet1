import PageIntro from '@/components/PageIntro';

export default function TrackingPage() {
  return <div className="container-premium pb-16"><PageIntro title="Suivi de commande" subtitle="Suivez votre colis avec votre numéro de commande et votre e-mail." /><div className="card max-w-xl space-y-3 p-6"><input className="w-full rounded-md border p-3" placeholder="Numéro de commande" /><input className="w-full rounded-md border p-3" placeholder="E-mail utilisé lors de la commande" /><button className="rounded-full bg-encre px-5 py-3 text-white">Suivre ma commande</button></div></div>;
}
