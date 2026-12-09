create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  code text unique not null default ('FI-' || to_char(now(), 'YYYY') || '-' || lpad((floor(random()*100000))::int::text, 5, '0')),
  created_at timestamptz not null default now(),
  name text not null,
  email text,
  whatsapp text,
  country text,
  language text default 'en',
  interest text,            -- real-estate, relocation, business, live-well, concierge
  message text,
  source_page text,
  utm jsonb,
  partner text,
  status text not null default 'new' check (status in ('new','introduced','negotiating','closed','paid','lost'))
);

alter table public.leads enable row level security;

drop policy if exists "Visitors can submit leads" on public.leads;
create policy "Visitors can submit leads"
  on public.leads for insert
  to anon, authenticated
  with check (status = 'new' and partner is null);
