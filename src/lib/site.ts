export const nav = [
  { href: "/en/real-estate", label: "Real Estate" },
  { href: "/en/concierge", label: "Concierge" },
  { href: "/en/wellness", label: "Wellness" },
  { href: "/en/sports", label: "Sports" },
  { href: "/en/guides", label: "Practical Guides" },
  { href: "/en#live", label: "Live Floripa" },
];

const number = process.env.NEXT_PUBLIC_WHATSAPP ?? "";
export function whatsappHref(context = "the website") {
  const text = encodeURIComponent(`Hi! I found you on Floripa International (${context}).`);
  return number ? `https://wa.me/${number}?text=${text}` : "/en/concierge#request";
}
