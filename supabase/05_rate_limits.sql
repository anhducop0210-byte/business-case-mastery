-- Trần ghi dữ liệu: chặn spam làm đầy database gói free. Chạy lại nhiều lần được.
CREATE INDEX IF NOT EXISTS idx_feedback_created ON public.feedback (created_at DESC);

-- Thống kê: vượt trần thì lặng lẽ bỏ qua, trang web không bị lỗi
CREATE OR REPLACE FUNCTION public.limit_analytics()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  NEW.created_at := now();  -- không cho người gửi tự đặt ngày để né trần
  IF (SELECT count(*) FROM public.analytics_events WHERE created_at > now() - interval '1 minute') >= 600
     OR (SELECT count(*) FROM public.analytics_events WHERE created_at > now() - interval '1 day') >= 20000 THEN
    RETURN NULL;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_analytics_limit ON public.analytics_events;
CREATE TRIGGER trg_analytics_limit BEFORE INSERT ON public.analytics_events
  FOR EACH ROW EXECUTE FUNCTION public.limit_analytics();

-- Góp ý: thêm trần 200 tin mỗi ngày (đã có sẵn trần 20 tin mỗi phút)
CREATE OR REPLACE FUNCTION public.limit_feedback()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.feedback WHERE created_at > now() - interval '1 day') >= 200 THEN
    RAISE EXCEPTION 'too many requests';
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_feedback_limit ON public.feedback;
CREATE TRIGGER trg_feedback_limit BEFORE INSERT ON public.feedback
  FOR EACH ROW EXECUTE FUNCTION public.limit_feedback();

-- Lịch sử làm bài: mỗi tài khoản tối đa 2000 dòng mỗi bảng
CREATE OR REPLACE FUNCTION public.limit_attempts()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n bigint;
BEGIN
  EXECUTE format('SELECT count(*) FROM public.%I WHERE user_id = $1', TG_TABLE_NAME) INTO n USING NEW.user_id;
  IF n >= 2000 THEN RAISE EXCEPTION 'attempt limit reached'; END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_quiz_att_limit ON public.user_quiz_attempts;
CREATE TRIGGER trg_quiz_att_limit BEFORE INSERT ON public.user_quiz_attempts
  FOR EACH ROW EXECUTE FUNCTION public.limit_attempts();
DROP TRIGGER IF EXISTS trg_case_att_limit ON public.user_case_attempts;
CREATE TRIGGER trg_case_att_limit BEFORE INSERT ON public.user_case_attempts
  FOR EACH ROW EXECUTE FUNCTION public.limit_attempts();

REVOKE EXECUTE ON FUNCTION public.limit_analytics(), public.limit_feedback(), public.limit_attempts() FROM PUBLIC, anon, authenticated;
