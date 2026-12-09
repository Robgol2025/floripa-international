import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import FloripaNow from "@/components/FloripaNow";
import { images } from "@/lib/images";
import { fmtBRL, getListings } from "@/lib/listings";

const paths = [
  { title: "Move to Floripa", text: "Visas, neighborhoods, schools, banking and Pix, your first 30 days.", href: "/en/relocation", image: images.cityAerial },
  { title: "Spend the season", text: "Premium homes, boats, kite, surf and the best tables on the island.", href: "/en/live-well", image: images.harbor },
  { title: "Invest and build", text: "High-end real estate, opening a company and the island's tech scene.", href: "/en/business", image: images.bridge },
];

const pillars = [
  { k: "01", title: "Real estate", text: "Curated high-end homes for sale and premium seasonal rentals, with drone video and live video tours." },
  { k: "02", title: "Relocation", text: "Step-by-step visa guides, a partner immigration lawyer and a concierge that handles the rest." },
  { k: "03", title: "Business and tech", text: "Coworking, company setup and introductions to one of Brazil's strongest tech hubs." },
  { k: "04", title: "Live well", text: "Surf, kitesurf, wingfoil, sailing, paragliding, tennis and personal training with Felipe." },
];

export default async function Home() {
  const featured = (await getListings()).slice(0, 3);
  return (
    <>
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
        <Image src={images.hero} alt="Aerial view of a beach in Florianópolis" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.3em]">Florianópolis · Santa Catarina · Brazil</p>
          <h1 className="font-display text-5xl leading-tight md:text-7xl">
            Your private office<br /> on the island
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Homes, relocation, business and the good life in Florianópolis, handled by people who lived abroad and know what you need.
          </p>
          <div className="mt-10 flex w-full justify-center">
            <SearchBar />
          </div>
        </div>
      </section>

      <FloripaNow />

      <section className="mx-auto mt-24 max-w-7xl px-6">
        <h2 className="font-display text-4xl md:text-5xl">Where do you want to start?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {paths.map((p) => (
            <Link key={p.title} href={p.href} className="group relative h-96 overflow-hidden rounded-3xl">
              <Image src={p.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-0 p-8 text-white">
                <h3 className="font-display text-3xl">{p.title}</h3>
                <p className="mt-2 text-sm text-white/85">{p.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-lagoon">Real estate</p>
            <h2 className="font-display text-4xl md:text-5xl">Featured homes</h2>
          </div>
          <Link href="/en/real-estate" className="text-sm underline underline-offset-4">View all on the map</Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {featured.map((l) => (
            <Link href={`/en/real-estate/${l.slug}`} key={l.slug} className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-lg">
              <div className="relative h-64">
                <Image src={l.images[0]} alt={l.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs">
                  {l.type === "sale" ? "For sale" : "Seasonal rental"} {l.isSample ? " · Sample" : ""}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-stone">{l.neighborhood}</p>
                <h3 className="mt-1 font-display text-2xl">{l.title}</h3>
                <p className="mt-3 text-lg">
                  {fmtBRL(l.priceBRL)}{l.priceUnit ? <span className="text-sm text-stone"> / {l.priceUnit}</span> : null}
                </p>
                <p className="mt-1 text-sm text-stone">{l.beds} bedrooms · {l.areaM2} m² · {l.tags.join(" · ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-6">
        <div className="grid gap-12 rounded-3xl bg-lagoon p-10 text-white md:grid-cols-2 md:p-16">
          <div>
            <h2 className="font-display text-4xl md:text-5xl">Everything you need, one trusted team</h2>
            <p className="mt-6 text-white/85">
              We test every partner we recommend. When you reach out, a real person answers, in your language.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.k}>
                <p className="font-display text-2xl text-white/60">{p.k}</p>
                <h3 className="mt-1 text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-sm text-white/80">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto mt-28 max-w-7xl overflow-hidden rounded-3xl px-6">
        <div className="relative h-[28rem] overflow-hidden rounded-3xl">
          <Image src={images.rock} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 flex flex-col items-start justify-end p-10 text-white md:p-16">
            <h2 className="max-w-xl font-display text-4xl md:text-5xl">Tell us what you need. We handle the rest.</h2>
            <p className="mt-4 max-w-lg text-white/85">From landing by private jet to the first day of school, our concierge plans your arrival.</p>
            <Link href="/en/concierge" className="mt-8 rounded-full bg-white px-8 py-3 text-sm font-medium text-ink hover:bg-sand">
              Talk to our concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
