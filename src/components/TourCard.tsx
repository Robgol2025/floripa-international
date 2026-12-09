"use client";

import { useEffect, useState } from "react";

export default function TourCard({ contact, season }: { contact: string; season: boolean }) {
  const [day, setDay] = useState(0);
  const [mode, setMode] = useState<"person" | "video">("person");
  // Dates are computed in the browser only, so the page can be prerendered.
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDays(Array.from({ length: 5 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1)));
  }, []);
  const seg = (on: boolean) => `flex-1 rounded-md py-2 text-sm font-semibold ${on ? "bg-white shadow" : "text-stone"}`;

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,.08)]">
      <p className="text-lg font-bold">{season ? "Check availability" : "Request a tour"}</p>
      <div className="mt-3 flex rounded-lg bg-sand p-1">
        <button onClick={() => setMode("person")} className={seg(mode === "person")}>In person</button>
        <button onClick={() => setMode("video")} className={seg(mode === "video")}>Live video</button>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setDay(i)}
            className={`rounded-lg border py-2 text-center ${day === i ? "border-lagoon bg-lagoon-light" : "border-ink/15 hover:border-ink/40"}`}
          >
            <span className="block text-[10px] uppercase text-stone">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
            <span className="block text-lg font-bold leading-tight">{d.getDate()}</span>
            <span className="block text-[10px] uppercase text-stone">{d.toLocaleDateString("en-US", { month: "short" })}</span>
          </button>
        ))}
      </div>
      <a href={contact} className="mt-4 block rounded-lg bg-lagoon py-3 text-center text-sm font-bold text-white hover:bg-ink">
        {mode === "video" ? "Request a live video tour" : season ? "Request dates" : "Request a tour"}
      </a>
      <p className="mt-2 text-center text-xs text-stone">It&apos;s free, with no obligation. Cancel anytime.</p>
      <a href={contact} className="mt-4 block rounded-lg border border-lagoon py-3 text-center text-sm font-bold text-lagoon hover:bg-lagoon-light">
        Contact agent
      </a>
      <div className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg text-white">FR</div>
        <div className="text-sm">
          <p className="font-semibold">Felipe Reis</p>
          <p className="text-xs text-stone">Floripa International · Replies in English, Spanish and Portuguese</p>
        </div>
      </div>
    </div>
  );
}
