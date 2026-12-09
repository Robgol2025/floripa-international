import { cacheLife } from "next/cache";
import { images } from "./images";
import type { Listing } from "./format";

export type { Listing } from "./format";
export { fmtBRL, fmtShort } from "./format";



// SAMPLE listings used until real ones are published in Supabase.
export const sampleListings: Listing[] = [
  { slug: "jurere-oceanfront-villa", title: "Oceanfront villa", summary: "Contemporary five-suite villa on the sand in Jurerê Internacional, with pool, gourmet terrace and private beach access.", neighborhood: "Jurerê Internacional", type: "sale", priceBRL: 12500000, beds: 5, baths: 6, areaM2: 620, lat: -27.4405, lng: -48.4975, images: [images.beachFromHill, images.beachSwim], tags: ["Beachfront", "Pool", "Gated"], isSample: true },
  { slug: "lagoa-hillside-retreat", title: "Hillside retreat with lagoon view", summary: "Glass-and-wood house above Lagoa da Conceição, sunset views over the lagoon and a garden with native forest.", neighborhood: "Lagoa da Conceição", type: "sale", priceBRL: 4800000, beds: 4, baths: 4, areaM2: 380, lat: -27.5905, lng: -48.4745, images: [images.boatsIsland, images.harbor], tags: ["Lagoon view", "Garden"], isSample: true },
  { slug: "campeche-summer-house", title: "Summer house steps from the sand", summary: "Four-bedroom house in Novo Campeche, a two-minute walk to the beach, with hotel-grade linen and cleaning.", neighborhood: "Novo Campeche", type: "season", priceBRL: 3200, priceUnit: "night", beds: 4, baths: 3, areaM2: 290, lat: -27.6745, lng: -48.4815, images: [images.beachSwim, images.rock], tags: ["Walk to beach", "Pool"], isSample: true },
  { slug: "santo-antonio-bay-house", title: "Bayfront house in the Azorean village", summary: "Restored house on the bay in Santo Antônio de Lisboa, steps from oyster restaurants and the island's best sunsets.", neighborhood: "Santo Antônio de Lisboa", type: "sale", priceBRL: 6900000, beds: 4, baths: 5, areaM2: 410, lat: -27.5075, lng: -48.5205, images: [images.harbor, images.cityWater], tags: ["Waterfront", "Historic"], isSample: true },
  { slug: "beira-mar-penthouse", title: "Penthouse on Beira-Mar Norte", summary: "Duplex penthouse facing the North Bay, private rooftop pool, walking distance to restaurants and the city.", neighborhood: "Beira-Mar Norte", type: "sale", priceBRL: 8200000, beds: 4, baths: 5, areaM2: 450, lat: -27.5845, lng: -48.5445, images: [images.cityAerial, images.bridge], tags: ["Bay view", "Rooftop pool"], isSample: true },
  { slug: "praia-mole-season-villa", title: "Villa above Praia Mole", summary: "Season rental for families and groups between Lagoa and Praia Mole, with ocean view, pool and chef on request.", neighborhood: "Praia Mole", type: "season", priceBRL: 5500, priceUnit: "night", beds: 5, baths: 5, areaM2: 480, lat: -27.6035, lng: -48.4385, images: [images.hero, images.rock], tags: ["Ocean view", "Pool", "Chef on request"], isSample: true },
];

type Row = {
  slug: string; title: string; summary: string | null; neighborhood: string | null; listing_type: "sale" | "season";
  price_brl: number; price_unit: string | null; bedrooms: number | null; bathrooms: number | null; area_m2: number | null;
  lat: number | null; lng: number | null; images: string[] | null; features: string[] | null; is_sample: boolean;
};

const fromRow = (r: Row): Listing => ({
  slug: r.slug, title: r.title, summary: r.summary ?? "", neighborhood: r.neighborhood ?? "", type: r.listing_type,
  priceBRL: Number(r.price_brl), priceUnit: r.price_unit, beds: r.bedrooms ?? 0, baths: r.bathrooms ?? 0, areaM2: r.area_m2 ?? 0,
  lat: r.lat ?? -27.6, lng: r.lng ?? -48.5, images: r.images?.length ? r.images : [images.hero], tags: r.features ?? [], isSample: r.is_sample,
});

export async function getListings(): Promise<Listing[]> {
  "use cache";
  cacheLife("minutes");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return sampleListings;
  try {
    const res = await fetch(`${url}/rest/v1/properties?published=eq.true&order=featured.desc,created_at.desc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) return sampleListings;
    const rows: Row[] = await res.json();
    return rows.length ? rows.map(fromRow) : sampleListings;
  } catch {
    return sampleListings;
  }
}

export async function getListing(slug: string) {
  return (await getListings()).find((l) => l.slug === slug) ?? null;
}

