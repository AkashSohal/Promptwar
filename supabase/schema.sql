-- =============================================================================
-- MarketMate AI — Supabase schema
-- Run this file in the Supabase SQL editor (dashboard → SQL → New query).
-- It is idempotent: safe to re-run.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- profiles
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- -----------------------------------------------------------------------------
-- businesses (one business profile per account)
-- -----------------------------------------------------------------------------
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null default '',
  description text not null default '',
  location text not null default '',
  target_audience text not null default '',
  price_range text not null default '',
  platforms text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists businesses_user_id_key on public.businesses (user_id);

alter table public.businesses enable row level security;

drop policy if exists "Users manage own business" on public.businesses;
create policy "Users manage own business"
  on public.businesses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- products
-- -----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  description text,
  price numeric(12, 2),
  created_at timestamptz not null default now()
);

create index if not exists products_business_id_idx on public.products (business_id);
create index if not exists products_user_id_idx on public.products (user_id);

alter table public.products enable row level security;

drop policy if exists "Users manage own products" on public.products;
create policy "Users manage own products"
  on public.products for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- campaigns
-- -----------------------------------------------------------------------------
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  objective text not null default 'Brand awareness',
  channel text not null default 'Instagram',
  status text not null default 'draft'
    check (status in ('draft', 'scheduled', 'active', 'completed', 'paused')),
  budget numeric(12, 2) not null default 0,
  start_date date,
  end_date date,
  description text,
  offer_code text,
  discount_percent numeric(5, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists campaigns_business_id_idx on public.campaigns (business_id);
create index if not exists campaigns_user_id_idx on public.campaigns (user_id);
create unique index if not exists campaigns_offer_code_key
  on public.campaigns (business_id, offer_code)
  where offer_code is not null;

alter table public.campaigns enable row level security;

drop policy if exists "Users manage own campaigns" on public.campaigns;
create policy "Users manage own campaigns"
  on public.campaigns for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- generated_content
-- -----------------------------------------------------------------------------
create table if not exists public.generated_content (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  campaign_id uuid references public.campaigns (id) on delete set null,
  platform text not null,
  format text not null,
  tone text not null,
  goal text not null,
  topic text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists generated_content_business_id_idx on public.generated_content (business_id);
create index if not exists generated_content_user_id_idx on public.generated_content (user_id);

alter table public.generated_content enable row level security;

drop policy if exists "Users manage own content" on public.generated_content;
create policy "Users manage own content"
  on public.generated_content for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- campaign_analytics
-- -----------------------------------------------------------------------------
create table if not exists public.campaign_analytics (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  date date not null default current_date,
  reach integer not null default 0,
  impressions integer not null default 0,
  clicks integer not null default 0,
  engagements integer not null default 0,
  conversions integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists campaign_analytics_business_id_idx on public.campaign_analytics (business_id);
create index if not exists campaign_analytics_campaign_id_idx on public.campaign_analytics (campaign_id);
create unique index if not exists campaign_analytics_unique_day
  on public.campaign_analytics (campaign_id, date);

alter table public.campaign_analytics enable row level security;

drop policy if exists "Users manage own analytics" on public.campaign_analytics;
create policy "Users manage own analytics"
  on public.campaign_analytics for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- updated_at helper
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

drop trigger if exists campaigns_set_updated_at on public.campaigns;
create trigger campaigns_set_updated_at
  before update on public.campaigns
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- auto-create a profile whenever a user signs up
-- -----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- API permissions (RLS still restricts rows to the owning user)
-- -----------------------------------------------------------------------------
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.businesses to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.campaigns to authenticated;
grant select, insert, update, delete on public.generated_content to authenticated;
grant select, insert, update, delete on public.campaign_analytics to authenticated;
