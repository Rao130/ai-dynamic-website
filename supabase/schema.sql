-- Run this in the Supabase SQL Editor before enabling the dashboard in production.
create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,80}$'),
  name text not null check (char_length(name) between 2 and 120),
  industry_id text not null check (char_length(industry_id) <= 50),
  config jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.websites enable row level security;
create policy "Owners manage their own websites" on public.websites
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

insert into storage.buckets (id, name, public) values ('website-assets', 'website-assets', false)
  on conflict (id) do nothing;
create policy "Owners upload assets" on storage.objects for insert to authenticated
  with check (bucket_id = 'website-assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Owners read assets" on storage.objects for select to authenticated
  using (bucket_id = 'website-assets' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Owners delete assets" on storage.objects for delete to authenticated
  using (bucket_id = 'website-assets' and (storage.foldername(name))[1] = auth.uid()::text);
