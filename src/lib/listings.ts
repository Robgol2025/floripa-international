// SAMPLE listings for layout only. Replaced by real listings from the CMS.
export type Listing = {
  slug: string;
  title: string;
  neighborhood: string;
  type: "sale" | "season";
  priceBRL: number;
  priceUnit?: string;
  beds: number;
  areaM2: number;
  image: string;
  tags: string[];
};

import { images } from "./images";

export const sampleListings: Listing[] = [
  { slug: "jurere-oceanfront-villa", title: "Oceanfront villa", neighborhood: "Jurerê Internacional", type: "sale", priceBRL: 12500000, beds: 5, areaM2: 620, image: images.beachFromHill, tags: ["Beachfront", "Pool"] },
  { slug: "lagoa-hillside-retreat", title: "Hillside retreat with lagoon view", neighborhood: "Lagoa da Conceição", type: "sale", priceBRL: 4800000, beds: 4, areaM2: 380, image: images.boatsIsland, tags: ["Lagoon view", "Garden"] },
  { slug: "campeche-summer-house", title: "Summer house steps from the sand", neighborhood: "Novo Campeche", type: "season", priceBRL: 3200, priceUnit: "night", beds: 4, areaM2: 290, image: images.beachSwim, tags: ["Season", "Walk to beach"] },
];

export const fmtBRL = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(n);
