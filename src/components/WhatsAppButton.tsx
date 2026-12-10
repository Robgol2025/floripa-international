import { whatsappHref } from "@/lib/site";

export default function WhatsAppButton({ context = "the website" }: { context?: string }) {
  return (
    <a
      href={whatsappHref(context)}
      aria-label="Chat with the concierge"
      className="fixed bottom-6 right-6 z-50 flex min-h-[52px] items-center gap-2.5 rounded-full bg-green px-[22px] text-sm font-semibold text-ink shadow-[0_8px_24px_rgba(10,46,79,.25)] transition hover:bg-green-light"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
      Concierge
    </a>
  );
}
