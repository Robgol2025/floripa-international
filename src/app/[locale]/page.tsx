import Image from "next/image";
import Link from "next/link";
import { FloripaStrip, LiveFloripa } from "@/components/FloripaNow";
import NewsletterForm from "@/components/NewsletterForm";
import SportsTeaser from "@/components/SportsTeaser";
import { images, homes, lifestyle } from "@/lib/images";
import { getListings } from "@/lib/listings";
import { fmtBRL, fmtUSD } from "@/lib/format";
import { getGuides } from "@/lib/guides";

const featuredSlugs = ["lagoa-waterfront-pier", "campeche-beachfront-penthouse", "lagoa-season-pier-house"];

const neighbourhoods = [
  { name: "Lagoa", text: "Lagoon life, sailing, nightlife", image: images.boatsIsland },
  { name: "Campeche", text: "Surf, families, long beach", image: images.beachSwim },
  { name: "Rio Tavares", text: "Green, central, schools", image: images.beachFromHill },
  { name: "Armação & Matadeiro", text: "Wild beaches, quiet luxury", image: images.rock },
];

const categories = ["Drivers", "Massage & yoga", "Personal training", "Surf, kite & sailing", "Private chef", "Bilingual nannies", "Cleaning", "Portuguese tutors"];

const providerCards = [
  { title: "Executive drivers", text: "Airport and private terminal pickups, a driver on call for the season.", image: lifestyle.driver },
  { title: "Wellness at home", text: "Massage, yoga, pilates and physio, in your language.", image: lifestyle.massage },
  { title: "On the water", text: "Surf, kite, wing and sailing coaches, boats on the Lagoa.", image: lifestyle.sailing },
  { title: "Home and family", text: "Bilingual nannies, cleaning, laundry and private chefs.", image: lifestyle.chef },
];

const events = [
  { day: "Thu", title: "Expat sunset meetup · Lagoa", tag: "Community", cta: "Join" },
  { day: "Fri", title: "Wine dinner by the bay · Santo Antônio de Lisboa", tag: "Sponsored", cta: "Reserve", sponsored: true },
  { day: "Sat", title: "Kite session with a coach · Lagoa", tag: "Sport", cta: "Book" },
  { day: "Sun", title: "Oyster tasting tour · Ribeirão da Ilha", tag: "Food", cta: "Book" },
];

export default async function Home() {
  const all = await getListings();
  const featured = featuredSlugs.map((s) => all.find((l) => l.slug === s)).filter((l) => !!l);
  const homesToShow = featured.length === 3 ? featured : all.slice(0, 3);
  const guides = getGuides().filter((g) => g.main);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[min(760px,88vh)] min-h-[600px] overflow-hidden bg-blue">
        <Image src="/hero-campeche.jpg" alt="Swell lines rolling into Campeche beach, with Ilha do Campeche behind" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,46,79,.15)_30%,rgba(10,46,79,.85)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end pb-10 text-sand">
          <p className="eyebrow mb-3 !text-green-light">Florianópolis · South &amp; East of the island</p>
          <h1 className="font-display mb-5 max-w-[900px] text-5xl leading-none md:text-[88px]">Arrive in Floripa as if you had always lived here.</h1>
          <p className="mb-8 max-w-[620px] text-lg leading-normal text-mist-blue md:text-[19px]">
            Your home, your arrival and your everyday life on the island, handled by one team that already lives here.
          </p>
          <form role="search" action="/en/real-estate" className="flex max-w-[880px] flex-wrap overflow-hidden rounded-md bg-sand text-ink">
            <label className="flex-[1_1_200px] border-b border-line px-5 py-3.5 text-xs uppercase tracking-[.1em] md:border-b-0 md:border-r">
              I want to
              <select name="type" className="block min-h-7 w-full bg-transparent text-base normal-case tracking-normal">
                <option value="sale">Buy a home</option>
                <option value="season">Seasonal rental (3+ months)</option>
                <option value="service">Book a service</option>
              </select>
            </label>
            <label className="flex-[1_1_200px] border-b border-line px-5 py-3.5 text-xs uppercase tracking-[.1em] md:border-b-0 md:border-r">
              Area
              <input name="q" placeholder="Lagoa, Campeche, Rio Tavares…" className="block min-h-7 w-full bg-transparent text-base normal-case tracking-normal placeholder:text-stone focus:outline-none" />
            </label>
            <label className="flex-[1_1_180px] px-5 py-3.5 text-xs uppercase tracking-[.1em]">
              Lifestyle
              <select name="lifestyle" className="block min-h-7 w-full bg-transparent text-base normal-case tracking-normal">
                <option>Beachfront</option>
                <option>Lagoon view</option>
                <option>Near bilingual school</option>
              </select>
            </label>
            <button className="min-h-[72px] flex-[1_0_auto] bg-green px-9 text-[15px] font-semibold text-ink hover:bg-green-light md:flex-none">Search</button>
          </form>
        </div>
      </section>

      <FloripaStrip />

      {/* FEATURED HOMES */}
      <section id="homes" className="wrap pb-20 pt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">Real Estate</p>
            <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">Homes, seen from above</h2>
          </div>
          <div className="flex gap-3">
            <Link className="btn" href="/en/real-estate">Map search</Link>
            <Link className="btn" href="/en/real-estate?type=season">Seasonal rentals</Link>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {homesToShow.map((l) => (
            <Link key={l.slug} href={`/en/real-estate/${l.slug}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded">
                <Image src={l.images[0]} alt={l.title} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                {l.badges?.[0] && <span className="absolute left-3 top-3 rounded-sm bg-sand/95 px-2 py-1 text-[11px] uppercase tracking-[.12em]">{l.badges[0]}</span>}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[.12em] text-green-dark">
                {l.neighborhood} · {l.type === "sale" ? (l.tags[0] ?? "For sale") : `Seasonal · ${l.minStay ?? "3 months"}`}
              </p>
              <h3 className="font-display my-1.5 text-[28px] leading-tight group-hover:text-blue">{l.title}</h3>
              <p className="text-sm text-stone">{l.beds} suites · {l.areaM2} m² · {l.tags.slice(1, 3).join(" · ")}</p>
              <p className="mt-2.5 text-lg font-semibold">
                {fmtBRL(l.priceBRL)}{l.priceUnit ? ` / ${l.priceUnit}` : ""}{" "}
                <span className="text-[13px] font-medium text-stone">≈ {fmtUSD(l.priceBRL)}</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* PARTNER SPOTLIGHT */}
      <section aria-label="Partner spotlight" className="wrap pb-24">
        <div className="grid overflow-hidden rounded-md bg-mist md:grid-cols-2">
          <div className="relative min-h-[300px]">
            <Image src={lifestyle.tennis} alt="Tennis court" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center gap-3.5 p-8 md:p-12">
            <span className="tag self-start">Partner spotlight</span>
            <h3 className="font-display text-[38px] leading-[1.1]">Private tennis and connected training</h3>
            <p className="text-base leading-relaxed text-stone">
              Lessons at your home court or the island&apos;s best clubs, training plans connected to your watch, in English or Portuguese.
              One partner per page, chosen from verified providers, always labelled.
            </p>
            <Link href="/en/concierge#request" className="text-sm font-semibold hover:text-green-dark">Book a session →</Link>
          </div>
        </div>
      </section>

      <LiveFloripa />

      {/* CONCIERGE */}
      <section id="concierge" className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            <Image src={homes.villaPool} alt="Villa with pool on the island" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-x-4 bottom-4 rounded-xl bg-sand/95 p-4 text-[15px] shadow-lg">
              <p className="mb-1 text-xs text-stone">Concierge · replied in 2 min</p>
              Done. Your driver picks you up at 7:30 pm. Rain is likely after 9, so take an umbrella. Shall I book the table too?
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Concierge · 24/7</p>
            <h2 className="font-display mb-4 text-4xl leading-[1.05] md:text-[52px]">Ask once. We take care of the rest.</h2>
            <p className="mb-10 max-w-xl text-stone">
              Message us any time, in your language. Our concierge books the right verified person, sends you the details and follows through.
              Our team on the island does the work.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { t: "Guide", p: "Free", d: "The site, the verified guide, Live Floripa and simple requests by WhatsApp." },
                { t: "Concierge", p: "Monthly plan", d: "Any request, 24 hours: doctors, school, car, shopping, reservations." },
                { t: "Private", p: "By proposal", d: "A dedicated person, the house cared for while you are away, the whole season organised." },
              ].map((x, i) => (
                <div key={x.t} className={i === 2 ? "border-t-[6px] border-green-dark pt-5" : "border-t-2 border-ink pt-6"}>
                  <h3 className="font-display mb-1 text-[32px]">{x.t}</h3>
                  <p className="mb-3 text-sm text-green-dark">{x.p}</p>
                  <p className="text-[15px] leading-relaxed text-stone">{x.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-5">
              <Link href="/en/concierge" className="btn btn-blue">How the concierge works</Link>
              <p className="text-sm text-stone">Buy a home with us and six months of Concierge come included.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WELLNESS */}
      <section className="wrap pb-24">
        <div className="grid overflow-hidden rounded-md bg-blue text-sand md:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <p className="eyebrow !text-green-light">Wellness</p>
            <h2 className="font-display text-4xl leading-[1.05] md:text-[48px]">Your health, looked after. In English, on island time.</h2>
            <p className="leading-relaxed text-mist-blue">A doctor who knows you, a nutritionist who takes you to the market, sunrise yoga and massage at home. Start with an arrival health check-in.</p>
            <Link href="/en/wellness" className="btn btn-green self-start">Explore wellness</Link>
          </div>
          <div className="relative min-h-[320px]">
            <Image src={images.beachSwim} alt="Morning on the beach" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      <SportsTeaser />

      {/* VERIFIED GUIDE */}
      <section id="guide" className="scroll-mt-20 bg-sky py-24">
        <div className="wrap">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">Verified Guide</p>
              <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">People we would let into our own homes</h2>
            </div>
            <Link className="btn" href="/en/partners">Become a partner</Link>
          </div>
          <div className="mb-8 flex flex-wrap gap-2.5">
            {categories.map((c, i) => (
              <span key={c} className={`btn min-h-10 ${i === 0 ? "btn-blue" : ""}`}>{c}</span>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {providerCards.map((p) => (
              <article key={p.title} className="overflow-hidden rounded-md bg-sand">
                <div className="relative aspect-square">
                  <Image src={p.image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-xs text-sand">▶ 30-sec intro video</span>
                </div>
                <div className="p-5">
                  <span className="tag tag-blue">✓ Verified</span>
                  <h3 className="mb-1 mt-3 text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-stone">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-stone">Every provider passes an English interview, records a video introduction and is tested by us as a real client. First providers go live this month.</p>
        </div>
      </section>

      {/* NEIGHBOURHOODS */}
      <section className="wrap py-24">
        <p className="eyebrow mb-3">Where to live</p>
        <h2 className="font-display mb-8 text-4xl leading-[1.05] md:text-[52px]">The south and east of the island</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {neighbourhoods.map((n) => (
            <Link key={n.name} href={`/en/real-estate?q=${encodeURIComponent(n.name.split(" ")[0])}`} className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-blue-mid">
              <Image src={n.image} alt={n.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(10,46,79,.8)_100%)]" />
              <div className="absolute bottom-5 left-5 text-sand">
                <p className="font-display text-[30px] leading-tight">{n.name}</p>
                <p className="text-[13px] text-mist-blue">{n.text}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm text-stone">
          Also: Joaquina, Praia Mole, Barra da Lagoa, Morro das Pedras · <Link href="/en/real-estate" className="underline underline-offset-4">Jurerê &amp; the north</Link>
        </p>
      </section>

      {/* MOVING HERE */}
      <section id="moving" className="bg-blue py-24 text-sand">
        <div className="wrap grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3 !text-green-light">Practical Guides</p>
            <h2 className="font-display mb-5 text-4xl leading-[1.05] md:text-[52px]">Your move, step by step</h2>
            <p className="mb-7 leading-relaxed text-mist-blue">Visa, CPF, bank and Pix, schools, getting around, a car and your company, with the official links.</p>
            <ul className="divide-y divide-blue-soft border-y border-blue-soft">
              {guides.map((g, i) => (
                <li key={g.slug}>
                  <Link href={`/en/guides/${g.slug}`} className="flex items-center gap-5 py-3.5 hover:text-green-light">
                    <span className="font-display w-8 text-2xl text-green-light">{i + 1}</span>
                    <span className="flex-1 text-base">{g.short}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/en/guides" className="btn btn-light mt-7">All practical guides</Link>
          </div>
          <div className="flex flex-col gap-3.5 rounded-md bg-sand p-9 text-ink">
            <span className="tag self-start">Recommended partner</span>
            <div className="flex items-center gap-4">
              <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full">
                <Image src={images.cityAerial} alt="" fill className="object-cover" sizes="72px" />
              </div>
              <div>
                <h3 className="font-display text-[28px] leading-tight">Our immigration lawyer</h3>
                <p className="text-sm text-stone">Visas and residency · EN, ES</p>
              </div>
            </div>
            <p className="text-[15px] leading-relaxed text-stone">The partner we send every client to for visa and residency, from the first call to the Federal Police appointment.</p>
            <Link href="/en/concierge#request" className="btn btn-blue self-start">Book a consultation</Link>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="wrap py-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">This week</p>
            <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">On the island</h2>
          </div>
          <Link className="btn" href="/en/events">Full calendar</Link>
        </div>
        <div className="border-b border-line">
          {events.map((e) => (
            <div key={e.title} className={`flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line py-5 ${e.sponsored ? "bg-mist px-4" : ""}`}>
              <p className="font-display w-[110px] text-[32px]">{e.day}</p>
              <p className="flex-[1_1_300px] text-[17px]">{e.title}</p>
              <span className={`tag ${e.sponsored ? "" : "tag-blue"}`}>{e.tag}</span>
              <Link href="/en/concierge#request" className="text-sm hover:text-green-dark">{e.cta} →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="bg-mist py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-[560px]">
            <p className="eyebrow mb-3">The Floripa Letter · every Friday</p>
            <h2 className="font-display mb-2 text-4xl leading-[1.1] md:text-[44px]">The week on the island, in five minutes</h2>
            <p className="text-[13px] text-stone">Sponsorship available</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
