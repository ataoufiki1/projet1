import PageIntro from '@/components/PageIntro';

export default function ContactPage() {
  return (
    <div className="container-premium pb-16">
      <PageIntro title="Contact" subtitle="Notre équipe vous accompagne avant et après achat pour choisir le luminaire adapté à votre intérieur." />
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="card space-y-4 p-6">
          <input className="w-full rounded-md border p-3" placeholder="Nom complet" />
          <input className="w-full rounded-md border p-3" placeholder="E-mail" />
          <input className="w-full rounded-md border p-3" placeholder="Téléphone" />
          <textarea className="h-32 w-full rounded-md border p-3" placeholder="Votre message" />
          <button className="rounded-full bg-encre px-5 py-3 text-white">Envoyer la demande</button>
        </form>
        <div className="card p-6 text-sm text-black/75">
          <p><strong>E-mail:</strong> contact@maison-aureline.fr</p>
          <p><strong>Téléphone:</strong> +33 1 89 71 45 20</p>
          <p><strong>Horaires:</strong> Lundi–Samedi, 9h00–19h00</p>
          <p><strong>Adresse:</strong> 14 Rue des Tisserands, 69002 Lyon, France</p>
          <p className="mt-4">Réponse sous 24h ouvrées. Pour un suivi de commande, utilisez également la page dédiée.</p>
        </div>
      </div>
    </div>
  );
}
