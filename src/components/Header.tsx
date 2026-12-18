"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 text-ink backdrop-blur">
      <div className="h-1 bg-gradient-brand" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/brand/thandanani-emblem.png"
            alt=""
            width={48}
            height={48}
            priority
          />
          <span className="font-display leading-none">
            <span className="block text-lg font-bold tracking-wide text-gradient-cool">
              THANDANANI
            </span>
            <span className="block text-sm font-semibold tracking-[0.2em] text-gradient-warm">
              FUNERALS
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-flame/10 text-flame" : "text-ink/70 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.phoneHref}
            className="ml-3 rounded-full bg-gradient-warm px-5 py-2 text-sm font-semibold text-night shadow-lg shadow-flame/20 transition hover:brightness-110"
          >
            Call 24/7
          </a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/5 px-5 pb-5 md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-base ${pathname === item.href ? "text-flame" : "text-ink/80"}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="mt-2 block rounded-full bg-gradient-warm px-5 py-3 text-center font-semibold text-night"
          >
            Call 24/7: {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
