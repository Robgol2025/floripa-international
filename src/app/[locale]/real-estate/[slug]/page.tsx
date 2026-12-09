import Link from "next/link";
import { notFound } from "next/navigation";
import MiniMap from "@/components/MiniMap";
import PropertyCard from "@/components/PropertyCard";
import SafeImage from "@/components/SafeImage";
import SaveShare from "@/components/SaveShare";
import TourCard from "@/components/TourCard";
import { fmtBRL, fmtUSD, unitShort } from "@/lib/format";
import { getListing, getListings } from "@/lib/listings";

export async function generateStaticParams() {
  return (await getListings()).map((l) => ({ locale: "en", slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const l = await getListing((await params).slug);
  return l ? { title: `${l.title} · ${l.neighborhood}`, description: l.summary } : {};
}

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP ?? "";

const seasonIncluded = [
  "Airport or private jet pickup with a bilingual driver",
  "House stocked before you arrive, local SIM card ready",
  "Cleaning three times a week, hotel-grade linen",
  "Maintenance answered within 24 hours",
  "A concierge on WhatsApp for schools, doctors, restaurants and boats",
];

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getListings();
  const l = all.find((x) => x.slug === slug);
  if (!l) notFound();
  const season = l.type === "season";
  const unit = l.priceUnit ? `/${unitShort(l.priceUnit)}` : "";
  const msg = encodeURIComponent(`Hi! I'm interested in "${l.title}" (${l.neighborhood}) on Floripa International.`);
  const contact = whatsapp ? `https://wa.me/${whatsapp}?text=${msg}` : "/en/concierge";
  const photos = [...l.images, ...l.images].slice(0, 5);
  const similar = all.filter((x) => x.slug !== l.slug && x.type === l.type).slice(0, 3);

  const tiles = [
    { k: "Type", v: l.homeType ?? "Home" },
    l.yearBuilt && { k: "Built in", v: String(l.yearBuilt) },
    l.lotM2 && { k: "Lot", v: `${l.lotM2.toLocaleString("en-US")} m²` },
    !season && { k: "Price/m²", v: fmtBRL(Math.round(l.priceBRL / l.areaM2)) },
    l.condoFeeBRL && { k: "Condo fee", v: `${fmtBRL(l.condoFeeBRL)}/mo` },
    l.minStay && { k: "Minimum stay", v: l.minStay },
    l.parking && { k: "Parking", v: `${l.parking} spaces` },
    l.view && { k: "View", v: l.view },
  ].filter(Boolean) as { k: string; v: string }[];

  const groups = [
    { title: "Interior", rows: [["Bedrooms", l.beds], ["Suites", Math.max(1, l.beds - 1)], ["Bathrooms", l.baths], ["Living area", `${l.areaM2} m²`]] },
    { title: "Property", rows: [["Home type", l.homeType ?? "Home"], ["Lot size", l.lotM2 ? `${l.lotM2} m²` : "Not applicable"], ["Year built", l.yearBuilt ?? "On request"], ["Parking", l.parking ? `${l.parking} spaces` : "On request"]] },
    {
      title: season ? "Stay" : "Costs",
      rows: season
        ? [["Price", `${fmtBRL(l.priceBRL)}${unit}`], ["Minimum stay", l.minStay ?? "3 months"], ["Deposit", "30% to book"], ["Concierge", "Included"]]
        : [["Price", fmtBRL(l.priceBRL)], ["Property tax (IPTU)", l.iptuBRL ? `${fmtBRL(l.iptuBRL)}/yr` : "On request"], ["Condo fee", l.condoFeeBRL ? `${fmtBRL(l.condoFeeBRL)}/mo` : "None"], ["Days on Floripa International", l.daysListed ?? 0]],
    },
  ];

  return (
    <article className="mx-auto max-w-[1280px] px-4 pb-24 pt-8 md:px-6">
      <div className="flex items-center justify-between">
        <Link href="/en/real-estate" className="text-sm text-stone hover:text-green-dark">Real Estate / {l.neighborhood} / <span className="text-ink">{l.title}</span></Link>
        <SaveShare />
      </div>

      {/* Photo collage */}
      <div className="relative mt-3 grid h-[300px] gap-1.5 overflow-hidden rounded-lg md:h-[520px] md:grid-cols-2">
        <div className="relative">
          <SafeImage src={photos[0]} alt={l.title} fill priority className="object-cover" sizes="(min-width: 768px) 60vw, 100vw" />
        </div>
        <div className="hidden grid-cols-2 grid-rows-2 gap-1.5 md:grid">
          {photos.slice(1, 5).map((src, i) => (
            <div key={i} className="relative">
              <SafeImage src={src} alt="" fill className="object-cover" sizes="20vw" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          {l.badges?.includes("Drone video") && <a href="#drone" className="rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow">▶ Drone video</a>}
          {l.badges?.includes("3D tour") && <span className="rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow">3D tour</span>}
          <span className="rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow">See all photos</span>
        </div>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <p className="eyebrow mb-3">{l.neighborhood} · {l.tags[0] ?? l.homeType} · {season ? "Seasonal rental" : "For sale"}</p>
          <h1 className="font-display mb-4 text-4xl leading-[1.05] md:text-[56px]">{l.title}</h1>
          {/* Price and headline facts */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[28px] font-semibold tracking-tight">{fmtBRL(l.priceBRL)}<span className="text-lg">{unit}</span></p>
              <p className="text-sm text-stone">≈ {fmtUSD(l.priceBRL)}{unit} · approximate exchange rate</p>
              <p className="mt-2 text-base">{l.street ? `${l.street}, ` : ""}{l.neighborhood}, Florianópolis, SC</p>
            </div>
            <div className="flex gap-6 text-center">
              {[[l.beds, "beds"], [l.baths, "baths"], [l.areaM2.toLocaleString("en-US"), "m²"]].map(([n, u]) => (
                <div key={u}><p className="font-display text-[32px] leading-none">{n}</p><p className="text-sm text-stone">{u}</p></div>
              ))}
            </div>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${season ? "bg-green" : "bg-blue"}`} />
            <b>{season ? "Season rent, 3-month stays" : "For sale"}</b>
            {l.isSample && <span className="rounded bg-sand px-2 py-0.5 text-xs text-stone">Sample listing</span>}
          </p>

          {/* Fact tiles */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tiles.map((t) => (
              <div key={t.k} className="rounded-md bg-sky px-3 py-3">
                <p className="text-xs text-stone">{t.k}</p>
                <p className="text-sm font-semibold">{t.v}</p>
              </div>
            ))}
          </div>

          <section className="mt-10 border-t border-line pt-10">
            <h2 className="font-display text-[34px] leading-tight md:text-[40px]">What&apos;s special</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {l.tags.map((t) => <li key={t} className="tag tag-blue">{t}</li>)}
            </ul>
            <p className="mt-4 leading-relaxed text-ink/85">{l.summary}</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              {season
                ? "Booked as one stay of three months or more, for one family only. The house is inspected before you arrive and our concierge looks after everything while you are here."
                : "Shown by appointment with Felipe Reis, in person or by live video from anywhere in the world. Full documentation, floor plans and drone footage are sent on request."}
            </p>
          </section>

          {/* Drone video placeholder */}
          <section id="drone" className="mt-10 border-t border-line pt-10">
            <h2 className="font-display text-[34px] leading-tight md:text-[40px]">Aerial video and walkthrough</h2>
            <div className="relative mt-4 aspect-video overflow-hidden rounded-lg bg-ink">
              <SafeImage src={photos[0]} alt="" fill className="object-cover opacity-50" sizes="(min-width: 1024px) 800px, 100vw" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl text-ink">▶</span>
                <p className="mt-3 text-sm font-semibold">Drone video and narrated walkthrough</p>
                <p className="text-xs opacity-80">Filmed by our own drone team</p>
              </div>
            </div>
          </section>

          {season && (
            <section className="mt-10 border-t border-line pt-10">
              <h2 className="font-display text-[34px] leading-tight md:text-[40px]">Concierge included</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {seasonIncluded.map((s) => <li key={s} className="flex gap-2 text-sm"><span className="text-green-dark">✓</span>{s}</li>)}
              </ul>
            </section>
          )}

          <section className="mt-10 border-t border-line pt-10">
            <h2 className="font-display text-[34px] leading-tight md:text-[40px]">Facts &amp; features</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {groups.map((g) => (
                <div key={g.title}>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-stone">{g.title}</h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {g.rows.map(([k, v]) => (
                      <div key={String(k)} className="flex justify-between gap-3 border-b border-ink/5 pb-1.5">
                        <dt className="text-stone">{k}</dt><dd className="text-right font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {l.distances && (
            <section className="mt-10 border-t border-line pt-10">
              <h2 className="font-display text-[34px] leading-tight md:text-[40px]">Life around the house</h2>
              <p className="mt-1 text-sm text-stone">Minutes by car unless marked. Measured by our team.</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {l.distances.map((d) => (
                  <div key={d.label} className="border-t border-line py-3">
                    <p className="text-xs text-stone">{d.label}</p>
                    <p className="text-sm font-semibold">{d.value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10 border-t border-line pt-10">
            <h2 className="font-display text-[34px] leading-tight md:text-[40px]">Location</h2>
            <p className="mt-1 text-sm text-stone">Approximate location. The exact address is shared after your first conversation with Felipe.</p>
            <div className="mt-4 h-80 overflow-hidden rounded-md"><MiniMap listing={l} /></div>
          </section>

          {similar.length > 0 && (
            <section className="mt-10 border-t border-line pt-10">
              <h2 className="font-display text-[34px] leading-tight md:text-[40px]">{season ? "More season homes" : "More homes on the island"}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {similar.map((s) => <PropertyCard key={s.slug} l={s} />)}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:h-fit">
          <div className="flex items-center gap-3.5 rounded-lg border border-line bg-white p-5">
            <div className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue text-2xl text-sand">FR</div>
            <div>
              <p className="font-semibold">Felipe Reis</p>
              <p className="text-[13px] text-stone">Your agent · EN, PT</p>
              <a href={contact} className="text-[13px] font-medium text-blue hover:text-green-dark">WhatsApp →</a>
            </div>
          </div>
          <TourCard contact={contact} season={season} />
          <div className="rounded-lg bg-mist p-6">
            <p className="eyebrow mb-1.5">Included with this home</p>
            <p className="font-display mb-1.5 text-[26px] leading-tight">{season ? "Concierge for the whole stay" : "Six months of Concierge"}</p>
            <p className="mb-3 text-sm text-stone">Arrival, doctors, school, car and everything else, handled by our AI concierge and our team.</p>
            <Link href="/en/concierge" className="text-sm font-semibold hover:text-green-dark">How the concierge works →</Link>
          </div>
          <div className="rounded-lg border border-line p-5">
            <span className="tag">Recommended partner</span>
            <p className="mt-2 text-sm font-semibold">Moving from abroad?</p>
            <p className="text-[13px] text-stone">Our partner immigration lawyer guides residency step by step, in English.</p>
            <Link href="/en/guides/visa-and-residency" className="mt-2 inline-block text-[13px] font-semibold text-blue hover:text-green-dark">See the visa guide →</Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
