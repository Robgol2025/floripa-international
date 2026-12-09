"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions/leads";

const initial: LeadState = { ok: false, message: "" };

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(submitLead, initial);
  if (state.ok) return <p className="text-base">You are on the list. The next letter arrives on Friday.</p>;
  return (
    <form action={action} className="flex max-w-[520px] flex-1 basis-[380px] flex-wrap gap-3">
      <input type="hidden" name="name" value="Newsletter subscriber" />
      <input type="hidden" name="interest" value="newsletter" />
      <input type="hidden" name="source_page" value="/en#newsletter" />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex-1 basis-60 text-xs text-stone">
        Email
        <input name="email" type="email" required placeholder="you@example.com" className="mt-1.5 block min-h-12 w-full rounded-full border border-[#B3CBE0] bg-sand px-4 text-[15px] text-ink focus:border-blue focus:outline-none" />
      </label>
      <button disabled={pending} className="btn btn-blue min-h-12 self-end px-7 disabled:opacity-60">{pending ? "Sending…" : "Subscribe"}</button>
      {state.message && <p className="w-full text-sm text-red-700">{state.message}</p>}
    </form>
  );
}
