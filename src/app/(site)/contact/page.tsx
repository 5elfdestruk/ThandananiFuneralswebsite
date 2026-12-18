import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Thandanani Funerals 24 hours a day by phone, WhatsApp or email.",
};

const channels = [
  ...site.phones.map((p) => ({
    label: `${p.label} (24/7)`,
    value: p.number,
    href: p.href,
    action: "Tap to call",
    external: false,
  })),
  { label: "WhatsApp", value: "Chat with us", href: site.whatsapp, action: "Open WhatsApp", external: true },
  { label: "Email", value: site.email, href: site.gmailCompose, action: "Email us in Gmail", external: true },
  { label: "Instagram", value: site.instagramHandle, href: site.instagram, action: "View Instagram", external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We’re here whenever you need us"
        intro="If a loved one has passed, call us right away, day or night. For quotes and funeral plans, send us a message."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <ul className="mt-6 space-y-4">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-cyan"
                >
                  <span className="min-w-0">
                    <span className="text-sm font-semibold tracking-widest text-flame uppercase">{c.label}</span>
                    <span className="mt-1 block text-lg font-medium [overflow-wrap:anywhere]">{c.value}</span>
                    <span className="mt-1 block text-sm font-semibold text-navy group-hover:text-flame">{c.action}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-lg text-navy transition group-hover:translate-x-0.5 group-hover:bg-flame/10 group-hover:text-flame"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl bg-sand p-6">
            <h3 className="text-lg font-semibold">Visit us</h3>
            <p className="mt-1 text-muted">{site.address}</p>
            <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-black/10">
              <iframe
                src={site.mapsEmbedUrl}
                title={`Map showing ${site.name}, ${site.address}`}
                className="block h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <h3 className="mt-5 text-lg font-semibold">Office hours</h3>
            <dl className="mt-2 space-y-1 text-muted">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="font-medium text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
          <h2 className="text-2xl font-bold">Send us a message</h2>
          <p className="mt-2 text-muted">We’ll reply as soon as we can.</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
