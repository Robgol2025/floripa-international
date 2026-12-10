export default function SearchBar() {
  return (
    <form action="/en/search" className="flex w-full max-w-2xl items-center rounded-full bg-white p-2 shadow-2xl">
      <input
        name="q"
        placeholder="Find a home, a school, a kite lesson..."
        className="w-full bg-transparent px-5 py-3 text-ink placeholder:text-stone focus:outline-none"
        aria-label="Search Floripa International"
      />
      <button className="rounded-full bg-lagoon px-6 py-3 text-sm font-semibold text-white hover:bg-ink">
        Search
      </button>
    </form>
  );
}
