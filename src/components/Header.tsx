"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { nav } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand/95 backdrop-blur">
      <div className="wrap flex min-h-[76px] items-center justify-between gap-6">
        <Link href="/en" aria-label="Floripa International, home" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="Floripa International" width={168} height={56} className="h-14 w-[168px]" />
        </Link>
        <nav aria-label="Main" className="hidden gap-7 text-sm lg:flex">
          {nav.map((n) => {
            const active = !n.href.includes("#") && path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`hover:text-green-dark ${active ? "font-bold" : ""}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden text-[13px] xl:inline" title="Spanish, Chinese, Russian and German coming soon">
            EN · ES · 中文 · RU · DE
          </span>
          <Link href="/en/concierge#request" className="btn btn-blue hidden sm:inline-flex">Talk to concierge</Link>
          <button
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="wrap flex flex-col gap-1 pb-4 lg:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 text-base">
              {n.label}
            </Link>
          ))}
          <Link href="/en/concierge#request" onClick={() => setOpen(false)} className="btn btn-blue mt-2 self-start">Talk to concierge</Link>
        </nav>
      )}
    </header>
  );
}
