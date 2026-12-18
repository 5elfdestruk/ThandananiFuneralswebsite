import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

  return (
    <footer className="border-t border-black/5 bg-sand text-muted">
      <div className="h-1 bg-gradient-brand" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Image src="/brand/thandanani-logo.png" alt={site.name} width={160} height={166} />
          <p className="mt-4 max-w-xs text-sm">{site.tagline}.</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-widest text-navy uppercase">Pages</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-flame">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-widest text-navy uppercase">Get in touch</h3>
          <ul className="space-y-2 text-sm">
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="hover:text-flame">
                  {p.label}: {p.number}
                </a>
              </li>
            ))}
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-flame">
                WhatsApp: Chat with us
              </a>
            </li>
            <li>
              <a href={site.gmailCompose} target="_blank" rel="noopener noreferrer" className="hover:text-flame">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-flame">
                {site.address}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="font-medium text-navy hover:text-flame">
                Instagram {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5 py-5 text-center text-xs text-muted">
        © {year} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
