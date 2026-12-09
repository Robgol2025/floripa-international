"use client";

import { useState } from "react";

const prompts = ["We're a family of four moving from Austin in March", "Looking for a beach house for the season", "I need a home near a bilingual school"];

export default function HeroAsk() {
  const [text, setText] = useState("");
  function go(t: string) {
    window.dispatchEvent(new CustomEvent("fi-ask", { detail: t }));
    document.getElementById("start")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <div className="max-w-[880px]">
      <form
        onSubmit={(e) => { e.preventDefault(); go(text.trim()); setText(""); }}
        className="flex items-center gap-2 rounded-full bg-sand p-2 pl-6 text-ink shadow-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/icon.svg" alt="" width={28} height={28} className="hidden h-7 w-7 sm:block" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell our AI concierge about your move…"
          aria-label="Tell our AI concierge about your move"
          className="min-h-12 flex-1 bg-transparent text-base placeholder:text-stone focus:outline-none md:text-lg"
        />
        <button className="min-h-12 rounded-full bg-green px-6 text-[15px] font-medium text-ink hover:bg-green-light md:px-8">Start</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {prompts.map((p) => (
          <button key={p} onClick={() => go(p)} className="rounded-full border border-sand/50 px-3.5 py-1.5 text-[13px] text-sand hover:bg-sand/10">
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
