import type { Metadata } from "next";
import Image from "next/image";
import Countdown from "./Countdown";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "The new Thandanani Funerals website is coming soon. For funeral arrangements, call or WhatsApp us 24/7.",
};

// Launch: 1 January 2027, midnight South African time
const LAUNCH = "2027-01-01T00:00:00+02:00";

export default function PreviewPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden bg-white px-5 py-12 text-center">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-brand" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 -bottom-40 size-[32rem] rounded-full bg-gold/15 blur-3xl" />

      <div className="relative flex w-full max-w-3xl flex-1 flex-col items-center justify-center">
        <Image
          src="/brand/thandanani-logo.png"
          alt={site.name}
          width={2000}
          height={2080}
          priority
          className="h-auto w-44 md:w-56"
        />

        <p className="mt-10 text-sm font-semibold tracking-[0.3em] text-flame uppercase">
          Our new website is coming soon
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">
          Honouring every life, <span className="text-gradient-cool">comforting every family</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Soon you’ll be able to explore our funeral services and plans and reach us with ease, all in one place.
        </p>
        <p className="mt-3 max-w-xl text-lg font-medium text-ink">
          If you have lost a loved one, you don’t have to wait. We are here for you 24 hours a day.
        </p>

        <Countdown target={LAUNCH} />

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href={site.phoneHref}
            className="rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-night shadow-lg shadow-flame/20 transition hover:brightness-110"
          >
            Call {site.phone}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold transition hover:border-navy hover:text-navy"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </main>
  );
}
