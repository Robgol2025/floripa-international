import { Suspense } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";

export const metadata = { title: "Search" };

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return q ? (
    <p className="mt-10 text-stone">
      Results for <strong className="text-ink">“{q}”</strong> are coming soon.
    </p>
  ) : null;
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-24 pt-40">
      <h1 className="font-display text-5xl">Search</h1>
      <div className="mt-8"><SearchBar /></div>
      <Suspense fallback={null}>
        <Results searchParams={searchParams} />
      </Suspense>
      <p className="mt-4 text-stone">
        Full search across homes, services and guides launches with the listings catalog. Meanwhile,{" "}
        <Link href="/en/concierge" className="underline">ask our concierge</Link>.
      </p>
    </section>
  );
}
