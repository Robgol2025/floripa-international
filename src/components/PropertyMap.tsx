"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { useRouter } from "next/navigation";
import { fmtShort, type Listing } from "@/lib/format";

export default function PropertyMap({
  listings, activeSlug, onHover, height = "100%", zoom = 11, center,
}: {
  listings: Listing[]; activeSlug?: string | null; onHover?: (slug: string | null) => void;
  height?: string; zoom?: number; center?: [number, number];
}) {
  const router = useRouter();
  return (
    <MapContainer center={center ?? [-27.58, -48.49]} zoom={zoom} scrollWheelZoom style={{ height, width: "100%" }} className="rounded-3xl">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {listings.map((l) => {
        const active = l.slug === activeSlug;
        const icon = L.divIcon({
          className: "",
          html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;padding:4px 10px;border-radius:999px;font:600 12px Inter,system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.2);background:${active ? "#0f5c63" : "#fff"};color:${active ? "#fff" : "#14181c"}">${fmtShort(l.priceBRL)}${l.priceUnit ? "/" + l.priceUnit.slice(0, 2) : ""}</div>`,
        });
        return (
          <Marker
            key={l.slug}
            position={[l.lat, l.lng]}
            icon={icon}
            zIndexOffset={active ? 1000 : 0}
            eventHandlers={{
              click: () => router.push(`/en/real-estate/${l.slug}`),
              mouseover: () => onHover?.(l.slug),
              mouseout: () => onHover?.(null),
            }}
          />
        );
      })}
    </MapContainer>
  );
}
