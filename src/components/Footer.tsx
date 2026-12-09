import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl text-white">Floripa <span className="italic">International</span></p>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            Robson Ribeiro and Felipe Reis. Seventeen years abroad, one island we call home. We help you buy, rent, move,
            build a business and live well in Florianópolis.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-white">Explore</p>
          <Link href="/en/real-estate" className="block hover:text-white">Real estate</Link>
          <Link href="/en/relocation" className="block hover:text-white">Visas and relocation</Link>
          <Link href="/en/live-well" className="block hover:text-white">Surf, kite and sailing</Link>
          <Link href="/en/business" className="block hover:text-white">Business and tech</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-white">Company</p>
          <Link href="/en/about" className="block hover:text-white">About us</Link>
          <Link href="/en/concierge" className="block hover:text-white">Concierge</Link>
          <Link href="/en/partners" className="block hover:text-white">Become a partner</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © Floripa International · Photos: Unsplash (placeholder)
      </div>
    </footer>
  );
}
