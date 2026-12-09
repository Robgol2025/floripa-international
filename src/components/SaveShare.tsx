"use client";

import { useState } from "react";

export default function SaveShare() {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const btn = "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white";
  return (
    <div className="flex gap-1">
      <button className={btn} onClick={() => setSaved(!saved)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? "#e0245e" : "none"} stroke={saved ? "#e0245e" : "currentColor"} strokeWidth="2"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.5.7-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>
        {saved ? "Saved" : "Save"}
      </button>
      <button className={btn} onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13" /></svg>
        {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
}
