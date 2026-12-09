import RealEstateExplorer from "@/components/RealEstateExplorer";
import { getListings } from "@/lib/listings";

export const metadata = {
  title: "Real estate",
  description: "High-end homes for sale and premium seasonal rentals in Florianópolis, on an interactive map.",
};

export default async function RealEstatePage() {
  const listings = await getListings();
  return (
    <section className="mx-auto max-w-[1500px] px-6 pb-24 pt-32">
      <p className="text-xs uppercase tracking-widest text-lagoon">Real estate</p>
      <h1 className="mt-2 font-display text-5xl md:text-6xl">Homes in Florianópolis</h1>
      <p className="mt-4 max-w-2xl text-stone">
        Curated high-end homes for sale and premium seasonal rentals. Every exclusive listing comes with drone video and a live video tour on request.
      </p>
      <div className="mt-10">
        <RealEstateExplorer listings={listings} />
      </div>
    </section>
  );
}
