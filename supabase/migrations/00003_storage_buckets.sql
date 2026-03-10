-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('avatars', 'avatars', true),
  ('brand-logos', 'brand-logos', true),
  ('cover-images', 'cover-images', true),
  ('product-images', 'product-images', true);

-- Storage RLS policies
CREATE POLICY "avatars_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "avatars_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'avatars' AND auth.uid() IS NOT NULL
  );

CREATE POLICY "avatars_owner_update" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "avatars_owner_delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "brand_logos_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'brand-logos');

CREATE POLICY "brand_logos_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'brand-logos' AND auth.uid() IS NOT NULL
  );

CREATE POLICY "cover_images_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'cover-images');

CREATE POLICY "cover_images_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'cover-images' AND auth.uid() IS NOT NULL
  );

CREATE POLICY "product_images_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "product_images_auth_upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'product-images' AND auth.uid() IS NOT NULL
  );
