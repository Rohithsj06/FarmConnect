/*
# Product image storage bucket

1. New storage bucket
- `product-images` (public read) — product photos uploaded by farmers.
- Objects are stored under a folder named with the farmer's user id:
  `{farmer_id}/{timestamp}-{filename}`.

2. Security (storage.objects policies)
- Public SELECT: anyone can view product images (needed to display them on the site).
- INSERT: authenticated users only, and only inside their own folder — the first path
  segment must equal auth.uid(). Farmers cannot write into another farmer's folder.
- UPDATE / DELETE: same folder restriction, so a farmer can only replace or remove
  their own uploaded images.
- Bucket creation is idempotent (ON CONFLICT DO NOTHING); policies drop-first.

3. Notes
- RLS is inherently enabled on storage.objects (platform-managed).
- Existing database records, accounts and admin permissions are unchanged.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "product_images_public_read" ON storage.objects;
CREATE POLICY "product_images_public_read" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "product_images_farmer_insert" ON storage.objects;
CREATE POLICY "product_images_farmer_insert" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "product_images_farmer_update" ON storage.objects;
CREATE POLICY "product_images_farmer_update" ON storage.objects
FOR UPDATE TO authenticated
USING (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = auth.uid()::text
)
WITH CHECK (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "product_images_farmer_delete" ON storage.objects;
CREATE POLICY "product_images_farmer_delete" ON storage.objects
FOR DELETE TO authenticated
USING (
  bucket_id = 'product-images'
  AND (storage.foldername(name))[1] = auth.uid()::text
);
