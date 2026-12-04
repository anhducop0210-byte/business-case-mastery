-- Góp ý của người dùng. Ghi chỉ qua hàm submit_feedback, đọc/xoá chỉ admin.
CREATE TABLE IF NOT EXISTS public.feedback (
  id bigserial PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  name text, email text, phone text,
  message text NOT NULL CHECK (char_length(message) BETWEEN 3 AND 2000),
  route text CHECK (char_length(route) <= 120),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.feedback FROM anon, authenticated;
GRANT SELECT, DELETE ON public.feedback TO authenticated;
DROP POLICY IF EXISTS feedback_admin_read ON public.feedback;
CREATE POLICY feedback_admin_read ON public.feedback FOR SELECT TO authenticated USING (public.is_admin());
DROP POLICY IF EXISTS feedback_admin_delete ON public.feedback;
CREATE POLICY feedback_admin_delete ON public.feedback FOR DELETE TO authenticated USING (public.is_admin());

CREATE OR REPLACE FUNCTION public.submit_feedback(p_message text, p_anonymous boolean DEFAULT true, p_name text DEFAULT NULL, p_route text DEFAULT NULL)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid uuid := CASE WHEN coalesce(p_anonymous, true) THEN NULL ELSE auth.uid() END;
  v_me public.profiles%ROWTYPE;
BEGIN
  -- Chặn spam hàng loạt
  IF (SELECT count(*) FROM public.feedback WHERE created_at > now() - interval '1 minute') >= 20 THEN
    RAISE EXCEPTION 'too many requests';
  END IF;
  IF v_uid IS NOT NULL THEN SELECT * INTO v_me FROM public.profiles WHERE id = v_uid; END IF;
  INSERT INTO public.feedback (user_id, name, email, phone, message, route)
  VALUES (v_uid,
    CASE WHEN v_uid IS NULL THEN NULL ELSE left(coalesce(nullif(btrim(p_name), ''), v_me.full_name, v_me.display_name), 80) END,
    v_me.email, v_me.phone, btrim(p_message), left(p_route, 120));
END $$;
REVOKE EXECUTE ON FUNCTION public.submit_feedback(text, boolean, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_feedback(text, boolean, text, text) TO anon, authenticated;
