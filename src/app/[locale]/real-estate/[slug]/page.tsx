import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MiniMap from "@/components/MiniMap";
import { fmtBRL, getListing, getListings } from "@/lib/listings";

export async function generateStaticParams() {
  return (await getListings()).map((l) => ({ locale: "en", slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const l = await getListing((await params).slug);
  return l ? { title: `${l.title} · ${l.neighborhood}`, description: l.summary } : {};
}

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP ?? "";

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = await getListing((await params).slug);
  if (!l) notFound();
  const msg = encodeURIComponent(`Hi! I'm interested in "${l.title}" (${l.neighborhood}) on Floripa International.`);
  const contact = whatsapp ? `https://wa.me/${whatsapp}?text=${msg}` : "/en/concierge";
  const usd = l.priceBRL / 5.5; // approximate, replaced by live exchange rate later

  return (
    <article className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      <Link href="/en/real-estate" className="text-sm text-stone hover:text-ink">← All homes</Link>
      <div className="mt-6 grid gap-3 md:grid-cols-[2fr_1fr]">
        <div className="relative h-[28rem] overflow-hidden rounded-3xl">
          <Image src={l.images[0]} alt={l.title} fill priority className="object-cover" sizes="(min-width: 768px) 66vw, 100vw" />
        </div>
        <div className="grid gap-3">
          {(l.images.slice(1, 3).length ? l.images.slice(1, 3) : [l.images[0]]).map((src, i) => (
            <div key={i} className="relative h-[13.75rem] overflow-hidden rounded-3xl">
              <Image src={src} alt="" fill className="object-cover" sizes="33vw" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-12 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone">
            {l.neighborhood} · {l.type === "sale" ? "For sale" : "Seasonal rental"}{l.isSample ? " · Sample listing" : ""}
          </p>
          <h1 className="mt-2 font-display text-5xl">{l.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{l.summary}</p>
          <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-ink/10 py-6">
            <div><dt className="text-xs uppercase tracking-widest text-stone">Bedrooms</dt><dd className="font-display text-3xl">{l.beds}</dd></div>
            <div><dt className="text-xs uppercase tracking-widest text-stone">Bathrooms</dt><dd className="font-display text-3xl">{l.baths}</dd></div>
            <div><dt className="text-xs uppercase tracking-widest text-stone">Area</dt><dd className="font-display text-3xl">{l.areaM2} m²</dd></div>
          </dl>
          {l.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {l.tags.map((t) => <li key={t} className="rounded-full bg-white px-4 py-2 text-sm">{t}</li>)}
            </ul>
          )}
          <div className="mt-10 h-80"><MiniMap listing={l} /></div>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-8 shadow-sm md:sticky md:top-6">
          <p className="font-display text-4xl">{fmtBRL(l.priceBRL)}{l.priceUnit ? <span className="text-lg text-stone"> / {l.priceUnit}</span> : null}</p>
          <p className="mt-1 text-sm text-stone">≈ US$ {Math.round(usd).toLocaleString("en-US")}{l.priceUnit ? ` / ${l.priceUnit}` : ""}</p>
          <a href={contact} className="mt-8 block rounded-full bg-lagoon px-6 py-3 text-center text-sm font-medium text-white hover:bg-ink">
            {l.type === "sale" ? "Schedule a visit" : "Check availability"}
          </a>
          <a href={contact} className="mt-3 block rounded-full border border-ink/20 px-6 py-3 text-center text-sm hover:bg-sand">
            Request a live video tour
          </a>
          <p className="mt-6 text-xs text-stone">Listed by Felipe Reis, Floripa International. We reply within hours, in English or Spanish.</p>
        </aside>
      </div>
    </article>
  );
}
