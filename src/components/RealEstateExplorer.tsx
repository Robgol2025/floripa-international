"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import PropertyCard from "./PropertyCard";
import type { Listing } from "@/lib/format";

const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-lagoon-light" />,
});

type Mode = "sale" | "season";
const salePrices = [0, 2_000_000, 3_000_000, 5_000_000, 8_000_000, 10_000_000];
const seasonPrices = [0, 25_000, 40_000, 60_000, 80_000];
const homeTypes = ["House", "Villa", "Penthouse", "Apartment", "Land"] as const;
const sorts = ["Homes for you", "Price (high to low)", "Price (low to high)", "Newest", "Bedrooms", "Square meters"] as const;

function Dropdown({ label, active, children }: { label: string; active?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold ${active ? "border-lagoon bg-lagoon-light text-lagoon" : "border-ink/25 bg-white hover:border-ink/60"}`}
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 12 12" className={open ? "rotate-180" : ""}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </button>
      {open && <div className="absolute left-0 top-12 z-[1000] w-72 rounded-xl border border-ink/10 bg-white p-4 shadow-xl">{children}</div>}
    </div>
  );
}

const chip = (on: boolean) =>
  `flex-1 rounded-lg border px-3 py-2 text-sm font-semibold ${on ? "border-lagoon bg-lagoon text-white" : "border-ink/20 bg-white hover:border-ink/50"}`;

export default function RealEstateExplorer({ listings }: { listings: Listing[] }) {
  const [mode, setMode] = useState<Mode>("sale");
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [minBeds, setMinBeds] = useState(0);
  const [minBaths, setMinBaths] = useState(0);
  const [types, setTypes] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [sort, setSort] = useState<(typeof sorts)[number]>("Homes for you");
  const [hover, setHover] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const [saved, setSaved] = useState(false);

  const extraOptions = ["Ocean view", "Lagoon", "Beachfront", "Pool", "Gated", "Drone video", "3D tour", "Concierge included"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = listings.filter((l) => {
      const text = [l.title, l.neighborhood, l.street, l.view, ...l.tags, ...(l.badges ?? [])].join(" ").toLowerCase();
      return l.type === mode
        && (!q || text.includes(q))
        && l.priceBRL >= minPrice
        && l.beds >= minBeds && l.baths >= minBaths
        && (types.length === 0 || types.includes(l.homeType ?? ""))
        && extras.every((e) => text.includes(e.toLowerCase()));
    });
    const by: Record<string, (a: Listing, b: Listing) => number> = {
      "Price (high to low)": (a, b) => b.priceBRL - a.priceBRL,
      "Price (low to high)": (a, b) => a.priceBRL - b.priceBRL,
      Newest: (a, b) => (a.daysListed ?? 99) - (b.daysListed ?? 99),
      Bedrooms: (a, b) => b.beds - a.beds,
      "Square meters": (a, b) => b.areaM2 - a.areaM2,
    };
    return by[sort] ? [...out].sort(by[sort]) : out;
  }, [listings, mode, query, minPrice, minBeds, minBaths, types, extras, sort]);

  const prices = mode === "sale" ? salePrices : seasonPrices;
  const priceLabel = (p: number) => (mode === "sale" ? `R$ ${p / 1_000_000}M+` : `R$ ${p / 1000}k+/mo`);
  const toggle = (arr: string[], v: string, set: (a: string[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setMinPrice(0); setMinBeds(0); setMinBaths(0); setTypes([]); setExtras([]); setQuery(""); };

  return (
    <div className="flex h-[calc(100dvh-77px)] flex-col">
      {/* Search and filter bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 bg-white px-4 py-3">
        <label className="relative w-full sm:w-80">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Neighborhood, beach or feature"
            className="w-full rounded-lg border border-ink/25 px-4 py-2 pr-10 text-sm outline-none focus:border-lagoon"
          />
          <svg className="absolute right-3 top-2.5 text-stone" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        </label>

        <Dropdown label={mode === "sale" ? "For sale" : "Season rent"} active>
          <div className="space-y-2 text-sm">
            {(["sale", "season"] as const).map((m) => (
              <label key={m} className="flex items-center gap-2">
                <input type="radio" checked={mode === m} onChange={() => { setMode(m); setMinPrice(0); }} />
                {m === "sale" ? "For sale" : "Season rent (3 months, concierge included)"}
              </label>
            ))}
          </div>
        </Dropdown>

        <Dropdown label={minPrice ? priceLabel(minPrice) : "Price"} active={minPrice > 0}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone">Minimum price</p>
          <div className="grid grid-cols-2 gap-2">
            {prices.map((p) => (
              <button key={p} onClick={() => setMinPrice(p)} className={chip(minPrice === p)}>{p === 0 ? "Any" : priceLabel(p)}</button>
            ))}
          </div>
        </Dropdown>

        <Dropdown label={minBeds || minBaths ? `${minBeds}+ bd, ${minBaths}+ ba` : "Beds & baths"} active={minBeds > 0 || minBaths > 0}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone">Bedrooms</p>
          <div className="flex gap-1">{[0, 2, 3, 4, 5].map((b) => <button key={b} onClick={() => setMinBeds(b)} className={chip(minBeds === b)}>{b ? `${b}+` : "Any"}</button>)}</div>
          <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-stone">Bathrooms</p>
          <div className="flex gap-1">{[0, 2, 3, 4, 5].map((b) => <button key={b} onClick={() => setMinBaths(b)} className={chip(minBaths === b)}>{b ? `${b}+` : "Any"}</button>)}</div>
        </Dropdown>

        <Dropdown label={types.length ? `Home type (${types.length})` : "Home type"} active={types.length > 0}>
          <div className="space-y-2 text-sm">
            {homeTypes.map((t) => (
              <label key={t} className="flex items-center gap-2">
                <input type="checkbox" checked={types.includes(t)} onChange={() => toggle(types, t, setTypes)} /> {t}
              </label>
            ))}
          </div>
        </Dropdown>

        <Dropdown label={extras.length ? `More (${extras.length})` : "More"} active={extras.length > 0}>
          <div className="space-y-2 text-sm">
            {extraOptions.map((t) => (
              <label key={t} className="flex items-center gap-2">
                <input type="checkbox" checked={extras.includes(t)} onChange={() => toggle(extras, t, setExtras)} /> {t}
              </label>
            ))}
          </div>
          <button onClick={reset} className="mt-4 text-sm font-semibold text-lagoon hover:underline">Reset all filters</button>
        </Dropdown>

        <button
          onClick={() => setSaved(true)}
          className="rounded-lg bg-lagoon px-4 py-2 text-sm font-semibold text-white hover:bg-ink"
        >
          {saved ? "Search saved ✓" : "Save search"}
        </button>
        <button onClick={() => setView(view === "list" ? "map" : "list")} className="ml-auto rounded-lg border border-ink/25 px-4 py-2 text-sm font-semibold lg:hidden">
          {view === "list" ? "Map" : "List"}
        </button>
      </div>

      {/* Map + results */}
      <div className="flex min-h-0 flex-1">
        <div className={`relative min-w-0 flex-1 ${view === "list" ? "hidden lg:block" : ""}`}>
          <PropertyMap listings={filtered} activeSlug={hover} onHover={setHover} rounded={false} />
          <div className="pointer-events-none absolute left-1/2 top-3 z-[500] -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold shadow">
            {filtered.length} of {listings.filter((l) => l.type === mode).length} homes
          </div>
        </div>

        <div className={`w-full overflow-y-auto bg-white px-4 pb-10 lg:w-[620px] xl:w-[760px] ${view === "map" ? "hidden lg:block" : ""}`}>
          <h1 className="mt-4 text-xl font-bold">
            Florianópolis {mode === "sale" ? "Real Estate & Homes For Sale" : "Season Rentals, 3-Month Stays"}
          </h1>
          <div className="mt-1 flex items-center justify-between text-sm">
            <span className="font-semibold">{filtered.length} results</span>
            <label className="flex items-center gap-1">
              <span className="text-stone">Sort:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as (typeof sorts)[number])} className="bg-transparent font-semibold text-lagoon outline-none">
                {sorts.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          {mode === "season" && (
            <p className="mt-3 rounded-lg bg-lagoon-light px-4 py-3 text-sm text-ink/80">
              Every season home includes our concierge: airport pickup, weekly cleaning, a bilingual contact on WhatsApp and help with schools, doctors and paperwork.
            </p>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {filtered.map((l, i) => (
              <div key={l.slug} onMouseEnter={() => setHover(l.slug)} onMouseLeave={() => setHover(null)} className="contents">
                <PropertyCard l={l} active={hover === l.slug} />
                {i === 3 && (
                  <div className="flex flex-col justify-between rounded-xl border border-ink/10 bg-sand p-5 sm:col-span-2">
                    <p className="text-[10px] uppercase tracking-widest text-stone">Sponsored</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-display text-2xl">Arriving by private jet?</p>
                        <p className="text-sm text-stone">FBO handling, helicopter transfer and a driver waiting at Hercílio Luz airport.</p>
                      </div>
                      <Link href="/en/concierge" className="rounded-lg border border-ink/30 px-4 py-2 text-sm font-semibold hover:bg-white">Learn more</Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="mt-10 text-center">
              <p className="font-semibold">No exact matches</p>
              <p className="mt-1 text-sm text-stone">Try removing some filters, or ask Felipe for off-market homes.</p>
              <button onClick={reset} className="mt-4 rounded-lg border border-ink/25 px-4 py-2 text-sm font-semibold">Reset filters</button>
            </div>
          )}

          <div className="mt-8 rounded-xl border border-ink/10 p-5">
            <p className="font-semibold">Looking for something off-market?</p>
            <p className="mt-1 text-sm text-stone">Many of the island&apos;s best homes are never listed. Tell us what you want and Felipe will send a private selection with drone video.</p>
            <Link href="/en/concierge" className="mt-3 inline-block rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white">Request a private search</Link>
          </div>
          <p className="mt-6 text-xs text-stone">Sample listings for demonstration. Prices in Brazilian reais; US dollar values are approximate.</p>
        </div>
      </div>
    </div>
  );
}
