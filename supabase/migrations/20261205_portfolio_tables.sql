create table if not exists public.portfolio_progress (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 120),
  caption text not null default '' check (char_length(caption) <= 2000),
  media_type text not null check (media_type in ('image', 'video')),
  mime_type text not null,
  storage_path text not null unique,
  created_at timestamptz not null default now()
);

alter table public.portfolio_progress enable row level security;

create table if not exists public.portfolio_contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) <= 160),
  service text not null check (char_length(service) between 1 and 120),
  message text not null check (char_length(message) between 20 and 2000),
  created_at timestamptz not null default now()
);

alter table public.portfolio_contact_enquiries enable row level security;
