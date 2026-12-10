import Image from "next/image";
import Link from "next/link";
import { sportImages } from "@/lib/sports";

const tiles = [
  { name: "Surf", text: "Campeche, Joaquina, Morro das Pedras", href: "/en/sports#surf", img: sportImages.islandSurfer },
  { name: "Kite & wing", text: "Flat water on the Lagoa, Sep to Mar", href: "/en/sports#kitesurf", img: sportImages.kite },
  { name: "Sailing & boats", text: "The North Bay and the Lagoa marinas", href: "/en/sports#sailing", img: sportImages.sailing },
  { name: "Trails & bikes", text: "Lagoinha do Leste, Naufragados, Peri", href: "/en/sports#hiking", img: sportImages.islandHilltop },
];

/** Home page block linking to the Sports page. */
export default function SportsTeaser() {
  return (
    <section className="wrap pb-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3">Sports &amp; outdoors</p>
          <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">An island made for playing outside</h2>
          <p className="mt-3 max-w-xl text-stone">Surf, kite, sailing, trails, triathlon and tennis, with coaches booked and gear delivered to you.</p>
        </div>
        <Link className="btn btn-blue" href="/en/sports">Explore all sports</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.name} href={t.href} className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-blue-mid">
            <Image src={t.img} alt={t.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(10,46,79,.85)_100%)]" />
            <div className="absolute bottom-5 left-5 right-5 text-sand">
              <p className="font-display text-[30px] leading-tight">{t.name}</p>
              <p className="text-[13px] text-mist-blue">{t.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
