"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import ConciergeForm from "./ConciergeForm";
import { fmtBRL, type Listing } from "@/lib/format";

/*
 * Demo of the AI concierge interview. Scripted for now: the real agent (phase 2) will read the
 * newcomer's own words, ask follow-ups and match homes and services from the database.
 */

type Step = { key: string; q: string; options: string[]; multi?: boolean };

const steps: Step[] = [
  { key: "who", q: "Who is coming with you?", options: ["Just me", "A couple", "Family with kids", "Family with a baby on the way"] },
  { key: "stay", q: "How long do you plan to stay?", options: ["A season (3–4 months)", "Moving for good", "Not sure yet"] },
  { key: "home", q: "Would you rather buy or rent?", options: ["Buy", "Rent for the season", "Rent first, then buy"] },
  { key: "area", q: "What kind of place feels like you?", options: ["Beach and surf", "Lagoon life", "Quiet and nature", "Close to the city"] },
  {
    key: "help",
    q: "What should we take off your plate? Pick all that apply, or tell me you have it covered.",
    options: ["Visa and residency", "Doctors and health plan", "School", "A car", "A driver", "Bank, CPF and Pix", "Nothing, I have it covered"],
    multi: true,
  },
];

const areaMatch: Record<string, string[]> = {
  "Beach and surf": ["Campeche", "Novo Campeche", "Morro das Pedras", "Praia Mole", "Armação"],
  "Lagoon life": ["Lagoa da Conceição"],
  "Quiet and nature": ["Armação", "Morro das Pedras", "Rio Tavares", "Santo Antônio de Lisboa"],
  "Close to the city": ["Beira-Mar Norte", "Santo Antônio de Lisboa", "Rio Tavares"],
};

const serviceText: Record<string, string> = {
  "Visa and residency": "Intro to our partner immigration lawyer and the step-by-step visa guide.",
  "Doctors and health plan": "Doctors booked on your plan, with someone who goes with you and translates.",
  School: "A shortlist of bilingual schools near your home, visits booked.",
  "A car": "Car subscription or purchase, insurance and paperwork handled.",
  "A driver": "A verified executive driver on call.",
  "Bank, CPF and Pix": "CPF in one visit, bank account and Pix set up.",
};

type Msg = { from: "ai" | "you"; text: string };

export default function AiInterview({ listings }: { listings: Listing[] }) {
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "ai", text: "Hi, I'm the Floripa International concierge. Tell me about your move in your own words, or answer a few quick questions and I'll match a home and the help you need." },
    { from: "ai", text: steps[0].q },
  ]);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [story, setStory] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const done = step >= steps.length;

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  useEffect(() => {
    const onAsk = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      if (t) {
        setStory(t);
        setMsgs((m) => [...m, { from: "you", text: t }, { from: "ai", text: "Thank you, that helps. A few quick questions so I get it right." }, { from: "ai", text: steps[step]?.q ?? "" }]);
      }
    };
    window.addEventListener("fi-ask", onAsk);
    return () => window.removeEventListener("fi-ask", onAsk);
  }, [step]);

  function answer(values: string[]) {
    if (!values.length || done) return;
    const s = steps[step];
    const next = step + 1;
    setAnswers((a) => ({ ...a, [s.key]: values }));
    setMsgs((m) => [
      ...m,
      { from: "you", text: values.join(", ") },
      next < steps.length ? { from: "ai", text: steps[next].q } : { from: "ai", text: "Here is a first plan for you. Send it to the team and a person on the island picks it up." },
    ]);
    setPicked([]);
    setText("");
    setStep(next);
  }

  function restart() {
    setAnswers({});
    setPicked([]);
    setStory("");
    setStep(0);
    setMsgs([{ from: "ai", text: "Let's start again. " + steps[0].q }]);
  }

  const matches = useMemo(() => {
    if (!done) return [];
    const wantsBuy = answers.home?.[0] === "Buy" || answers.home?.[0] === "Rent first, then buy";
    const wantsRent = answers.home?.[0] !== "Buy";
    const areas = areaMatch[answers.area?.[0] ?? ""] ?? [];
    const kids = (answers.who?.[0] ?? "").includes("Family");
    const score = (l: Listing) =>
      (areas.includes(l.neighborhood) ? 3 : 0) + (kids && l.beds >= 4 ? 1 : 0) + ((l.type === "sale" && wantsBuy) || (l.type === "season" && wantsRent) ? 2 : 0);
    return [...listings].sort((a, b) => score(b) - score(a)).slice(0, 3);
  }, [done, answers, listings]);

  const services = (answers.help ?? []).filter((h) => serviceText[h]);
  const summary = [
    story && `In my words: ${story}`,
    ...steps.map((s) => (answers[s.key] ? `${s.q} ${answers[s.key].join(", ")}` : "")),
    matches.length ? `Homes I liked: ${matches.map((m) => m.title).join("; ")}` : "",
  ].filter(Boolean).join("\n");

  const s = steps[step];
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex h-[560px] flex-col overflow-hidden rounded-xl bg-sand shadow-[0_12px_32px_rgba(10,46,79,.12)]">
        <div className="flex items-center gap-3 border-b border-line px-5 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/icon.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <div className="flex-1">
            <p className="text-sm font-semibold">Floripa concierge</p>
            <p className="text-xs text-green-dark">● Online 24/7 · EN · ES · 中文 · RU · DE · PT</p>
          </div>
          <button onClick={restart} className="text-xs text-stone underline underline-offset-2">Restart</button>
        </div>
        <div ref={box} className="flex flex-1 flex-col gap-3 overflow-y-auto p-5" aria-live="polite">
          {msgs.map((m, i) => (
            <div
              key={i}
              className={`max-w-[86%] whitespace-pre-line px-4 py-3 text-[15px] leading-normal ${m.from === "you" ? "self-end rounded-[14px_14px_2px_14px] bg-blue text-sand" : "self-start rounded-[14px_14px_14px_2px] bg-mist"}`}
            >
              {m.text}
            </div>
          ))}
        </div>
        {!done && s && (
          <div className="border-t border-line p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {s.options.map((o) => {
                const on = picked.includes(o);
                return (
                  <button
                    key={o}
                    onClick={() => (s.multi ? setPicked((p) => (on ? p.filter((x) => x !== o) : [...p, o])) : answer([o]))}
                    className={`rounded-full border px-3.5 py-1.5 text-sm ${on ? "border-blue bg-blue text-sand" : "border-[#B3CBE0] hover:border-blue"}`}
                  >
                    {o}
                  </button>
                );
              })}
              {s.multi && picked.length > 0 && (
                <button onClick={() => answer(picked)} className="rounded-full bg-green px-4 py-1.5 text-sm font-medium text-ink">Done →</button>
              )}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); answer(text.trim() ? [text.trim()] : []); }} className="flex gap-2">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Or type your answer…" aria-label="Your answer" className="min-h-11 flex-1 rounded-full border border-[#B3CBE0] bg-white px-4 text-[15px] focus:border-blue focus:outline-none" />
              <button className="btn btn-blue">Send</button>
            </form>
          </div>
        )}
      </div>

      <div>
        {!done ? (
          <div className="flex h-full flex-col justify-center gap-5">
            <p className="eyebrow">How the match works</p>
            <ol className="space-y-4 text-[15px] leading-relaxed text-stone">
              <li><b className="text-ink">1. You tell us your story.</b> Who is coming, for how long, what you already have and what you want help with.</li>
              <li><b className="text-ink">2. The AI reads it.</b> It matches homes, neighbourhoods and only the services you need. No doctor if you have it covered; a car only if you want one.</li>
              <li><b className="text-ink">3. A person on the island takes it from there.</b> Viewings, appointments and the arrival, all booked for you.</li>
            </ol>
            <p className="text-xs text-stone">Preview: scripted demo. The full AI concierge on WhatsApp and the site comes next.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Your first Floripa plan</p>
            <div className="grid gap-3">
              {matches.map((l) => (
                <Link key={l.slug} href={`/en/real-estate/${l.slug}`} className="group flex gap-4 rounded-md bg-sand p-2.5 hover:shadow-md">
                  <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded">
                    <Image src={l.images[0]} alt="" fill className="object-cover" sizes="112px" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[.12em] text-green-dark">{l.neighborhood}</p>
                    <p className="font-display text-xl leading-tight group-hover:text-blue">{l.title}</p>
                    <p className="text-sm text-stone">{fmtBRL(l.priceBRL)}{l.priceUnit ? ` / ${l.priceUnit}` : ""}</p>
                  </div>
                </Link>
              ))}
            </div>
            {services.length > 0 && (
              <ul className="space-y-1.5 text-[15px]">
                {services.map((h) => <li key={h}>✓ <b>{h}.</b> <span className="text-stone">{serviceText[h]}</span></li>)}
              </ul>
            )}
            <ConciergeForm source="/en#start" defaultMessage={summary} compact />
          </div>
        )}
      </div>
    </div>
  );
}
