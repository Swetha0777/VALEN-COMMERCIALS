-- Storage bucket and scoped RLS policies for VELAN COMMERCIALS product images.
-- Run this migration in the Supabase Dashboard SQL Editor (or via Supabase CLI).

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read access for product-images" on storage.objects;
create policy "Public read access for product-images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'product-images');

drop policy if exists "Authenticated upload access for product-images" on storage.objects;
create policy "Authenticated upload access for product-images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "Authenticated update access for product-images" on storage.objects;
create policy "Authenticated update access for product-images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'product-images')
  with check (bucket_id = 'product-images');

drop policy if exists "Authenticated delete access for product-images" on storage.objects;
create policy "Authenticated delete access for product-images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'product-images');
