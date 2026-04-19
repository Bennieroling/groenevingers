create extension if not exists "pgcrypto";

create type public.seed_difficulty as enum ('easy', 'moderate', 'challenging');
create type public.batch_status as enum ('active', 'completed', 'failed');
create type public.issue_type as enum (
  'none',
  'nothing_grows',
  'mold_on_soil',
  'weak_seedlings',
  'yellow_leaves',
  'bad_smell_rot',
  'too_wet',
  'too_dry',
  'transplant_timing'
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', 'Shared Garden')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Shared Garden',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'es')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.seed_types (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_es text not null,
  difficulty public.seed_difficulty not null,
  ideal_temp_c_min numeric(4, 1),
  ideal_temp_c_max numeric(4, 1),
  germination_days_min integer,
  germination_days_max integer,
  watering_summary text,
  light_summary text,
  sort_order integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint seed_types_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint seed_types_temp_range check (
    ideal_temp_c_min is null
    or ideal_temp_c_max is null
    or ideal_temp_c_min <= ideal_temp_c_max
  ),
  constraint seed_types_germination_range check (
    germination_days_min is null
    or germination_days_max is null
    or germination_days_min <= germination_days_max
  ),
  constraint seed_types_sort_order_positive check (sort_order > 0)
);

create table public.seed_guides (
  id uuid primary key default gen_random_uuid(),
  seed_type_id uuid not null references public.seed_types (id) on delete cascade,
  locale text not null check (locale in ('en', 'es')),
  overview text not null,
  watering text not null,
  light text not null,
  temperature text not null,
  sowing text not null,
  germination text not null,
  transplanting text not null,
  mistakes text not null,
  troubleshooting text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint seed_guides_seed_locale_unique unique (seed_type_id, locale)
);

create table public.seed_timeline_steps (
  id uuid primary key default gen_random_uuid(),
  seed_type_id uuid not null references public.seed_types (id) on delete cascade,
  locale text not null check (locale in ('en', 'es')),
  day_start integer not null check (day_start >= 0),
  day_end integer check (day_end is null or day_end >= day_start),
  title text not null,
  description text not null,
  checklist_items jsonb not null default '[]'::jsonb,
  sort_order integer not null check (sort_order > 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint seed_timeline_steps_seed_locale_order_unique unique (seed_type_id, locale, sort_order)
);

create table public.planting_batches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  seed_type_id uuid not null references public.seed_types (id) on delete restrict,
  title text,
  planted_on date not null,
  container_count integer not null check (container_count > 0),
  seeds_per_container integer not null check (seeds_per_container > 0),
  status public.batch_status not null default 'active',
  notes text,
  germination_started_at date,
  completed_at date,
  failed_at date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint planting_batches_title_length check (title is null or char_length(trim(title)) between 1 and 120),
  constraint planting_batches_completion_dates check (
    (status = 'completed' and completed_at is not null and failed_at is null)
    or (status = 'failed' and failed_at is not null and completed_at is null)
    or (status = 'active' and completed_at is null and failed_at is null)
  )
);

create table public.batch_logs (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.planting_batches (id) on delete cascade,
  log_date date not null,
  checklist_completed boolean not null default false,
  observation text,
  issue_type public.issue_type not null default 'none',
  transplant_done boolean not null default false,
  germination_seen boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint batch_logs_unique_per_day unique (batch_id, log_date)
);

create index seed_types_sort_order_idx on public.seed_types (sort_order);
create index seed_guides_seed_type_locale_idx on public.seed_guides (seed_type_id, locale);
create index seed_timeline_steps_seed_type_locale_day_idx on public.seed_timeline_steps (seed_type_id, locale, day_start, sort_order);
create index planting_batches_user_id_status_idx on public.planting_batches (user_id, status, planted_on desc);
create index planting_batches_seed_type_id_idx on public.planting_batches (seed_type_id);
create index batch_logs_batch_id_log_date_idx on public.batch_logs (batch_id, log_date desc);

create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create trigger set_seed_types_updated_at
before update on public.seed_types
for each row
execute function public.set_updated_at();

create trigger set_seed_guides_updated_at
before update on public.seed_guides
for each row
execute function public.set_updated_at();

create trigger set_seed_timeline_steps_updated_at
before update on public.seed_timeline_steps
for each row
execute function public.set_updated_at();

create trigger set_planting_batches_updated_at
before update on public.planting_batches
for each row
execute function public.set_updated_at();

create trigger set_batch_logs_updated_at
before update on public.batch_logs
for each row
execute function public.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.seed_types enable row level security;
alter table public.seed_guides enable row level security;
alter table public.seed_timeline_steps enable row level security;
alter table public.planting_batches enable row level security;
alter table public.batch_logs enable row level security;

create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "seed_types_read_authenticated"
on public.seed_types
for select
to authenticated
using (true);

create policy "seed_guides_read_authenticated"
on public.seed_guides
for select
to authenticated
using (true);

create policy "seed_timeline_steps_read_authenticated"
on public.seed_timeline_steps
for select
to authenticated
using (true);

create policy "planting_batches_select_own"
on public.planting_batches
for select
to authenticated
using (auth.uid() = user_id);

create policy "planting_batches_insert_own"
on public.planting_batches
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "planting_batches_update_own"
on public.planting_batches
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "planting_batches_delete_own"
on public.planting_batches
for delete
to authenticated
using (auth.uid() = user_id);

create policy "batch_logs_select_own"
on public.batch_logs
for select
to authenticated
using (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_logs.batch_id
      and b.user_id = auth.uid()
  )
);

create policy "batch_logs_insert_own"
on public.batch_logs
for insert
to authenticated
with check (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_logs.batch_id
      and b.user_id = auth.uid()
  )
);

create policy "batch_logs_update_own"
on public.batch_logs
for update
to authenticated
using (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_logs.batch_id
      and b.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_logs.batch_id
      and b.user_id = auth.uid()
  )
);

create policy "batch_logs_delete_own"
on public.batch_logs
for delete
to authenticated
using (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_logs.batch_id
      and b.user_id = auth.uid()
  )
);

insert into public.seed_types (
  slug,
  name_en,
  name_es,
  difficulty,
  ideal_temp_c_min,
  ideal_temp_c_max,
  germination_days_min,
  germination_days_max,
  watering_summary,
  light_summary,
  sort_order
)
values
  (
    'aloe',
    'Aloe',
    'Aloe',
    'easy',
    21.0,
    26.0,
    14,
    28,
    'Water sparingly and let the surface dry slightly between misting cycles.',
    'Bright light with warmth supports steady succulent germination.',
    1
  ),
  (
    'french-lavender',
    'French Lavender',
    'Lavanda Francesa',
    'moderate',
    18.0,
    24.0,
    14,
    30,
    'Keep the mix lightly moist and avoid dense, soggy conditions.',
    'Strong bright light and airflow are more important than heavy watering.',
    2
  ),
  (
    'carolina-reaper',
    'Carolina Reaper',
    'Carolina Reaper',
    'challenging',
    26.0,
    30.0,
    10,
    25,
    'Maintain even moisture with warmth, but avoid cold wet soil.',
    'High light and sustained heat are critical from germination onward.',
    3
  )
on conflict (slug) do update
set
  name_en = excluded.name_en,
  name_es = excluded.name_es,
  difficulty = excluded.difficulty,
  ideal_temp_c_min = excluded.ideal_temp_c_min,
  ideal_temp_c_max = excluded.ideal_temp_c_max,
  germination_days_min = excluded.germination_days_min,
  germination_days_max = excluded.germination_days_max,
  watering_summary = excluded.watering_summary,
  light_summary = excluded.light_summary,
  sort_order = excluded.sort_order,
  is_active = true,
  updated_at = timezone('utc', now());
