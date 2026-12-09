# Floripa International

Destination platform for foreigners living in, or moving to, Florianópolis: high-end real estate, relocation, business and lifestyle.

- Plan (Portuguese): https://claude.ai/artifact/VofDBNZ9Tn1AXEnWH6MLsW
- Stack: Next.js 16 (App Router, Cache Components) + Tailwind 4. Next: Payload CMS + Supabase.
- Live data: Open-Meteo forecast and marine APIs, cached 30 minutes (`src/lib/floripa-now.ts`).
- Photos: Unsplash placeholders (`src/lib/images.ts`), to be replaced by our own drone footage.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000 (redirects to /en).

## Structure

- `src/app/[locale]/` pages per language (English first)
- `src/components/` shared UI
- `src/lib/` data and integrations
