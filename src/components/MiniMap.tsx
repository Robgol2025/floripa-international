"use client";

import dynamic from "next/dynamic";
import type { Listing } from "@/lib/format";

const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-lagoon-light" />,
});

export default function MiniMap({ listing }: { listing: Listing }) {
  return <PropertyMap listings={[listing]} activeSlug={listing.slug} center={[listing.lat, listing.lng]} zoom={13} />;
}
