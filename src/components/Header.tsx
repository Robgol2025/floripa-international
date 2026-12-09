"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const nav = [
  { href: "/en/real-estate", label: "Real estate" },
  { href: "/en/relocation", label: "Move here" },
  { href: "/en/live-well", label: "Live well" },
  { href: "/en/business", label: "Business" },
  { href: "/en/events", label: "Events" },
];

export default function Header() {
  const onHero = usePathname() === "/en";
  const tone = onHero ? "text-white" : "text-ink";
  const btn = onHero ? "border-white/70 hover:bg-white hover:text-ink" : "border-ink/30 hover:bg-ink hover:text-white";
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 py-6 ${tone}`}>
        <Link href="/en" className="font-display text-2xl tracking-wide">
          Floripa <span className="italic">International</span>
        </Link>
        <nav className="hidden gap-8 text-sm md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="opacity-90 hover:opacity-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/en/concierge"
          className={`rounded-full border px-5 py-2 text-sm backdrop-blur ${btn}`}
        >
          Concierge
        </Link>
      </div>
    </header>
  );
}
