import Link from "next/link";

const nav = [
  { href: "/en/real-estate", label: "Real estate" },
  { href: "/en/relocation", label: "Move here" },
  { href: "/en/live-well", label: "Live well" },
  { href: "/en/business", label: "Business" },
  { href: "/en/events", label: "Events" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-white">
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
          className="rounded-full border border-white/70 px-5 py-2 text-sm backdrop-blur hover:bg-white hover:text-ink"
        >
          Concierge
        </Link>
      </div>
    </header>
  );
}
