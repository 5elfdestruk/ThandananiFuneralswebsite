import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About us",
  description: "Learn about Thandanani Funerals: our story, our mission and the values that guide us.",
};

const values = [
  { title: "Ubuntu", text: "We are because of one another. Our community is at the heart of everything we do." },
  { title: "Respect", text: "We honour every culture, faith and tradition, and every family's wishes." },
  { title: "Honesty", text: "Clear, upfront pricing with no hidden costs, ever." },
  { title: "Excellence", text: "Professional, well-presented service from the first call to the final farewell." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Love one another"
        intro="That is what Thandanani means, and it is the promise we make to every family we serve."
      />

      {/* Story — PLACEHOLDER: replace with the real Thandanani story */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">Our story</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Rooted in our community</h2>
          <div className="mt-6 space-y-4 text-lg text-muted">
            <p>
              Thandanani Funerals was founded to give families a funeral home they can trust: one that treats them
              with warmth, respects their traditions and keeps costs fair.
            </p>
            <p>
              We know that saying goodbye is never easy. Our team handles every detail with care, from collection
              and mortuary services to transport, tents and the service itself, so that your family can focus on
              remembering and celebrating a life.
            </p>
            <p>
              Today we proudly serve families across our area, and we remain committed to the same values we started
              with: compassion, dignity and love.
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-10 rounded-full bg-cyan/20 blur-3xl" />
          <Image
            src="/brand/thandanani-logo.png"
            alt="Thandanani Funerals logo"
            width={2000}
            height={2080}
            className="relative rounded-3xl bg-white p-8 shadow-xl ring-1 ring-black/5"
          />
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-sand py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-9 shadow-sm ring-1 ring-black/5">
            <div className="h-1.5 w-12 rounded-full bg-gradient-cool" />
            <h3 className="mt-5 text-2xl font-semibold">Our mission</h3>
            <p className="mt-3 text-muted">
              To provide dignified, caring and affordable funeral services that honour every life and comfort every
              family we serve.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-9 shadow-sm ring-1 ring-black/5">
            <div className="h-1.5 w-12 rounded-full bg-gradient-warm" />
            <h3 className="mt-5 text-2xl font-semibold">Our vision</h3>
            <p className="mt-3 text-muted">
              To be the most trusted funeral home in our community, known for love, respect and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">Our values</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">What guides us</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="border-l-4 border-cyan pl-5">
              <h3 className="text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-night shadow-lg shadow-flame/20"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </>
  );
}
