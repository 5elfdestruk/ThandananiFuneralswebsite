export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-white">
      <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-24">
        <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
      </div>
    </section>
  );
}
