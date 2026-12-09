import RealEstateExplorer from "@/components/RealEstateExplorer";
import { getListings } from "@/lib/listings";

export const metadata = {
  title: "Florianópolis real estate and homes for sale",
  description: "High-end homes for sale and 3-month season rentals in Florianópolis, on an interactive map, with drone video on every exclusive listing.",
};

export default async function RealEstatePage() {
  const listings = await getListings();
  return (
    <section className="pt-[88px]">
      <RealEstateExplorer listings={listings} />
    </section>
  );
}
