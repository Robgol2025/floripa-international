import ConciergeForm from "@/components/ConciergeForm";

export const metadata = {
  title: "Concierge",
  description: "Tell us who is coming, when and what matters to you. A real person answers within hours, in your language.",
};

const steps = [
  { k: "01", t: "Tell us your plans", d: "Who is coming, when, for how long and what matters most." },
  { k: "02", t: "A 20-minute call", d: "Robson or Felipe calls you within 24 hours, in English or Spanish." },
  { k: "03", t: "Your Floripa plan", d: "Homes, schools, visa path and a timeline, in one proposal." },
  { k: "04", t: "We handle the arrival", d: "Transfer, house, car, phone, Pix, school. You just land." },
];

export default function ConciergePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <p className="text-xs uppercase tracking-widest text-lagoon">Concierge</p>
      <h1 className="mt-2 max-w-3xl font-display text-5xl md:text-6xl">Tell us what you need. We handle the rest.</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {steps.map((s) => (
          <div key={s.k}>
            <p className="font-display text-3xl text-lagoon">{s.k}</p>
            <h2 className="mt-1 font-medium">{s.t}</h2>
            <p className="mt-1 text-sm text-stone">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-14"><ConciergeForm /></div>
    </section>
  );
}
