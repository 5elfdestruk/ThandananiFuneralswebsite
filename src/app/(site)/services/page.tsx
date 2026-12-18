import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Funeral arrangements, funeral plans, collection and mortuary care, transport, tents, repatriation, coffins and tombstones.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything your family needs, in one place"
        intro="From the first phone call to the final farewell, we take care of every detail with compassion and professionalism."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.title} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center gap-4">
                <span className="font-display text-3xl font-bold text-gradient-cool">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-2xl font-semibold">{s.title}</h2>
              </div>
              <p className="mt-4 text-muted">{s.summary}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-gradient-warm" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 relative overflow-hidden rounded-3xl bg-sand px-8 py-12 ring-1 ring-black/5 md:flex-row md:items-center md:px-14">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-brand" />
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Need help choosing?</h2>
            <p className="mt-2 text-muted">
              We’ll explain your options and give you a clear quote, with no pressure.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={site.phoneHref} className="rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-night">
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold transition hover:border-navy hover:text-navy"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
