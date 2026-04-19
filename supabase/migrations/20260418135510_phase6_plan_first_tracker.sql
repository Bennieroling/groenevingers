create table public.batch_task_completions (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.planting_batches (id) on delete cascade,
  log_date date not null,
  task_key text not null,
  task_label text not null,
  task_index integer not null check (task_index >= 0),
  completed_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  constraint batch_task_completions_unique_per_task unique (batch_id, log_date, task_key)
);

create index batch_task_completions_batch_date_idx on public.batch_task_completions (batch_id, log_date desc);
create index batch_task_completions_completed_at_idx on public.batch_task_completions (completed_at desc);

alter table public.batch_task_completions enable row level security;

create policy "batch_task_completions_select_own"
on public.batch_task_completions
for select
to authenticated
using (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_task_completions.batch_id
      and b.user_id = auth.uid()
  )
);

create policy "batch_task_completions_insert_own"
on public.batch_task_completions
for insert
to authenticated
with check (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_task_completions.batch_id
      and b.user_id = auth.uid()
  )
);

create policy "batch_task_completions_delete_own"
on public.batch_task_completions
for delete
to authenticated
using (
  exists (
    select 1
    from public.planting_batches b
    where b.id = batch_task_completions.batch_id
      and b.user_id = auth.uid()
  )
);

insert into public.batch_task_completions (
  batch_id,
  log_date,
  task_key,
  task_label,
  task_index
)
select
  log_rows.batch_id,
  log_rows.log_date,
  format(
    'step:%s:%s:%s',
    log_rows.day_start,
    coalesce(log_rows.day_end::text, 'open'),
    log_rows.task_index
  ),
  log_rows.task_label,
  log_rows.task_index
from (
  select
    bl.batch_id,
    bl.log_date,
    sts.day_start,
    sts.day_end,
    checklist.item as task_label,
    checklist.ordinality - 1 as task_index
  from public.batch_logs bl
  join public.planting_batches pb
    on pb.id = bl.batch_id
  join public.seed_timeline_steps sts
    on sts.seed_type_id = pb.seed_type_id
   and sts.locale = 'en'
   and ((bl.log_date - pb.planted_on) >= sts.day_start)
   and (sts.day_end is null or (bl.log_date - pb.planted_on) <= sts.day_end)
  cross join lateral jsonb_array_elements_text(sts.checklist_items) with ordinality as checklist(item, ordinality)
  where bl.checklist_completed = true
) as log_rows
on conflict (batch_id, log_date, task_key) do nothing;
