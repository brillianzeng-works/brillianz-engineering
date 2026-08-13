ALTER TABLE public.media
  ADD COLUMN IF NOT EXISTS featured boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS caption text,
  ADD COLUMN IF NOT EXISTS project_slug text,
  ADD COLUMN IF NOT EXISTS service_slug text;

DROP POLICY IF EXISTS "Site media is readable" ON storage.objects;
CREATE POLICY "Site media is readable" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'site-media');

DROP POLICY IF EXISTS "Admins upload site media" ON storage.objects;
CREATE POLICY "Admins upload site media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins update site media" ON storage.objects;
CREATE POLICY "Admins update site media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'site-media' AND public.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'site-media' AND public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins delete site media" ON storage.objects;
CREATE POLICY "Admins delete site media" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'site-media' AND public.has_role(auth.uid(), 'admin'));