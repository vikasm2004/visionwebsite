-- 1. Create gallery_photos table
create table public.gallery_photos (
  id          bigint generated always as identity primary key,
  url         text not null,
  label       text not null default '',
  cat         text not null default 'general',
  position    int not null default 0,
  created_at  timestamptz default now()
);

grant all on public.gallery_photos to service_role;
grant usage, select on sequence public.gallery_photos_id_seq to service_role;
alter table public.gallery_photos disable row level security;

-- 2. Create storage bucket (run this too)
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict do nothing;

-- Allow service_role full access to storage
create policy "service_role storage access"
  on storage.objects for all
  to service_role
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');
