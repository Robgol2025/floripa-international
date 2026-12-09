import Image from "next/image";
import Link from "next/link";
import { getGuides } from "@/lib/guides";
import { images } from "@/lib/images";

export const metadata = {
  title: "Practical Guides",
  description: "Visa and residency, banking and Pix, schools, getting around, cars and opening a company in Florianópolis, step by step with official links.",
};

export default function GuidesPage() {
  const guides = getGuides();
  const main = guides.filter((g) => g.main);
  const more = guides.filter((g) => !g.main);
  return (
    <>
      <section className="relative h-[420px] overflow-hidden bg-blue">
        <Image src={images.cityAerial} alt="Florianópolis from above" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,46,79,.2)_20%,rgba(10,46,79,.85)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end pb-12 text-sand">
          <p className="eyebrow mb-3 !text-green-light">Floripa International Practical Guides</p>
          <h1 className="font-display max-w-3xl text-5xl leading-none md:text-7xl">Your move, step by step</h1>
        </div>
      </section>
      <section className="wrap py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {main.map((g, i) => (
            <Link key={g.slug} href={`/en/guides/${g.slug}`} className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded">
                <Image src={g.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 50vw" />
                <span className="font-display absolute left-3 top-2 text-5xl text-sand drop-shadow">{i + 1}</span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[.12em] text-green-dark">{g.category}</p>
              <h2 className="font-display mt-1 text-[28px] leading-tight group-hover:text-blue">{g.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-stone">{g.intro}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16 border-t border-line pt-8">
          <p className="eyebrow mb-4">Also useful</p>
          <div className="flex flex-wrap gap-3">
            {more.map((g) => <Link key={g.slug} href={`/en/guides/${g.slug}`} className="btn">{g.short}</Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
