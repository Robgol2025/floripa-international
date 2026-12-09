// Client-safe types and formatters for listings.
export type Listing = {
  slug: string;
  title: string;
  summary: string;
  neighborhood: string;
  type: "sale" | "season";
  priceBRL: number;
  priceUnit?: string | null;
  beds: number;
  baths: number;
  areaM2: number;
  lat: number;
  lng: number;
  images: string[];
  tags: string[];
  isSample: boolean;
};

export const fmtBRL = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(n);

export const fmtShort = (n: number) =>
  n >= 1_000_000 ? `R$ ${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M` : n >= 1000 ? `R$ ${(n / 1000).toFixed(0)}k` : `R$ ${n}`;
