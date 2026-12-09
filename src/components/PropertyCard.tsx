"use client";

import Link from "next/link";
import { useState } from "react";
import SafeImage from "./SafeImage";
import { fmtBRL, fmtUSD, unitShort, type Listing } from "@/lib/format";

export function factsLine(l: Listing) {
  const kind = `${l.homeType ?? "Home"} ${l.type === "sale" ? "for sale" : "for season rent"}`;
  return { facts: [`${l.beds} bds`, `${l.baths} ba`, `${l.areaM2.toLocaleString("en-US")} m²`], kind };
}

export default function PropertyCard({ l, active = false }: { l: Listing; active?: boolean }) {
  const [saved, setSaved] = useState(false);
  const { facts, kind } = factsLine(l);
  const badge = l.badges?.[0] ?? (l.daysListed !== undefined && l.daysListed <= 3 ? "New" : null);
  return (
    <div className={`group relative overflow-hidden rounded-xl bg-white shadow-[0_1px_4px_rgba(0,0,0,.12)] transition hover:shadow-[0_4px_16px_rgba(0,0,0,.18)] ${active ? "ring-2 ring-lagoon" : ""}`}>
      <Link href={`/en/real-estate/${l.slug}`} className="block">
        <div className="relative aspect-[16/10] bg-lagoon-light">
          <SafeImage src={l.images[0]} alt={l.title} fill className="object-cover" sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 100vw" />
          {badge && <span className="absolute left-3 top-3 rounded bg-white/95 px-2 py-1 text-[11px] font-semibold text-ink shadow-sm">{badge}</span>}
          {l.isSample && <span className="absolute bottom-3 left-3 rounded bg-ink/70 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white">Sample</span>}
          <span className="absolute bottom-3 right-3 rounded bg-ink/70 px-2 py-0.5 text-[11px] text-white">1/{l.images.length}</span>
        </div>
        <div className="px-3 pb-3 pt-2">
          <p className="text-[22px] font-bold leading-tight tracking-tight">
            {fmtBRL(l.priceBRL)}
            {l.priceUnit && <span className="text-sm font-semibold">/{unitShort(l.priceUnit)}</span>}
          </p>
          <p className="text-xs text-stone">≈ {fmtUSD(l.priceBRL)}{l.priceUnit ? `/${unitShort(l.priceUnit)}` : ""}</p>
          <p className="mt-1 text-sm">
            {facts.map((f, i) => (
              <span key={f}>{i > 0 && <span className="mx-1 text-stone">|</span>}<b className="font-semibold">{f.split(" ")[0]}</b> {f.split(" ").slice(1).join(" ")}</span>
            ))}
            <span className="text-stone"> - {kind}</span>
          </p>
          <p className="truncate text-sm text-ink/80">{l.street ? `${l.street}, ` : ""}{l.neighborhood}, Florianópolis</p>
          <p className="mt-1 text-[10px] uppercase tracking-wider text-stone">Floripa International · Felipe Reis</p>
        </div>
      </Link>
      <button
        aria-label={saved ? "Remove from saved homes" : "Save home"}
        onClick={() => setSaved(!saved)}
        className="absolute right-2 top-2 rounded-full p-2 text-white drop-shadow hover:scale-110"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill={saved ? "#e0245e" : "rgba(0,0,0,.25)"} stroke="white" strokeWidth="1.8">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.5.7-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      </button>
    </div>
  );
}
