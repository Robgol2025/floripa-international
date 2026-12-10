import Link from "next/link";

export default function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-24 pt-40">
      <p className="text-xs uppercase tracking-widest text-lagoon">Coming soon</p>
      <h1 className="mt-2 font-display text-5xl md:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-stone">{text}</p>
      <Link href="/en/concierge" className="mt-10 inline-block rounded-full bg-lagoon px-8 py-3 text-sm font-semibold text-white hover:bg-ink">
        Talk to our concierge
      </Link>
    </section>
  );
}
