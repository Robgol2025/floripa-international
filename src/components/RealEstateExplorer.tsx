"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import type { Listing } from "@/lib/format";

const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-lagoon-light" />,
});

const priceSteps = [0, 2_000_000, 5_000_000, 10_000_000];

export default function RealEstateExplorer({ listings }: { listings: Listing[] }) {
  const [type, setType] = useState<"all" | "sale" | "season">("all");
  const [minBeds, setMinBeds] = useState(0);
  const [minPrice, setMinPrice] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "map">("list");

  const filtered = useMemo(
    () => listings.filter((l) =>
      (type === "all" || l.type === type) && l.beds >= minBeds && (l.type === "season" || l.priceBRL >= minPrice)),
    [listings, type, minBeds, minPrice],
  );

  const pill = (on: boolean) => `rounded-full px-4 py-2 text-sm ${on ? "bg-ink text-white" : "bg-white text-ink hover:bg-lagoon-light"}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {(["all", "sale", "season"] as const).map((t) => (
          <button key={t} onClick={() => setType(t)} className={pill(type === t)}>
            {t === "all" ? "All" : t === "sale" ? "For sale" : "Seasonal rentals"}
          </button>
        ))}
        <select value={minBeds} onChange={(e) => setMinBeds(Number(e.target.value))} className="rounded-full bg-white px-4 py-2 text-sm" aria-label="Bedrooms">
          {[0, 2, 3, 4, 5].map((b) => <option key={b} value={b}>{b === 0 ? "Any bedrooms" : `${b}+ bedrooms`}</option>)}
        </select>
        <select value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="rounded-full bg-white px-4 py-2 text-sm" aria-label="Price">
          {priceSteps.map((p) => <option key={p} value={p}>{p === 0 ? "Any price" : `From R$ ${p / 1_000_000}M`}</option>)}
        </select>
        <span className="ml-auto text-sm text-stone">{filtered.length} homes</span>
        <button onClick={() => setView(view === "list" ? "map" : "list")} className={`${pill(false)} lg:hidden`}>
          {view === "list" ? "Show map" : "Show list"}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className={`grid content-start gap-6 sm:grid-cols-2 ${view === "map" ? "hidden lg:grid" : ""}`}>
          {filtered.map((l) => (
            <div key={l.slug} onMouseEnter={() => setHover(l.slug)} onMouseLeave={() => setHover(null)}>
              <PropertyCard l={l} active={hover === l.slug} />
            </div>
          ))}
          {filtered.length === 0 && <p className="text-stone">No homes match these filters yet.</p>}
        </div>
        <div className={`h-[70vh] lg:sticky lg:top-6 ${view === "list" ? "hidden lg:block" : ""}`}>
          <PropertyMap listings={filtered} activeSlug={hover} onHover={setHover} />
        </div>
      </div>
    </div>
  );
}
