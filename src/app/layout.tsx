import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Floripa International | Your private office in Florianópolis",
    template: "%s | Floripa International",
  },
  description:
    "High-end real estate, relocation, business and lifestyle in Florianópolis, Brazil. Curated by people who have lived abroad and call the island home.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
