import Image from "next/image";
import Link from "next/link";
import { sportImages } from "@/lib/sports";
import { compass, getFloripaNow, kiteVerdict, surfVerdict, weatherLabel } from "@/lib/floripa-now";

const n = (v: number | null, digits = 0) => (v === null ? "—" : v.toFixed(digits));
const knots = (kmh: number | null) => (kmh === null ? null : kmh / 1.852);

/** Thin live strip under the hero. */
export async function FloripaStrip({ panelHref = "#live" }: { panelHref?: string } = {}) {
  const now = await getFloripaNow();
  return (
    <section aria-label="Floripa today" className="border-t border-blue-mid bg-blue text-sand">
      <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-3 py-[18px] text-sm">
        <span className="flex items-center gap-2 text-[11px] uppercase tracking-[.16em] text-green-light">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green" /> Floripa today
        </span>
        <span>Air <b>{n(now.airTemp)}°</b> · {weatherLabel(now.weatherCode)}</span>
        <span>Sea <b>{n(now.seaTemp)}°</b></span>
        <span>Waves, Joaquina <b>{n(now.waveHeight, 1)} m</b></span>
        <span>Wind <b>{n(knots(now.windKmh))} kn {compass(now.windDir)}</b></span>
        {now.sunset && <span>Sunset <b>{now.sunset}</b></span>}
        <Link href={panelHref} className="ml-auto text-green-light hover:text-white">Full live panel →</Link>
      </div>
    </section>
  );
}

/** "Live Floripa" block: live numbers turned into something to do today. */
export async function LiveFloripa() {
  const now = await getFloripaNow();
  const kt = knots(now.windKmh);
  const cards = [
    { k: "Wind · Lagoa", v: `${n(kt)} kn`, t: `${compass(now.windDir)} wind. ${kiteVerdict(now.windKmh)}.`, cta: "Book a kite lesson", href: "/en/sports#kitesurf", img: sportImages.kite },
    { k: "Surf · Joaquina", v: `${n(now.waveHeight, 1)} m`, t: `${surfVerdict(now.waveHeight)}${now.wavePeriod ? `, ${n(now.wavePeriod)} s period` : ""}. Sea at ${n(now.seaTemp)}°.`, cta: "Book a surf coach", href: "/en/sports#surf", img: sportImages.surf },
    { k: "Tonight · Sunset", v: now.sunset ?? "—", t: `${weatherLabel(now.weatherCode)}, ${n(now.airTemp)}°. A table facing the sunset?`, cta: "Reserve via concierge", href: "/en/concierge#request", img: sportImages.boat },
  ];
  return (
    <section id="live" className="scroll-mt-20 bg-mist py-24">
      <div className="wrap">
        <p className="eyebrow mb-3">Live Floripa</p>
        <h2 className="font-display mb-3 text-4xl leading-[1.05] md:text-[52px]">Not a weather report. What to do today.</h2>
        <p className="mb-10 text-stone">Live wind, sea and sun from Open-Meteo, updated every 30 minutes, each with a button to book through the concierge.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.k} className="flex flex-col gap-2.5 overflow-hidden rounded-md bg-sand p-7 pt-0">
              <div className="relative -mx-7 mb-4 aspect-[16/10]">
                <Image src={c.img} alt="" fill className="object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <p className="eyebrow">{c.k}</p>
              <p className="font-display text-[44px] leading-none">{c.v}</p>
              <p className="text-[15px] text-stone">{c.t}</p>
              <Link href={c.href} className="btn mt-auto self-start">{c.cta}</Link>
            </div>
          ))}
          <div className="flex flex-col gap-2.5 overflow-hidden rounded-md bg-blue p-7 pt-0 text-sand">
            <div className="relative -mx-7 mb-4 aspect-[16/10]">
              <Image src={sportImages.tennisClay} alt="" fill className="object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <p className="eyebrow !text-green-light">Tennis &amp; training</p>
            <p className="font-display text-[44px] leading-none">Private coach</p>
            <p className="text-[15px] text-mist-blue">Private tennis and connected training on the island. Slots this week.</p>
            <Link href="/en/sports#tennis-training" className="btn btn-light mt-auto self-start !border-green-light !text-green-light hover:!text-ink">See times</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
