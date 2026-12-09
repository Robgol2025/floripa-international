create table public.neighborhoods (
  slug text primary key,
  name text not null,
  summary text,
  lat double precision,
  lng double precision
);

create table public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text,
  description text,
  listing_type text not null check (listing_type in ('sale','season')),
  price_brl numeric not null,
  price_unit text,                 -- null for sale, 'night' or 'month' for season
  bedrooms int,
  bathrooms int,
  area_m2 int,
  neighborhood text references public.neighborhoods(slug),
  lat double precision,
  lng double precision,
  features text[] default '{}',
  images text[] default '{}',
  video_url text,
  tour_url text,
  is_sample boolean not null default false,
  published boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  summary text,
  languages text[] default '{}',
  neighborhoods text[] default '{}',
  price_level text,
  website text,
  image text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.neighborhoods enable row level security;
alter table public.properties enable row level security;
alter table public.partners enable row level security;

create policy "Public read neighborhoods" on public.neighborhoods for select to anon, authenticated using (true);
create policy "Public read published properties" on public.properties for select to anon, authenticated using (published);
create policy "Public read published partners" on public.partners for select to anon, authenticated using (published);

create index properties_published_idx on public.properties (published, listing_type);
