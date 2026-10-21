-- Public bucket for logos, signatures, and added images; 2 MB limit; raster types only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'certificate-assets',
    'certificate-assets',
    true,
    2097152,
    array['image/webp', 'image/png', 'image/jpeg', 'image/gif']
)
on conflict (id) do nothing;

-- Signed-in users can upload only into a folder named after their user id
create policy "Assets: upload to own folder"
    on storage.objects for insert to authenticated
    with check (
        bucket_id = 'certificate-assets'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    );

-- Signed-in users can delete only their own files
create policy "Assets: delete own"
    on storage.objects for delete to authenticated
    using (
        bucket_id = 'certificate-assets'
        and (storage.foldername(name))[1] = (select auth.uid())::text
    );