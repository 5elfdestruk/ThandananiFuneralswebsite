import type { Metadata } from "next";
import { Exo_2, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const exo = Exo_2({ variable: "--font-exo", subsets: ["latin"], weight: ["500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Thandanani Funerals offers caring, dignified and affordable funeral services, funeral plans, transport, repatriation and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${exo.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
