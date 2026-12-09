"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { useRouter } from "next/navigation";
import { fmtShort, unitShort, type Listing } from "@/lib/format";

export default function PropertyMap({
  listings, activeSlug, onHover, height = "100%", zoom = 11, center, rounded = true,
}: {
  listings: Listing[]; activeSlug?: string | null; onHover?: (slug: string | null) => void;
  height?: string; zoom?: number; center?: [number, number]; rounded?: boolean;
}) {
  const router = useRouter();
  return (
    <MapContainer center={center ?? [-27.58, -48.49]} zoom={zoom} scrollWheelZoom style={{ height, width: "100%" }} className={rounded ? "rounded-3xl" : ""}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {listings.map((l) => {
        const active = l.slug === activeSlug;
        const icon = L.divIcon({
          className: "",
          iconSize: [0, 0],
          html: `<div style="display:inline-block;transform:translate(-50%,-100%) scale(${active ? 1.12 : 1});transition:transform .15s;white-space:nowrap;padding:3px 8px;border-radius:6px;font:600 12px Montserrat,system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.3);background:${active ? "#0A2E4F" : "#0F4C81"};color:#fff;position:relative">${fmtShort(l.priceBRL)}${l.priceUnit ? "/" + unitShort(l.priceUnit) : ""}<span style="position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:${active ? "#0A2E4F" : "#0F4C81"}"></span></div>`,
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
