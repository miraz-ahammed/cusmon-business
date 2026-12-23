export default function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl font-semibold">{title}</h1>
      <p className="mt-3 max-w-xl text-coffee/75">{text}</p>
    </section>
  );
}