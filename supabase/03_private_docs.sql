-- Kho tài liệu riêng tư: chỉ người đã đăng nhập và điền đủ hồ sơ mới đọc được
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS full_name text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS consent_at timestamptz;

CREATE OR REPLACE FUNCTION public.submit_profile(p_name text, p_phone text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_name text := btrim(coalesce(p_name, ''));
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'login required'; END IF;
  IF char_length(v_name) NOT BETWEEN 2 AND 80 THEN RAISE EXCEPTION 'invalid name'; END IF;
  IF v_phone !~ '^(0|\+84)[0-9]{9}$' THEN RAISE EXCEPTION 'invalid phone'; END IF;
  UPDATE public.profiles SET full_name = v_name, phone = v_phone, consent_at = now() WHERE id = auth.uid();
END $$;

CREATE OR REPLACE FUNCTION public.has_full_profile()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND full_name IS NOT NULL AND phone IS NOT NULL AND consent_at IS NOT NULL);
$$;

REVOKE EXECUTE ON FUNCTION public.submit_profile(text, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.has_full_profile() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_profile(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_full_profile() TO authenticated;

INSERT INTO storage.buckets (id, name, public) VALUES ('docs', 'docs', false)
ON CONFLICT (id) DO UPDATE SET public = false;

DROP POLICY IF EXISTS docs_read ON storage.objects;
CREATE POLICY docs_read ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'docs' AND (public.has_full_profile() OR public.is_admin()));
DROP POLICY IF EXISTS docs_admin_insert ON storage.objects;
CREATE POLICY docs_admin_insert ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'docs' AND public.is_admin());
DROP POLICY IF EXISTS docs_admin_update ON storage.objects;
CREATE POLICY docs_admin_update ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'docs' AND public.is_admin()) WITH CHECK (bucket_id = 'docs' AND public.is_admin());

CREATE OR REPLACE VIEW public.v_admin_user_overview WITH (security_invoker = true) AS
SELECT p.id, p.display_name, p.email, p.role, p.last_section, p.created_at, p.updated_at,
  (SELECT count(*) FROM public.user_module_progress m WHERE m.user_id = p.id AND m.completed) AS modules_done,
  (SELECT count(*) FROM public.user_case_attempts c WHERE c.user_id = p.id) AS case_attempts,
  (SELECT count(*) FROM public.user_quiz_attempts q WHERE q.user_id = p.id) AS quiz_attempts,
  (SELECT coalesce(round(avg(pct)), 0) FROM public.user_quiz_attempts q WHERE q.user_id = p.id) AS avg_quiz_pct,
  (SELECT count(*) FROM public.user_asset_reads r WHERE r.user_id = p.id) AS docs_read,
  p.full_name, p.phone
FROM public.profiles p ORDER BY p.updated_at DESC;
GRANT SELECT ON public.v_admin_user_overview TO authenticated;
