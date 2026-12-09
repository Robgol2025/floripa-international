import { cacheLife } from "next/cache";
import { homes, images } from "./images";
import type { Listing } from "./format";

export type { Listing } from "./format";
export { fmtBRL, fmtShort } from "./format";



// SAMPLE listings used until real ones are published in Supabase (mock-up data, not real properties).
const H = homes;
const d = (beach: string, airport: string, school: string, extra?: [string, string]) => [
  { label: "Beach", value: beach }, { label: "Airport (FLN)", value: airport }, { label: "International school", value: school },
  ...(extra ? [{ label: extra[0], value: extra[1] }] : []),
];

export const sampleListings: Listing[] = [
  { slug: "jurere-oceanfront-villa", title: "Oceanfront villa on the sand", street: "Av. dos Búzios", neighborhood: "Jurerê Internacional", homeType: "Villa", type: "sale", priceBRL: 12500000, beds: 5, baths: 6, areaM2: 620, lotM2: 900, yearBuilt: 2021, parking: 4, condoFeeBRL: 3800, iptuBRL: 42000, view: "Ocean", lat: -27.4405, lng: -48.4975, images: [H.villaPool, H.livingOpen, H.kitchen, H.bedroom, images.beachFromHill], tags: ["Beachfront", "Pool", "Gated", "Smart home"], badges: ["Drone video", "Exclusive"], daysListed: 4, distances: d("On the sand", "35 min", "25 min", ["Beach club", "3 min walk"]), summary: "Contemporary five-suite villa on the sand in Jurerê Internacional, with pool, gourmet terrace and private beach access.", isSample: true },
  { slug: "cacupe-bayfront-estate", title: "Bayfront estate with sunset deck", street: "Rod. Haroldo Soares Glavan", neighborhood: "Cacupé", homeType: "House", type: "sale", priceBRL: 11500000, beds: 6, baths: 7, areaM2: 780, lotM2: 2100, yearBuilt: 2019, parking: 6, iptuBRL: 38000, view: "Bay and sunset", lat: -27.545, lng: -48.525, images: [H.glassHouse, H.livingWarm, H.poolDeck, H.bedroom, images.harbor], tags: ["Waterfront", "Private pier", "Guest house"], badges: ["Drone video", "3D tour"], daysListed: 12, distances: d("Waterfront", "30 min", "20 min", ["Marina", "5 min"]), summary: "Six-suite estate on the North Bay with a private pier, guest house and the best sunset on the island.", isSample: true },
  { slug: "lagoa-waterfront-pier", title: "Lagoon-front house with private pier", street: "Rua Laurindo Januário da Silveira", neighborhood: "Lagoa da Conceição", homeType: "House", type: "sale", priceBRL: 9800000, beds: 5, baths: 5, areaM2: 540, lotM2: 1400, yearBuilt: 2018, parking: 4, iptuBRL: 21000, view: "Lagoon", lat: -27.6035, lng: -48.4705, images: [H.modernExterior, H.livingBright, H.kitchen, H.bathroom, images.boatsIsland], tags: ["Lagoon front", "Pier", "Kitesurf launch"], badges: ["Drone video", "Exclusive"], daysListed: 2, distances: d("10 min to Joaquina", "20 min", "25 min", ["Kite spot", "From the pier"]), summary: "Five suites facing the lagoon in Canto da Lagoa, private pier for boat and kite, sunsets over the water.", isSample: true },
  { slug: "praia-mole-ocean-view", title: "Ocean-view villa above Praia Mole", street: "Rod. Jornalista Manoel de Menezes", neighborhood: "Praia Mole", homeType: "Villa", type: "sale", priceBRL: 7900000, beds: 4, baths: 5, areaM2: 460, lotM2: 1200, yearBuilt: 2022, parking: 3, iptuBRL: 17000, view: "Ocean and lagoon", lat: -27.6, lng: -48.441, images: [H.exteriorDusk, H.livingOpen, H.poolDeck, H.bedroom, images.rock], tags: ["Ocean view", "Infinity pool", "Surf"], badges: ["Drone video", "New"], daysListed: 1, distances: d("5 min walk", "25 min", "25 min", ["Surf break", "Praia Mole, 5 min"]), summary: "New villa on the hill between Lagoa and Praia Mole, infinity pool facing the Atlantic and a five-minute walk to the surf.", isSample: true },
  { slug: "beira-mar-penthouse", title: "Duplex penthouse on Beira-Mar Norte", street: "Av. Jorn. Rubens de Arruda Ramos", neighborhood: "Beira-Mar Norte", homeType: "Penthouse", type: "sale", priceBRL: 8200000, beds: 4, baths: 5, areaM2: 450, yearBuilt: 2024, parking: 4, condoFeeBRL: 6500, iptuBRL: 24000, view: "North Bay", lat: -27.5845, lng: -48.5445, images: [images.cityAerial, H.livingSofa, H.kitchen, H.bedroom, images.bridge], tags: ["Bay view", "Rooftop pool", "Concierge building"], badges: ["3D tour"], daysListed: 21, distances: d("15 min", "15 min", "10 min", ["Restaurants", "Walking distance"]), summary: "Duplex penthouse facing the North Bay, private rooftop pool, walking distance to restaurants and the city.", isSample: true },
  { slug: "santo-antonio-bay-house", title: "Bayfront house in the Azorean village", street: "Rua XV de Novembro", neighborhood: "Santo Antônio de Lisboa", homeType: "House", type: "sale", priceBRL: 6900000, beds: 4, baths: 5, areaM2: 410, lotM2: 800, yearBuilt: 1890, parking: 2, iptuBRL: 12000, view: "Bay", lat: -27.5075, lng: -48.5205, images: [images.harbor, H.livingWarm, H.kitchen, H.bedroom, images.cityWater], tags: ["Waterfront", "Historic", "Restored 2023"], badges: ["Exclusive"], daysListed: 30, distances: d("Waterfront", "30 min", "20 min", ["Oyster restaurants", "2 min walk"]), summary: "Restored house on the bay in Santo Antônio de Lisboa, steps from oyster restaurants and the island's best sunsets.", isSample: true },
  { slug: "morro-das-pedras-cliff-house", title: "Cliffside house facing the Atlantic", street: "Rod. Francisco Thomaz dos Santos", neighborhood: "Morro das Pedras", homeType: "House", type: "sale", priceBRL: 5600000, beds: 4, baths: 4, areaM2: 390, lotM2: 1000, yearBuilt: 2020, parking: 3, iptuBRL: 11000, view: "Ocean", lat: -27.718, lng: -48.503, images: [H.whiteHouse, H.livingBright, H.poolDeck, H.bathroom, images.beachSwim], tags: ["Ocean view", "Pool", "Surf"], badges: ["Drone video"], daysListed: 9, distances: d("3 min walk", "20 min", "25 min", ["Surf break", "Morro das Pedras"]), summary: "Four-suite house on the rocks of Morro das Pedras, uninterrupted Atlantic view and a short walk to Campeche beach.", isSample: true },
  { slug: "lagoa-hillside-retreat", title: "Hillside retreat with lagoon view", street: "Servidão Retiro da Lagoa", neighborhood: "Lagoa da Conceição", homeType: "House", type: "sale", priceBRL: 4800000, beds: 4, baths: 4, areaM2: 380, lotM2: 950, yearBuilt: 2016, parking: 2, iptuBRL: 9000, view: "Lagoon", lat: -27.583, lng: -48.468, images: [images.boatsIsland, H.gardenHouse, H.livingSofa, H.bedroom, images.harbor], tags: ["Lagoon view", "Garden", "Native forest"], badges: ["Drone video"], daysListed: 15, distances: d("10 min", "20 min", "25 min"), summary: "Glass-and-wood house above Lagoa da Conceição, sunset views over the lagoon and a garden with native forest.", isSample: true },
  { slug: "campeche-beachfront-penthouse", title: "Beachfront penthouse in Campeche", street: "Av. Campeche", neighborhood: "Campeche", homeType: "Penthouse", type: "sale", priceBRL: 4200000, beds: 3, baths: 4, areaM2: 260, yearBuilt: 2023, parking: 3, condoFeeBRL: 2900, iptuBRL: 8000, view: "Ocean and Campeche Island", lat: -27.69, lng: -48.487, images: [H.livingOpen, images.beachSwim, H.kitchen, H.bedroom, H.bathroom], tags: ["Beachfront", "Private pool", "Gym"], badges: ["New"], daysListed: 6, distances: d("On the sand", "15 min", "20 min", ["Surf break", "In front"]), summary: "Three-suite penthouse on the sand in Campeche with private pool and a view of Campeche Island.", isSample: true },
  { slug: "rio-tavares-gated-family", title: "Family house in a gated community", street: "Rod. Dr. Antônio Luiz Moura Gonzaga", neighborhood: "Rio Tavares", homeType: "House", type: "sale", priceBRL: 2900000, beds: 4, baths: 4, areaM2: 320, lotM2: 600, yearBuilt: 2021, parking: 3, condoFeeBRL: 1500, iptuBRL: 6000, view: "Garden and hills", lat: -27.645, lng: -48.482, images: [H.suburbanHouse, H.livingBright, H.kitchen, H.bedroom, H.poolDeck], tags: ["Gated", "24h security", "Pool"], badges: ["3D tour"], daysListed: 18, distances: d("8 min", "12 min", "10 min"), summary: "Four-bedroom house in a gated community between Lagoa and Campeche, close to schools and the airport.", isSample: true },
  { slug: "praia-mole-season-villa", title: "Villa above Praia Mole, 3-month stay", street: "Praia Mole", neighborhood: "Praia Mole", homeType: "Villa", type: "season", priceBRL: 85000, priceUnit: "month", minStay: "3 months", beds: 5, baths: 5, areaM2: 480, view: "Ocean", lat: -27.6035, lng: -48.4385, images: [H.villaPool, H.livingOpen, H.bedroom, H.bathroom, images.hero], tags: ["Ocean view", "Pool", "Chef on request", "Concierge included"], badges: ["Concierge included", "Drone video"], daysListed: 3, distances: d("5 min walk", "25 min", "25 min"), summary: "Season home for families between Lagoa and Praia Mole, with ocean view, pool, weekly cleaning and our concierge.", isSample: true },
  { slug: "lagoa-season-pier-house", title: "Lagoon house with pier, 3-month stay", street: "Canto da Lagoa", neighborhood: "Lagoa da Conceição", homeType: "House", type: "season", priceBRL: 60000, priceUnit: "month", minStay: "3 months", beds: 4, baths: 4, areaM2: 400, view: "Lagoon", lat: -27.598, lng: -48.474, images: [H.glassHouse, H.livingWarm, H.kitchen, H.bedroom, images.boatsIsland], tags: ["Lagoon front", "Pier", "Boat on request", "Concierge included"], badges: ["Concierge included"], daysListed: 7, distances: d("10 min", "20 min", "25 min"), summary: "Lagoon-front house with private pier, kayaks and paddle boards, concierge and cleaning included.", isSample: true },
  { slug: "campeche-summer-house", title: "Summer house steps from the sand", street: "Novo Campeche", neighborhood: "Novo Campeche", homeType: "House", type: "season", priceBRL: 38000, priceUnit: "month", minStay: "3 months", beds: 4, baths: 3, areaM2: 290, view: "Garden", lat: -27.6745, lng: -48.4815, images: [images.beachSwim, H.gardenHouse, H.livingSofa, H.bedroom, images.rock], tags: ["Walk to beach", "Pool", "Concierge included"], badges: ["Concierge included"], daysListed: 11, distances: d("2 min walk", "15 min", "20 min"), summary: "Four-bedroom house in Novo Campeche, a two-minute walk to the beach, with hotel-grade linen and cleaning.", isSample: true },
  { slug: "matadeiro-surf-house", title: "Surf house by Matadeiro beach", street: "Matadeiro", neighborhood: "Armação", homeType: "House", type: "season", priceBRL: 28000, priceUnit: "month", minStay: "3 months", beds: 3, baths: 3, areaM2: 220, view: "Ocean and forest", lat: -27.757, lng: -48.501, images: [H.whiteHouse, H.livingBright, H.bedroom, H.bathroom, images.beachFromHill], tags: ["Surf", "Trail to Lagoinha do Leste", "Concierge included"], badges: ["Concierge included", "Drone video"], daysListed: 5, distances: d("3 min walk", "25 min", "30 min", ["Surf break", "Matadeiro"]), summary: "Three-bedroom house between Armação and Matadeiro, surf at the door and the trail to Lagoinha do Leste nearby.", isSample: true },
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

