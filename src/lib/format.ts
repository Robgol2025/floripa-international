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
  // Mock-up fields (not in the database yet).
  homeType?: "House" | "Villa" | "Penthouse" | "Apartment" | "Land";
  street?: string;
  lotM2?: number;
  yearBuilt?: number;
  parking?: number;
  condoFeeBRL?: number;
  iptuBRL?: number;
  view?: string;
  badges?: string[];
  daysListed?: number;
  minStay?: string;
  distances?: { label: string; value: string }[];
  description?: string[];
};

export const fmtBRL = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(n);

export const fmtShort = (n: number) =>
  n >= 1_000_000 ? `R$ ${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M` : n >= 1000 ? `R$ ${(n / 1000).toFixed(0)}k` : `R$ ${n}`;

// Approximate rate for the mock-up; replaced by a live rate later.
export const BRL_PER_USD = 5.5;
export const fmtUSD = (brl: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(brl / BRL_PER_USD);

export const unitShort = (u?: string | null) => (u === "month" ? "mo" : u === "night" ? "night" : u ?? "");
