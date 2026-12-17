-- Enquiries table
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text not null,
  email text,
  plot_number text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz default now()
);

-- Booking requests table
create table if not exists booking_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text not null,
  email text,
  visit_date date not null,
  visit_time text not null,
  plot_number text,
  message text,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz default now()
);

-- Plots table
create table if not exists plots (
  id uuid primary key default gen_random_uuid(),
  plot_number text not null unique,
  dimensions text,
  area_sqft numeric,
  status text not null default 'available' check (status in ('available','reserved','sold')),
  notes text,
  updated_at timestamptz default now()
);

-- Seed plots 1-22
insert into plots (plot_number, status)
select 'Plot ' || n, 'available'
from generate_series(1, 22) as n
on conflict (plot_number) do nothing;

-- Row Level Security
alter table enquiries enable row level security;
alter table booking_requests enable row level security;
alter table plots enable row level security;

create policy "public_insert_enquiries" on enquiries for insert with check (true);
create policy "public_insert_bookings" on booking_requests for insert with check (true);
create policy "public_read_plots" on plots for select using (true);
