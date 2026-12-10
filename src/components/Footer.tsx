import Link from "next/link";

const cols = [
  { title: "Explore", links: [["Real Estate", "/en/real-estate"], ["Seasonal rentals", "/en/real-estate?type=season"], ["Sports & outdoors", "/en/sports"], ["Live Floripa", "/en#live"], ["Events", "/en/events"]] },
  { title: "Services", links: [["Concierge", "/en/concierge"], ["Wellness", "/en/wellness"], ["Practical Guides", "/en/guides"], ["Verified Guide", "/en#guide"], ["Become a partner", "/en/partners"]] },
  { title: "Company", links: [["About us", "/en/about"], ["Business & tech", "/en/business"], ["WhatsApp concierge", "/en/concierge#request"]] },
];

export default function Footer() {
  return (
    <footer className="bg-ink pb-10 pt-18 text-mist-blue" style={{ paddingTop: 72 }}>
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/seal.svg" alt="Recommended by Floripa International seal" width={112} height={112} className="h-28 w-28" />
          <p className="text-[13px] leading-relaxed">Look for the island seal at our recommended partners across Florianópolis.</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="eyebrow mb-3 !text-green-light">{c.title}</p>
            <ul className="space-y-2 text-sm">
              {c.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="wrap mt-12 text-xs text-[#A9C3DC]">© Floripa International · Florianópolis, SC · Brazil · Photos: Unsplash (placeholders until our drone footage)</p>
    </footer>
  );
}
