"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions/leads";

const initial: LeadState = { ok: false, message: "" };
const field = "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-stone focus:border-lagoon focus:outline-none";

export default function ConciergeForm({ interest = "concierge", source = "/en/concierge" }: { interest?: string; source?: string }) {
  const [state, action, pending] = useActionState(submitLead, initial);

  if (state.ok) {
    return (
      <div className="rounded-3xl bg-white p-10 shadow-sm">
        <h2 className="font-display text-4xl">Request received</h2>
        <p className="mt-4 text-stone">{state.message}</p>
        {state.code && <p className="mt-6 text-sm">Your reference: <strong>{state.code}</strong></p>}
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2 md:p-10">
      <input type="hidden" name="source_page" value={source} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input name="name" required placeholder="Your name" className={field} />
      <input name="country" placeholder="Where are you coming from?" className={field} />
      <input name="email" type="email" placeholder="Email" className={field} />
      <input name="whatsapp" placeholder="WhatsApp (with country code)" className={field} />
      <select name="interest" defaultValue={interest} className={`${field} md:col-span-2`}>
        <option value="concierge">Full relocation and concierge</option>
        <option value="real-estate">Buying or renting a home</option>
        <option value="relocation">Visas and settling in</option>
        <option value="business">Business, coworking or company setup</option>
        <option value="live-well">Experiences: surf, kite, sailing, tennis</option>
      </select>
      <textarea name="message" rows={5} placeholder="Who is coming, when, for how long, and what matters most to you?" className={`${field} md:col-span-2`} />
      {state.message && !state.ok && <p className="text-sm text-red-700 md:col-span-2">{state.message}</p>}
      <button disabled={pending} className="rounded-full bg-lagoon px-8 py-3 text-sm font-medium text-white hover:bg-ink disabled:opacity-60 md:col-span-2 md:justify-self-start">
        {pending ? "Sending..." : "Send to our concierge"}
      </button>
    </form>
  );
}
