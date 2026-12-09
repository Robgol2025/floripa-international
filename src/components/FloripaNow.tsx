import { compass, getFloripaNow, kiteVerdict, surfVerdict, weatherLabel } from "@/lib/floripa-now";

const fmt = (v: number | null, unit: string, digits = 0) =>
  v === null ? "—" : `${v.toFixed(digits)}${unit}`;

export default async function FloripaNow() {
  const now = await getFloripaNow();
  const items = [
    { label: "Weather", value: fmt(now.airTemp, "°C"), note: weatherLabel(now.weatherCode) },
    { label: "Sea", value: fmt(now.seaTemp, "°C"), note: "Water temperature" },
    { label: "Surf · Joaquina", value: fmt(now.waveHeight, " m", 1), note: `${surfVerdict(now.waveHeight)}${now.wavePeriod ? ` · ${now.wavePeriod.toFixed(0)} s` : ""}` },
    { label: "Wind", value: fmt(now.windKmh, " km/h"), note: `${compass(now.windDir)} · ${kiteVerdict(now.windKmh)}` },
    { label: "UV index", value: fmt(now.uv, "", 0), note: now.sunset ? `Sunset ${now.sunset}` : "" },
  ];
  return (
    <section id="now" className="mx-auto -mt-16 max-w-7xl px-6">
      <div className="relative z-20 rounded-3xl bg-white p-6 shadow-xl md:p-8">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-display text-3xl">Floripa now</h2>
          <span className="flex items-center gap-2 text-xs text-stone">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Live · updated every 30 min
          </span>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          {items.map((i) => (
            <div key={i.label}>
              <p className="text-xs uppercase tracking-widest text-stone">{i.label}</p>
              <p className="mt-1 font-display text-4xl">{i.value}</p>
              <p className="text-sm text-stone">{i.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
