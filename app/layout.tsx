import Link from "next/link";
import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Stablecoin Risk Ratings",
  description: "Institutional-style stablecoin credit risk ratings dashboard"
};

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/compare", label: "Compare" },
  { href: "/methodology", label: "Methodology" }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${display.variable} ${body.variable} bg-base font-[var(--font-body)] text-ink antialiased`}>
        <header className="border-b border-white/10 bg-black/30 backdrop-blur">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <p className="font-[var(--font-display)] text-lg font-semibold text-white">Stablecoin Risk Ratings</p>
              <Badge tone="neutral">MVP</Badge>
            </div>
            <nav className="flex items-center gap-2 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md border border-transparent px-3 py-1.5 text-ink/75 transition hover:border-white/20 hover:bg-white/5 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
