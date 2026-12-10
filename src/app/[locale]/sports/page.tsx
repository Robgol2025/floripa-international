import Image from "next/image";
import Link from "next/link";
import { FloripaStrip } from "@/components/FloripaNow";
import { monthNames, months, sportImages, sports } from "@/lib/sports";
import { whatsappHref } from "@/lib/site";

export const metadata = {
  title: "Sports & outdoors in Florianópolis",
  description:
    "Surf, kitesurf, wing foil, sailing, boats on the Lagoa, hiking, mountain bike, triathlon, paragliding and tennis in Florianópolis: the best spots, the best months, coaches and gear delivered to you.",
};

const gear = [
  { t: "Surfboards & wetsuits", d: "Soft-tops to performance shortboards, in your size." },
  { t: "Kite, wing & windsurf", d: "Full kits rigged on the beach, sized to the day's wind." },
  { t: "Bikes", d: "Trail, e-mountain, road and triathlon bikes, fitted to you." },
  { t: "SUP & kayaks", d: "Boards, kayaks and life jackets for the whole family." },
  { t: "Boats", d: "Speedboats and yachts with skipper, fuel and ice box." },
  { t: "Rackets & courts", d: "Tennis and beach tennis rackets, balls and court time." },
];

export default function SportsPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[min(720px,86vh)] min-h-[560px] overflow-hidden bg-blue">
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3">
          {[
            { src: sportImages.islandSurfer, alt: "Surfer in the air off a wave on the island", label: "Surf" },
            { src: sportImages.hero, alt: "Kitesurfers over a turquoise lagoon, seen from above", label: "Kite" },
            { src: sportImages.islandHilltop, alt: "A beach seen from a hilltop trail on the island", label: "Trails" },
          ].map((h, i) => (
            <div key={h.label} className={`relative ${i > 0 ? "hidden md:block" : ""}`}>
              <Image src={h.src} alt={h.alt} fill priority className="object-cover" sizes="(min-width: 768px) 34vw, 100vw" />
              <span className="absolute bottom-5 right-5 hidden text-[11px] uppercase tracking-[.2em] text-sand/90 md:block">{h.label}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,46,79,.9)_0%,rgba(10,46,79,.45)_55%,rgba(10,46,79,.05)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-center text-sand">
          <p className="eyebrow mb-3 !text-green-light">Floripa International Sports &amp; Outdoors</p>
          <h1 className="font-display mb-5 max-w-[820px] text-5xl leading-[1.02] md:text-[80px]">An island made for playing outside.</h1>
          <p className="mb-8 max-w-[600px] text-lg leading-relaxed text-mist-blue">
            Surf in the morning, kite in the afternoon, a boat on the lagoon at sunset. We know the right beach for today&apos;s wind, book the best coaches and have the gear waiting for you.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-green" href={whatsappHref("sports page")}>Plan my week of sport</a>
            <a className="btn btn-light" href="#calendar">Best months</a>
          </div>
        </div>
      </section>

      <FloripaStrip panelHref="/en#live" />

      {/* QUICK NAV */}
      <nav aria-label="Sports" className="border-b border-line bg-sand">
        <div className="wrap flex gap-2.5 overflow-x-auto py-4">
          {sports.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="btn min-h-10 shrink-0 whitespace-nowrap">{s.name}</a>
          ))}
          <a href="#gear" className="btn btn-blue min-h-10 shrink-0 whitespace-nowrap">Gear rental</a>
        </div>
      </nav>

      {/* INTRO */}
      <section className="wrap grid gap-10 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow mb-3">The south of the island</p>
          <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">Ocean on one side, a lagoon on the other, forest in between</h2>
        </div>
        <p className="leading-relaxed text-stone">
          Live in Campeche, the Lagoa or Rio Tavares and the best surf breaks, kite water, trails and marinas are all under twenty minutes away.
          Tell us what you love and your level; the concierge books the coach, the boat or the guide, and the gear arrives with them.
        </p>
      </section>

      {/* THE ISLAND IN PICTURES */}
      <section aria-label="The island in pictures" className="bg-ink py-4">
        <div className="grid auto-rows-[180px] grid-cols-2 gap-1 md:auto-rows-[220px] md:grid-cols-4">
          {[
            { src: sportImages.islandSurfBeach, t: "Surf", cls: "md:col-span-2 md:row-span-2" },
            { src: sportImages.islandTrailView, t: "Trails" },
            { src: sportImages.kiteSunset, t: "Kite" },
            { src: sportImages.islandDunes, t: "Dunes" },
            { src: sportImages.islandCove, t: "Hidden coves" },
            { src: sportImages.islandCliff, t: "Viewpoints", cls: "md:col-span-2" },
            { src: sportImages.islandTurquoise, t: "Swim" },
            { src: sportImages.islandDusk, t: "Golden hour" },
          ].map((g) => (
            <div key={g.t} className={`group relative overflow-hidden bg-blue-mid ${g.cls ?? ""}`}>
              <Image src={g.src} alt={g.t} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 50vw" />
              <span className="absolute bottom-3 left-4 font-display text-2xl text-sand drop-shadow">{g.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SPORTS */}
      <div className="flex flex-col gap-6 pb-24">
        {sports.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-24">
            <div className="wrap">
              <div className={`grid overflow-hidden rounded-md lg:grid-cols-2 ${i % 2 ? "bg-mist" : "bg-sky"}`}>
                <div className={`flex flex-col ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="relative min-h-[340px] flex-1 bg-blue-mid lg:min-h-[460px]">
                    <Image src={s.img} alt={s.alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                    <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(10,46,79,.75))] p-6 text-sand">
                      <p className="font-display text-[22px] leading-snug md:text-[26px]">{s.line}</p>
                    </div>
                  </div>
                  {s.gallery && (
                    <div className="grid grid-cols-3 gap-1 bg-sand pt-1">
                      {s.gallery.map((g) => (
                        <div key={g} className="relative aspect-[4/3] bg-blue-mid">
                          <Image src={g} alt="" fill className="object-cover" sizes="(min-width: 1024px) 17vw, 33vw" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-5 p-8 md:p-12">
                  <div>
                    <p className="eyebrow mb-2">{String(i + 1).padStart(2, "0")} · {s.level}</p>
                    <h2 className="font-display text-4xl leading-[1.05] md:text-[48px]">{s.name}</h2>
                  </div>
                  <p className="leading-relaxed text-stone">{s.intro}</p>
                  <ul className="divide-y divide-line border-y border-line">
                    {s.spots.map((sp) => (
                      <li key={sp.n} className="py-3">
                        <p className="text-[15px] font-semibold">{sp.n}</p>
                        <p className="text-sm text-stone">{sp.d}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="eyebrow mb-1">When</p>
                      <p className="text-stone">{s.season}</p>
                    </div>
                    <div>
                      <p className="eyebrow mb-1">Gear, delivered</p>
                      <p className="text-stone">{s.gear}</p>
                    </div>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <a href={whatsappHref(`sports, ${s.name}`)} className="btn btn-blue">{s.cta}</a>
                    <Link href="/en/partners" className="text-[13px] text-stone hover:text-green-dark">
                      <span className="tag mr-2">Sponsored</span>{s.partner} · slot available
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CALENDAR */}
      <section id="calendar" className="scroll-mt-20 bg-blue py-24 text-sand">
        <div className="wrap">
          <p className="eyebrow mb-3 !text-green-light">The island&apos;s sports calendar</p>
          <h2 className="font-display mb-3 text-4xl leading-[1.05] md:text-[52px]">When to come for what</h2>
          <p className="mb-10 max-w-2xl text-mist-blue">Southern hemisphere: summer is December to March, winter June to August. Wind sports peak in spring and summer, surf in autumn and winter.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="w-[220px] py-2 text-left font-semibold text-mist-blue">Sport</th>
                  {months.map((m, i) => (
                    <th key={i} className="py-2 text-center font-semibold text-mist-blue" title={monthNames[i]}>{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sports.map((s) => (
                  <tr key={s.slug} className="border-t border-blue-soft">
                    <td className="py-3 pr-4">
                      <a href={`#${s.slug}`} className="hover:text-green-light">{s.name}</a>
                    </td>
                    {months.map((_, i) => {
                      const m = i + 1;
                      const best = s.best.includes(m);
                      const good = s.good.includes(m);
                      return (
                        <td key={i} className="p-1">
                          <span
                            title={`${monthNames[i]}: ${best ? "best" : good ? "good" : "off season"}`}
                            className={`block h-6 rounded-sm ${best ? "bg-green" : good ? "bg-green/35" : "bg-blue-mid"}`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-[13px] text-mist-blue">
            <span className="flex items-center gap-2"><span className="h-3 w-6 rounded-sm bg-green" /> Best</span>
            <span className="flex items-center gap-2"><span className="h-3 w-6 rounded-sm bg-green/35" /> Good</span>
            <span className="flex items-center gap-2"><span className="h-3 w-6 rounded-sm bg-blue-mid" /> Possible, less ideal</span>
          </div>
        </div>
      </section>

      {/* GEAR */}
      <section id="gear" className="wrap scroll-mt-20 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-md">
              <Image src={sportImages.boards} alt="Surfboards lined up under tropical plants" fill className="object-cover" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-md">
              <Image src={sportImages.boardsBeach} alt="Colourful boards under palm trees" fill className="object-cover" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Travel light</p>
            <h2 className="font-display mb-5 text-4xl leading-[1.05] md:text-[52px]">No gear? It is waiting for you.</h2>
            <p className="mb-8 leading-relaxed text-stone">
              Nobody flies in with a quiver of boards, a kite and a mountain bike. We work with the island&apos;s best rental shops, from the surf shop on the corner to the marina,
              so one message gets the right gear in your size to your house or your beach, and collected when you are done.
            </p>
            <div className="mb-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {gear.map((g) => (
                <div key={g.t} className="border-t-2 border-ink pt-3">
                  <h3 className="font-semibold">{g.t}</h3>
                  <p className="text-sm text-stone">{g.d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappHref("sports, gear rental")} className="btn btn-blue">Rent gear</a>
              <Link href="/en/partners" className="btn">Rent out gear? Join as a partner</Link>
            </div>
          </div>
        </div>
      </section>

      {/* RACE WEEK */}
      <section className="relative overflow-hidden bg-ink py-24 text-sand">
        <Image src={sportImages.triathlonBike} alt="" fill className="object-cover opacity-35" sizes="100vw" />
        <div className="wrap relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-3 !text-green-light">IRONMAN Brasil · Jurerê</p>
            <h2 className="font-display mb-5 text-4xl leading-[1.05] md:text-[56px]">Racing here? We handle race week.</h2>
            <p className="leading-relaxed text-mist-blue">
              A house near the start, your bike collected at the airport and built by a mechanic, a coach for the last sessions, a nutritionist, massage the day after, and the family looked after while you race.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-md bg-sand/95 p-8 text-ink">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <p className="font-display text-[28px]">IRONMAN Brasil</p>
              <p className="text-sm text-stone">Late May · full distance</p>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <p className="font-display text-[28px]">IRONMAN 70.3</p>
              <p className="text-sm text-stone">October · half distance</p>
            </div>
            <p className="text-sm text-stone">2027 dates follow the official calendar; we confirm them for you as soon as they are announced.</p>
            <a href={whatsappHref("sports, IRONMAN race week")} className="btn btn-blue self-start">Plan my race week</a>
          </div>
        </div>
      </section>

      {/* SPONSORED */}
      <section aria-label="Sponsored" className="wrap py-24">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-sky p-8">
          <div>
            <span className="tag">Sponsored · Surf, kite or sailing school</span>
            <p className="font-display mt-3 text-[28px]">One featured school per sport, always labelled</p>
          </div>
          <Link href="/en/partners" className="btn">Become the featured partner</Link>
        </div>
      </section>

      {/* CLOSE */}
      <section className="relative overflow-hidden bg-blue py-24 text-sand">
        <Image src={sportImages.surfSunset} alt="" fill className="object-cover opacity-40" sizes="100vw" />
        <div className="wrap relative flex flex-wrap items-center justify-between gap-6">
          <h2 className="font-display max-w-2xl text-4xl leading-[1.1] md:text-[48px]">Tell us your sport and your level. We will have the wind, the coach and the board ready.</h2>
          <a href={whatsappHref("sports page")} className="btn btn-green min-h-[52px] px-8">Talk to us</a>
        </div>
      </section>
    </>
  );
}
