"use server";

export type LeadState = { ok: boolean; message: string; code?: string };

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  if (clean(form.get("company"))) return { ok: true, message: "Thank you." }; // honeypot
  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 200);
  const whatsapp = clean(form.get("whatsapp"), 40);
  if (!name || (!email && !whatsapp)) {
    return { ok: false, message: "Please add your name and an email or WhatsApp number." };
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { ok: false, message: "Our form is being set up. Please reach us on WhatsApp." };

  const code = `FI-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      code,
      name,
      email: email || null,
      whatsapp: whatsapp || null,
      country: clean(form.get("country"), 80) || null,
      language: "en",
      interest: clean(form.get("interest"), 40) || "concierge",
      message: clean(form.get("message")) || null,
      source_page: clean(form.get("source_page"), 200) || null,
    }),
  });
  if (!res.ok) return { ok: false, message: "Something went wrong. Please try again or reach us on WhatsApp." };
  return { ok: true, code, message: "Thank you. A member of our team will reply within a few hours." };
}
