import Image from "next/image";
import Link from "next/link";
import { images, lifestyle } from "@/lib/images";
import { whatsappHref } from "@/lib/site";

export const metadata = {
  title: "Wellness",
  description: "Your health, looked after in English, on island time. A doctor who knows you, a nutritionist who takes you to the market, and people who handle the rest.",
};

const fruits = [
  { n: "Jabuticaba", d: "Grows on the trunk, tastes like grape and lychee." },
  { n: "Pitanga", d: "Bright red, tart and sweet, in every garden on the island." },
  { n: "Caju", d: "The fruit behind the cashew nut, best as a cold juice." },
  { n: "Cupuaçu", d: "Amazon cousin of cacao, creamy and tropical." },
  { n: "Butiá", d: "A small palm fruit typical of Santa Catarina." },
  { n: "Goiaba-serrana", d: "Feijoa from the southern hills, floral and fresh." },
];

const mindBody = [
  { t: "Yoga at sunrise", d: "Private classes at home, on the beach or on the Campeche dunes as the sun comes up.", img: lifestyle.yogaSunset },
  { t: "Meditation and breath", d: "One to one or for the family, in your language.", img: lifestyle.meditationBeach },
  { t: "Massage and physio at home", d: "Verified therapists, booked by the concierge, at your door.", img: lifestyle.massage },
  { t: "Tennis and personal training", d: "Private tennis and connected training, on your court or at the island's clubs.", img: lifestyle.tennis },
  { t: "Therapy in English", d: "English-speaking psychologists and psychiatrists, online or in person.", img: lifestyle.therapy },
];

const packages = [
  { t: "Arrival health check-in", img: lifestyle.fish, p: "from US$ 450", d: "A video consultation in English, your history in one record, a session with our nutritionist and a morning at the market." },
  { t: "Wellness plan", img: lifestyle.yogaBeach, p: "from US$ 290 / month", d: "A monthly consultation, a doctor on WhatsApp for questions, a monthly nutrition review and private yoga or meditation classes. Included in the Concierge plan.", featured: true },
  { t: "Seven-day reset", img: lifestyle.meditationCliff, p: "from US$ 3,500", d: "Check-up with home lab tests, nutrition, sunrise yoga, massage, the market and oysters, and a session with a therapist." },
];

export default function WellnessPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[640px] overflow-hidden bg-blue">
        <Image src={images.beachSwim} alt="Morning on a beach in the south of the island" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,46,79,.85)_0%,rgba(10,46,79,.2)_70%)]" />
        <div className="wrap relative flex h-full flex-col justify-center text-sand">
          <p className="eyebrow mb-3 !text-green-light">Floripa International Wellness</p>
          <h1 className="font-display mb-5 max-w-[780px] text-5xl leading-[1.02] md:text-[76px]">Your health, looked after. In English, on island time.</h1>
          <p className="mb-8 max-w-[580px] text-lg leading-relaxed text-mist-blue">
            A doctor who knows you, a nutritionist who takes you to the market, and people who handle the rest.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-green" href={whatsappHref("wellness page")}>Talk to us</a>
            <a className="btn btn-light" href="#packages">See the packages</a>
          </div>
        </div>
      </section>

      {/* DOCTOR */}
      <section className="wrap py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image src={lifestyle.doctor} alt="A doctor in consultation with a patient" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <p className="eyebrow mb-3">Your doctor, in English</p>
            <h2 className="font-display mb-5 text-4xl leading-[1.05] md:text-[52px]">A doctor who knows you, one message away</h2>
            <p className="mb-6 leading-relaxed text-stone">
              Video consultations with English-speaking doctors, home visits when you need them, lab tests collected at home and every record in one place.
              If you already have a Brazilian or international health plan, we book inside your network and go with you.
            </p>
            <ul className="mb-7 space-y-2 text-[15px]">
              {["Family doctor in English, by video", "Home or clinic visits, with a bilingual companion", "Lab tests collected at home", "Specialists and second opinions, in São Paulo if needed"].map((x) => (
                <li key={x} className="flex gap-2"><span className="text-green-dark">✓</span>{x}</li>
              ))}
            </ul>
            <p className="text-sm text-stone">Care powered by <b className="text-ink">Lidera Health</b>. Your medical record stays with your doctors; the concierge only sees dates and addresses.</p>
          </div>
        </div>
      </section>

      {/* SPECIAL TREATMENTS */}
      <section className="bg-sky py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow mb-3">Special treatments</p>
            <h2 className="font-display mb-4 text-4xl leading-[1.05] md:text-5xl">Longevity, hair restoration and specialist programs</h2>
            <p className="leading-relaxed text-stone">
              Doctors we trust, by private consultation. Prescriptions prepared by our partner compounding pharmacy and delivered to your door.
              Tell us what you are looking for; the details stay between you and your doctor.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-md bg-sand p-8">
            <p className="font-display text-[28px] leading-tight">Private consultation</p>
            <p className="text-[15px] text-stone">First conversation by video, in English. We arrange travel to São Paulo when a visit is needed.</p>
            <a href={whatsappHref("wellness, special treatments")} className="btn btn-blue">Ask privately</a>
          </div>
        </div>
      </section>

      {/* ISLAND FLAVOURS */}
      <section className="wrap py-24">
        <div className="mb-10 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-3">Island flavours</p>
            <h2 className="font-display text-4xl leading-[1.05] md:text-[52px]">Eat like the island</h2>
          </div>
          <p className="leading-relaxed text-stone">
            Fruits you have never tasted, fish caught this morning, oysters from Ribeirão da Ilha. Our nutritionist builds your plan with local food and walks the market with you.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-md">
            <Image src={lifestyle.oysters} alt="Fresh oysters on ice" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(10,46,79,.85))] p-6 text-sand">
              <p className="font-display text-[28px]">Oysters, shrimp and the tainha season</p>
              <p className="text-sm text-mist-blue">Ribeirão da Ilha oysters, Lagoa shrimp, and mullet in the autumn. A fish class at home with a partner chef.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="relative col-span-2 min-h-[220px] overflow-hidden rounded-md sm:col-span-3">
              <Image src={lifestyle.fruits} alt="Tropical fruit at a market stall" fill className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
              <span className="tag absolute left-4 top-4 !border-sand bg-sand/90">A morning at the market with our nutritionist</span>
            </div>
            {fruits.map((f) => (
              <div key={f.n} className="rounded-md bg-mist p-5">
                <p className="font-display text-2xl">{f.n}</p>
                <p className="mt-1 text-sm text-stone">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MIND AND BODY */}
      <section className="bg-mist py-24">
        <div className="wrap">
          <p className="eyebrow mb-3">Mind and body</p>
          <h2 className="font-display mb-10 text-4xl leading-[1.05] md:text-[52px]">Move, breathe, recover</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {mindBody.map((m) => (
              <article key={m.t} className="overflow-hidden rounded-md bg-sand">
                <div className="relative aspect-[4/5]">
                  <Image src={m.img} alt="" fill className="object-cover" sizes="(min-width: 1024px) 20vw, 50vw" />
                </div>
                <div className="p-5">
                  <h3 className="mb-1 font-semibold">{m.t}</h3>
                  <p className="text-sm text-stone">{m.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NATURE */}
      <section className="relative overflow-hidden bg-ink py-24 text-sand">
        <Image src={images.rock} alt="" fill className="object-cover opacity-30" sizes="100vw" />
        <div className="wrap relative max-w-3xl text-center">
          <p className="eyebrow mb-3 !text-green-light">Nature, by invitation</p>
          <h2 className="font-display mb-5 text-4xl leading-[1.1] md:text-5xl">Brazil, more deeply</h2>
          <p className="mb-8 text-lg leading-relaxed text-mist-blue">
            For those who want to know Brazil more deeply, we make quiet introductions to people who keep its traditions.
          </p>
          <a href={whatsappHref("wellness, nature")} className="btn btn-light">Start a private conversation</a>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="wrap scroll-mt-20 py-24">
        <p className="eyebrow mb-3">Packages</p>
        <h2 className="font-display mb-10 text-4xl leading-[1.05] md:text-[52px]">Start where it fits</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.t} className={`flex flex-col gap-3 overflow-hidden rounded-lg p-8 pt-0 ${p.featured ? "bg-blue text-sand" : "border border-line"}`}>
              <div className="relative -mx-8 mb-3 aspect-[16/9]">
                <Image src={p.img} alt="" fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              {p.featured && <span className="tag self-start !border-green-light !text-green-light">Most chosen</span>}
              <h3 className="font-display text-[34px] leading-tight">{p.t}</h3>
              <p className={`text-[15px] ${p.featured ? "text-green-light" : "text-green-dark"}`}>{p.p}</p>
              <p className={`text-[15px] leading-relaxed ${p.featured ? "text-mist-blue" : "text-stone"}`}>{p.d}</p>
              <a href={whatsappHref(`wellness, ${p.t}`)} className={`btn mt-auto self-start ${p.featured ? "btn-green" : ""}`}>Talk to us</a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-stone">Buying a home with us? The arrival health check-in comes with your six months of Concierge.</p>
      </section>

      {/* SPONSORED */}
      <section aria-label="Sponsored" className="wrap pb-24">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-sky p-8">
          <div>
            <span className="tag">Sponsored · Partner spa or clinic</span>
            <p className="font-display mt-3 text-[28px]">One partner at a time, always labelled</p>
          </div>
          <Link href="/en/partners" className="btn">Become the featured partner</Link>
        </div>
      </section>

      {/* CLOSE */}
      <section className="bg-mist py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="font-display max-w-2xl text-4xl leading-[1.1] md:text-[44px]">Tell us how you want to feel here. We will put the people around you.</h2>
          <a href={whatsappHref("wellness page")} className="btn btn-blue min-h-[52px] px-8">Talk to us</a>
        </div>
      </section>
    </>
  );
}
