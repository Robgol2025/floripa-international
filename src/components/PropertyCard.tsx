import Image from "next/image";
import Link from "next/link";
import { fmtBRL, type Listing } from "@/lib/format";

export default function PropertyCard({ l, active = false }: { l: Listing; active?: boolean }) {
  return (
    <Link href={`/en/real-estate/${l.slug}`} className={`block overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-lg ${active ? "ring-2 ring-lagoon" : ""}`}>
      <div className="relative h-56">
        <Image src={l.images[0]} alt={l.title} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 100vw" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs">
          {l.type === "sale" ? "For sale" : "Seasonal rental"}{l.isSample ? " · Sample" : ""}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-stone">{l.neighborhood}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight">{l.title}</h3>
        <p className="mt-2 text-lg">
          {fmtBRL(l.priceBRL)}{l.priceUnit ? <span className="text-sm text-stone"> / {l.priceUnit}</span> : null}
        </p>
        <p className="mt-1 text-sm text-stone">{l.beds} bd · {l.baths} ba · {l.areaM2} m²</p>
      </div>
    </Link>
  );
}
