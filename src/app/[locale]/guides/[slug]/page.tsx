import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, getGuides } from "@/lib/guides";

export function generateStaticParams() {
  return getGuides().map((g) => ({ locale: "en", slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.intro } : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const others = getGuides().filter((g) => g.slug !== guide.slug);
  return (
    <>
      <section className="relative h-[380px] overflow-hidden bg-blue">
        <Image src={guide.image} alt="" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,46,79,.25)_10%,rgba(10,46,79,.88)_100%)]" />
        <div className="wrap relative flex h-full flex-col justify-end pb-10 text-sand">
          <Link href="/en/guides" className="mb-4 text-sm text-green-light hover:text-white">← Practical Guides</Link>
          <p className="eyebrow mb-2 !text-green-light">{guide.category}</p>
          <h1 className="font-display max-w-4xl text-4xl leading-[1.05] md:text-6xl">{guide.title}</h1>
        </div>
      </section>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[minmax(0,720px)_1fr]">
        <article>
          <p className="mb-8 text-xs text-stone">Last checked {guide.lastVerified} · Draft, links being verified</p>
          <div className="prose-guide" dangerouslySetInnerHTML={{ __html: guide.html }} />
        </article>
        <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md bg-blue p-6 text-sand">
            <p className="font-display mb-2 text-2xl">Rather not deal with it?</p>
            <p className="mb-4 text-sm text-mist-blue">Tell our AI concierge what you need. Our team books it and goes with you.</p>
            <Link href="/en/concierge#request" className="btn btn-green">Ask the concierge</Link>
          </div>
          <div>
            <p className="eyebrow mb-3">Other guides</p>
            <ul className="divide-y divide-line border-y border-line text-sm">
              {others.map((g) => (
                <li key={g.slug}><Link href={`/en/guides/${g.slug}`} className="block py-2.5 hover:text-green-dark">{g.short}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
