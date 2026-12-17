create table public.booking_requests (
  id          bigint generated always as identity primary key,
  name        text not null,
  mobile      text not null,
  email       text,
  visit_date  date not null,
  visit_time  text not null,
  plot_number text,
  message     text,
  created_at  timestamptz default now()
);

-- disable RLS since this table is only accessed server-side via service role key
alter table public.booking_requests disable row level security;
