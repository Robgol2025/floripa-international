import Image from "next/image";
import Link from "next/link";
import ConciergeForm from "@/components/ConciergeForm";
import { images, homes, lifestyle } from "@/lib/images";
import { whatsappHref } from "@/lib/site";

export const metadata = {
  title: "Concierge",
  description: "Ask once, we take care of the rest. A 24/7 concierge in six languages and a team of verified people on the island who get it done.",
};

const steps = [
  { t: "You ask", d: "By text or voice on WhatsApp or in the site chat, any time, day or night." },
  { t: "We book the right person", d: "Only verified providers, matched by area, language, availability and rating." },
  { t: "You get the details", d: "Name, photo, time and what to bring, with weather and traffic when it matters." },
  { t: "We follow through", d: "Reminders, receipts, payment links and a weekly summary every Friday." },
];

const services = [
  { t: "Arrival", d: "Airport or private terminal pickup, phone chip, a house ready with groceries, a one-day tour of the south.", img: lifestyle.jet },
  { t: "Health", d: "Doctors, paediatricians and dentists on your Brazilian or international plan, with someone who goes with you and translates.", img: lifestyle.doctor },
  { t: "Home", d: "Groceries, cleaning, laundry, garden and pool, repairs, and the house looked after while you are away.", img: lifestyle.cleaning },
  { t: "Car & drivers", d: "Buy, rent or subscribe to a car, and executive drivers whenever you need one.", img: lifestyle.driver },
  { t: "Family", d: "Bilingual schools and nannies, kids' activities, Portuguese lessons for the whole family.", img: lifestyle.familyBeach },
  { t: "Money", d: "CPF, bank account, Pix, exchange and an accountant who works with foreigners.", img: lifestyle.payment },
  { t: "Training & wellness", d: "Private tennis and connected training, yoga, pilates, massage and physio at home.", img: lifestyle.trainer },
  { t: "The sea", d: "Surf, kite, wing and sailing lessons, and boats on the Lagoa.", img: lifestyle.surf, sponsor: "Surf sponsorship available" },
  { t: "Dining & evenings", d: "Tables at the right restaurants, private chefs at home, events and tickets.", img: lifestyle.chef },
];

const onYourSide = [
  { t: "Your language, everywhere", d: "At the bank, the doctor, the school meeting, the mechanic. An interpreter on call or at your side, so nobody has to guess what was said." },
  { t: "We read before you sign", d: "Alarm, internet, gym, rental, a car. Send us a photo of any contract or quote and we tell you, in plain English, what you are agreeing to: lock-in months, auto-renewal, fees." },
  { t: "Someone there when they come", d: "Installers, technicians and deliveries. We are there, or on video, so you are never alone with a salesman at your door." },
  { t: "A fair price, every time", d: "We know what things cost on the island. No foreigner pricing on repairs, cars, rentals or services." },
];

const aiDoes = [
  { t: "Knows your family", d: "Who lives with you, the kids' school, your health plan, allergies, your car, your home. You never explain twice." },
  { t: "Translates anything", d: "Voice notes, letters, school messages, a bill you photographed. In seconds, in your language." },
  { t: "Reads every contract", d: "Flags the clauses that matter before you sign and tells you what to ask." },
  { t: "Remembers every deadline", d: "Visa renewals, property tax, car documents, school fees, the pool service. Reminded before it is due." },
  { t: "Books and coordinates", d: "Finds the right verified person, confirms the time, sends you name, photo and what to expect." },
  { t: "Thinks ahead", d: "Rain tonight, traffic on the bridge, a holiday next week, the best day for the boat. Tips before you need them." },
];

const plans = [
  { t: "Guide", p: "Free", items: ["The verified guide and Live Floripa", "Recommendations and simple bookings by WhatsApp"], cta: "Start free", style: "outline" },
  { t: "Concierge", p: "Monthly plan · from US$ 390", items: ["Your AI assistant for the whole household, 24 hours", "Translation and contract checks before you sign", "Doctors booked on your health plan", "Someone by your side for appointments and installations"], cta: "Request a call", style: "featured" },
  { t: "Private", p: "By proposal", items: ["A dedicated person on the island, plus the assistant", "Your house cared for while you are away", "The whole season organised, jet arrival included"], cta: "Speak to us", style: "green" },
];

export default function ConciergePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[620px] overflow-hidden bg-blue">
        <Image src={homes.villaPool} alt="Villa with pool in the south of the island" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,46,79,.85)_0%,rgba(10,46,79,.2)_70%)]" />
        <div className="wrap relative flex h-full flex-col justify-center text-sand">
          <p className="eyebrow mb-3 !text-green-light">Floripa International Concierge</p>
          <h1 className="font-display mb-5 max-w-[760px] text-5xl leading-[1.02] md:text-[76px]">Ask once. We take care of the rest.</h1>
          <p className="mb-8 max-w-[560px] text-lg leading-relaxed text-mist-blue">
            An AI assistant that runs the details of your life here, day and night, in six languages, and people on the island who show up, translate and get it done.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-green" href={whatsappHref("concierge page")}>Message us on WhatsApp</a>
            <a className="btn btn-light" href="#plans">See the plans</a>
          </div>
          <p className="mt-7 text-[13px] tracking-[.04em] text-green-light">English · Español · Deutsch · Русский · 中文 · Português</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="wrap pb-20 pt-24">
        <p className="eyebrow mb-3">How it works</p>
        <h2 className="font-display mb-10 text-4xl leading-[1.05] md:text-[52px]">From a message to a done job</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.t} className="border-t-2 border-ink pt-5">
              <p className="font-display mb-3 text-5xl leading-none text-green-dark">{i + 1}</p>
              <h3 className="mb-2 text-lg font-semibold">{s.t}</h3>
              <p className="text-[15px] leading-relaxed text-stone">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXAMPLE CHAT */}
      <section className="bg-sky py-22" style={{ paddingTop: 88, paddingBottom: 88 }}>
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">A real request</p>
            <h2 className="font-display mb-4 text-4xl leading-[1.05] md:text-5xl">Two minutes, start to finish</h2>
            <p className="leading-relaxed text-stone">
              Behind the reply: your address from your profile, the best-rated verified driver who is free, the driver&apos;s confirmation on WhatsApp, and tonight&apos;s forecast.
              The AI assistant does that in seconds; a person on the island does the driving.
            </p>
          </div>
          <div className="flex flex-col gap-3.5 rounded-xl bg-sand p-6 shadow-[0_12px_32px_rgba(10,46,79,.12)]">
            <p className="text-center text-xs text-stone">Today · 16:00</p>
            <div className="max-w-[78%] self-end rounded-[14px_14px_2px_14px] bg-blue px-4 py-3 text-[15px] leading-normal text-sand">
              I need a driver at my house tonight for a dinner at 8 pm.
            </div>
            <div className="max-w-[86%] self-start rounded-[14px_14px_14px_2px] bg-mist px-4 py-3 text-[15px] leading-normal">
              Done. Your executive driver picks you up at 7:30 pm in a black sedan; name, photo and plate are on the way. About 25 minutes to the restaurant.
              Rain is likely after 9 pm, so take an umbrella. Shall I book the table too?
            </div>
            <p className="text-xs text-stone">Concierge · 16:02</p>
          </div>
        </div>
      </section>

      {/* ON YOUR SIDE */}
      <section className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-3">Someone on your side</p>
            <h2 className="font-display mb-5 text-4xl leading-[1.05] md:text-[52px]">The hardest part of moving is not the house. It is everything you cannot read.</h2>
            <p className="mb-6 leading-relaxed text-stone">
              A technician comes to install an alarm, talks fast, and your partner signs a paper. Twelve months later you are still paying.
              We have lived abroad for seventeen years and we know these moments. That is what the concierge is for.
            </p>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image src={lifestyle.therapy} alt="Two people talking something through together" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {onYourSide.map((x) => (
              <div key={x.t} className="rounded-md bg-mist p-7">
                <h3 className="font-display mb-2 text-[28px] leading-tight">{x.t}</h3>
                <p className="text-[15px] leading-relaxed text-stone">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="bg-ink py-24 text-sand">
        <div className="wrap">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow mb-3 !text-green-light">Your assistant, powered by AI</p>
              <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">AI that manages the details. People who show up.</h2>
            </div>
            <p className="leading-relaxed text-mist-blue">
              Behind every conversation is an assistant that knows your household, works 24 hours a day and never forgets a thing.
              It plans, translates, reminds and books. Our team on the island does what has to be done in person.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-md bg-blue-soft sm:grid-cols-2 lg:grid-cols-3">
            {aiDoes.map((x, i) => (
              <div key={x.t} className="bg-ink p-7">
                <p className="font-display mb-3 text-3xl text-green">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mb-2 text-lg font-semibold">{x.t}</h3>
                <p className="text-[15px] leading-relaxed text-mist-blue">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 rounded-md bg-blue p-7 md:grid-cols-3">
            {[
              ["24/7", "Answers any hour, any day, holidays included"],
              ["6 languages", "English, Spanish, German, Russian, Chinese, Portuguese"],
              ["Minutes", "From your message to a confirmed booking"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-display text-4xl text-green-light">{k}</p>
                <p className="text-sm text-mist-blue">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="wrap py-24">
        <p className="eyebrow mb-3">What we take care of</p>
        <h2 className="font-display mb-10 text-4xl leading-[1.05] md:text-[52px]">Everything you would otherwise figure out alone</h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.t}>
              <div className="relative aspect-[3/2] overflow-hidden rounded">
                <Image src={s.img} alt="" fill className="object-cover" sizes="(min-width: 1024px) 33vw, 50vw" />
              </div>
              <h3 className="mb-1.5 mt-3.5 text-lg font-semibold">{s.t}</h3>
              <p className="text-sm leading-relaxed text-stone">
                {s.d} {s.sponsor && <span className="text-green-dark">{s.sponsor}</span>}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="scroll-mt-20 bg-blue py-24 text-sand">
        <div className="wrap">
          <p className="eyebrow mb-3 !text-green-light">Plans</p>
          <h2 className="font-display mb-10 text-4xl leading-[1.05] md:text-[52px]">Choose how close you want us</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((p) => {
              const featured = p.style === "featured";
              return (
                <div
                  key={p.t}
                  className={`flex flex-col gap-3.5 rounded-lg p-8 ${featured ? "bg-sand text-ink" : p.style === "green" ? "border border-green-light" : "border border-blue-soft"}`}
                >
                  {featured && <span className="tag self-start">Most chosen</span>}
                  <h3 className="font-display text-[38px]">{p.t}</h3>
                  <p className={`text-[15px] ${featured ? "text-green-dark" : "text-green-light"}`}>{p.p}</p>
                  <ul className={`list-disc pl-5 text-[15px] leading-[1.8] ${featured ? "text-stone" : "text-mist-blue"}`}>
                    {p.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  <a href="#request" className={`btn mt-auto self-start ${featured ? "btn-green" : "btn-light"}`}>{p.cta}</a>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-lg bg-blue-mid px-7 py-6">
            <p className="font-display flex-[1_1_300px] text-[26px]">Buying a home with us? Six months of Concierge come with it.</p>
            <p className="flex-[1_1_260px] text-sm text-mist-blue">Seasonal stays of three months or more include Concierge for the whole stay.</p>
          </div>
        </div>
      </section>

      {/* VERIFIED PEOPLE */}
      <section className="wrap py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">The people behind it</p>
            <h2 className="font-display mb-4 text-4xl leading-[1.05] md:text-5xl">Seen on video before they come through your door</h2>
            <p className="mb-6 leading-relaxed text-stone">
              Every provider passes an English interview, records a video introduction and is tested by us as a real client.
              Ratings below our bar lose the seal.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link className="btn" href="/en#guide">Browse the Verified Guide</Link>
              <Link className="btn" href="/en/partners">Become a partner</Link>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/seal.svg" alt="Recommended by Floripa International seal" width={72} height={72} className="ml-2 h-[72px] w-[72px]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[lifestyle.surf, lifestyle.massage, lifestyle.yogaSunset].map((src, i) => (
              <div key={src} className={`relative aspect-[3/4] overflow-hidden rounded ${i === 1 ? "mt-8" : ""}`}>
                <Image src={src} alt="" fill className="object-cover" sizes="20vw" />
                <span className="absolute bottom-2 left-2 rounded-full bg-ink/80 px-2 py-0.5 text-[11px] text-sand">▶ Intro</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST */}
      <section id="request" className="scroll-mt-20 bg-mist py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display mb-4 text-4xl leading-[1.1] md:text-[44px]">Landing soon? Tell us your date and we will have the house ready.</h2>
            <p className="text-stone">Who is coming, when and what matters to you. We reply within minutes on WhatsApp, or by email if you prefer.</p>
          </div>
          <ConciergeForm />
        </div>
      </section>
    </>
  );
}
