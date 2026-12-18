import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

const values = [
  { title: "Compassion", text: "We treat every family as our own and listen before we act." },
  { title: "Dignity", text: "Every person in our care is handled with the utmost respect." },
  { title: "Affordability", text: "Honest pricing and plans that fit your family’s budget." },
  { title: "Always available", text: "Loss doesn’t keep office hours, so neither do we." },
];

const steps = [
  { n: "01", title: "Call us", text: "Phone us any time, day or night. We’ll guide you through what happens next." },
  { n: "02", title: "We collect", text: "Our team collects your loved one with care and brings them into our facility." },
  { n: "03", title: "We plan together", text: "We meet with your family to plan the service, transport and every detail." },
  { n: "04", title: "A fitting farewell", text: "On the day, we take care of everything so that you can focus on saying goodbye." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 bg-white">
        <div className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-cyan/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 -bottom-40 size-[32rem] rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">Thandanani Funerals</p>
            <h1 className="mt-4 text-4xl leading-tight font-bold md:text-6xl">
              Honouring every life with <span className="text-gradient-warm">love</span> and{" "}
              <span className="text-gradient-cool">dignity</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              <em>Thandanani</em> means “love one another.” In your most difficult moments, we stand beside your
              family with caring, professional and affordable funeral services.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={site.phoneHref}
                className="rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-night shadow-lg shadow-flame/25 transition hover:brightness-110"
              >
                Call us 24/7
              </a>
              <Link
                href="/services"
                className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold transition hover:border-navy hover:text-navy"
              >
                Our services
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-60 md:max-w-sm">
            <div className="absolute inset-6 rounded-full bg-cyan/20 blur-3xl" />
            <Image
              src="/brand/thandanani-emblem.png"
              alt="Thandanani Funerals emblem"
              width={1024}
              height={1024}
              priority
              className="relative"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">Why families choose us</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Care you can lean on</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-black/5">
              <div className={`h-1.5 w-12 rounded-full ${i % 2 ? "bg-gradient-warm" : "bg-gradient-cool"}`} />
              <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-sand py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">What we do</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Complete funeral services</h2>
            </div>
            <Link href="/services" className="font-semibold text-navy hover:text-flame">
              View all services →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <div key={s.title} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-muted">{s.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.25em] text-flame uppercase">When a loved one passes</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">We’ll walk with you, step by step</h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="font-display text-4xl font-bold text-gradient-cool">{s.n}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-sand px-8 py-14 text-center ring-1 ring-black/5 md:px-16">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-brand" />
          <h2 className="relative text-3xl font-bold md:text-4xl">We’re here for you, any time of day</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted">
            Speak to a caring member of our team now, or send us a message and we’ll get back to you.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a href={site.phoneHref} className="rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-night">
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold transition hover:border-navy hover:text-navy"
            >
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
