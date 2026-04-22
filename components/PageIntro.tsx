export default function PageIntro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="container-premium py-10">
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-black/70">{subtitle}</p>
    </section>
  );
}
