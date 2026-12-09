import { cacheLife } from "next/cache";

// Live conditions from Open-Meteo (forecast + marine). Cached for 30 minutes.
export type Spot = { name: string; lat: number; lon: number; kind: "surf" | "kite" };

export const spots: Spot[] = [
  { name: "Joaquina", lat: -27.629, lon: -48.448, kind: "surf" },
  { name: "Campeche", lat: -27.69, lon: -48.475, kind: "surf" },
  { name: "Lagoa da Conceição", lat: -27.6, lon: -48.46, kind: "kite" },
];

export type FloripaNow = {
  airTemp: number | null;
  weatherCode: number | null;
  windKmh: number | null;
  windDir: number | null;
  uv: number | null;
  sunset: string | null;
  waveHeight: number | null;
  wavePeriod: number | null;
  seaTemp: number | null;
};

async function getJson(url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getFloripaNow(): Promise<FloripaNow> {
  "use cache";
  cacheLife({ revalidate: 1800 });
  const lat = -27.629, lon = -48.448; // Joaquina, east coast
  const [wx, sea] = await Promise.all([
    getJson(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,uv_index&daily=sunset&timezone=America%2FSao_Paulo&forecast_days=1`,
    ),
    getJson(
      `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,wave_period,sea_surface_temperature&timezone=America%2FSao_Paulo`,
    ),
  ]);
  return {
    airTemp: wx?.current?.temperature_2m ?? null,
    weatherCode: wx?.current?.weather_code ?? null,
    windKmh: wx?.current?.wind_speed_10m ?? null,
    windDir: wx?.current?.wind_direction_10m ?? null,
    uv: wx?.current?.uv_index ?? null,
    sunset: wx?.daily?.sunset?.[0]?.slice(11, 16) ?? null,
    waveHeight: sea?.current?.wave_height ?? null,
    wavePeriod: sea?.current?.wave_period ?? null,
    seaTemp: sea?.current?.sea_surface_temperature ?? null,
  };
}

export function weatherLabel(code: number | null) {
  if (code === null) return "—";
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 82) return "Showers";
  return "Storms";
}

export function compass(deg: number | null) {
  if (deg === null) return "";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export function kiteVerdict(windKmh: number | null) {
  if (windKmh === null) return "—";
  if (windKmh >= 22 && windKmh <= 45) return "Good for kite";
  if (windKmh > 45) return "Too strong";
  return "Light wind";
}

export function surfVerdict(h: number | null) {
  if (h === null) return "—";
  if (h < 0.6) return "Flat";
  if (h < 1.2) return "Fun size";
  if (h < 2.2) return "Good waves";
  return "Big swell";
}
