create table if not exists public.checklist_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  name text not null,
  category text not null check (category in ('Trace', 'Dot', 'Color', 'Stitch', 'Bonus Pages')),
  style text not null default '',
  format text not null default '',
  ink_type text not null default '',
  edition text not null default '',
  completed boolean not null default false,
  is_custom boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

alter table public.checklist_items enable row level security;

drop policy if exists "Users can read their own checklist items" on public.checklist_items;
create policy "Users can read their own checklist items"
  on public.checklist_items for select
  using (auth.uid() = user_id);

drop policy if exists "Users can add their own checklist items" on public.checklist_items;
create policy "Users can add their own checklist items"
  on public.checklist_items for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own checklist items" on public.checklist_items;
create policy "Users can update their own checklist items"
  on public.checklist_items for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own custom checklist items" on public.checklist_items;
create policy "Users can delete their own custom checklist items"
  on public.checklist_items for delete
  using (auth.uid() = user_id and is_custom);
