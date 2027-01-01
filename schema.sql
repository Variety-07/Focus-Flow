-- This was ran once in Supabase: SQL Editor
create table user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  subjects jsonb not null default '[]',
  sessions jsonb not null default '[]'
);

-- Each signed-in user can only access their own row
alter table user_data enable row level security;
create policy "own row only" on user_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on user_data to authenticated;

alter table user_data add column daily_goal integer not null default 60;