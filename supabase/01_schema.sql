-- ============================================================================
-- Business Case Mastery — Supabase PostgreSQL Production Schema & Grading RPCs
-- Hỗ trợ mở rộng hàng trăm Case / Functional tracks, ẩn hoàn toàn đáp án khỏi
-- client trước khi nộp bài, lưu dữ liệu học viên & analytics phía server.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Helper kiểm tra quyền Admin (SECURITY DEFINER để tránh đệ quy RLS)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Học viên',
  email text,
  role text NOT NULL DEFAULT 'learner' CHECK (role IN ('learner', 'admin')),
  last_section text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, email)
  VALUES (
    NEW.id,
    left(COALESCE(NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''), split_part(COALESCE(NEW.email, 'user'), '@', 1)), 120),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.prevent_role_self_escalation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role AND NOT public.is_admin() AND auth.uid() IS NOT NULL THEN
    RAISE EXCEPTION 'Only administrators can change user role';
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_role_guard ON public.profiles;
CREATE TRIGGER trg_profiles_role_guard
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_role_self_escalation();

-- 2. Danh mục nội dung công khai (Public Catalog Tables)
CREATE TABLE IF NOT EXISTS public.tracks (
  id text PRIMARY KEY,
  name_vi text NOT NULL,
  name_en text NOT NULL,
  parent_track text REFERENCES public.tracks(id),
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.modules (
  id text PRIMARY KEY,
  slug text NOT NULL,
  mece_group text NOT NULL CHECK (mece_group IN ('hub', 'learn', 'selfstudy', 'interactive', 'resource')),
  badge text,
  title text NOT NULL,
  category text NOT NULL,
  doc_type text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0,
  added_date date NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.documents (
  id text PRIMARY KEY,
  title text NOT NULL,
  doc_type text NOT NULL,
  category text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  related_modules text[] NOT NULL DEFAULT '{}',
  source_label text,
  source_url text,
  viewer_type text NOT NULL CHECK (viewer_type IN ('pdf-js', 'converted-pdf', 'office-embed')),
  url text NOT NULL,
  preview_url text NOT NULL,
  ext text NOT NULL,
  size_mb numeric(8,2) NOT NULL DEFAULT 0,
  preview_size_mb numeric(8,2),
  difficulty text DEFAULT 'Trung bình',
  added_date date NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.cases (
  id text PRIMARY KEY,
  code text UNIQUE NOT NULL,
  track_id text NOT NULL REFERENCES public.tracks(id),
  industry text NOT NULL,
  difficulty text NOT NULL,
  title_vi text NOT NULL,
  title_en text,
  hook_vi text,
  hook_en text,
  prompt_vi text NOT NULL,
  prompt_en text,
  exhibits_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  exhibits_en_json jsonb,
  tags text[] NOT NULL DEFAULT '{}',
  source_label text,
  source_url text,
  related_modules text[] NOT NULL DEFAULT '{}',
  added_date date NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.case_steps (
  case_id text NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
  step_index int NOT NULL CHECK (step_index >= 0 AND step_index < 12),
  stage text NOT NULL,
  prompt_vi text NOT NULL,
  prompt_en text,
  exhibit_json jsonb,
  exhibit_en_json jsonb,
  choices_public_json jsonb NOT NULL,
  PRIMARY KEY (case_id, step_index)
);

CREATE TABLE IF NOT EXISTS public.quizzes (
  id text PRIMARY KEY,
  quiz_category text NOT NULL CHECK (quiz_category IN ('numerical', 'verbal', 'logical')),
  title text NOT NULL,
  difficulty text NOT NULL DEFAULT 'Trung bình',
  minutes int NOT NULL DEFAULT 10,
  kind_label text,
  tags text[] NOT NULL DEFAULT '{}',
  source_label text,
  source_url text,
  stimulus_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  related_modules text[] NOT NULL DEFAULT '{}',
  added_date date NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.quiz_questions (
  quiz_id text NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_index int NOT NULL CHECK (question_index >= 0),
  tag text,
  prompt text,
  seq text,
  grid_json jsonb,
  matrix_json jsonb,
  ds_statements_json jsonb,
  options_public_json jsonb NOT NULL,
  PRIMARY KEY (quiz_id, question_index)
);

-- 3. Bảng ĐÁP ÁN MẬT (Strict Private — ZERO public SELECT)
CREATE TABLE IF NOT EXISTS public.case_step_answers_secret (
  case_id text NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
  step_index int NOT NULL,
  correct_choice_index int NOT NULL,
  choices_secret_json jsonb NOT NULL,
  choices_secret_en_json jsonb,
  PRIMARY KEY (case_id, step_index)
);

CREATE TABLE IF NOT EXISTS public.case_debriefs_secret (
  case_id text PRIMARY KEY REFERENCES public.cases(id) ON DELETE CASCADE,
  final_answer_vi jsonb NOT NULL,
  final_answer_en jsonb,
  intent_reveal_vi jsonb NOT NULL,
  intent_reveal_en jsonb
);

CREATE TABLE IF NOT EXISTS public.quiz_answers_secret (
  quiz_id text NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_index int NOT NULL,
  correct_index int NOT NULL,
  explain_text text NOT NULL,
  PRIMARY KEY (quiz_id, question_index)
);

-- 4. Bảng Tiến độ & Hoạt động Người dùng
CREATE TABLE IF NOT EXISTS public.user_module_progress (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id text NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  completed boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, module_id)
);

CREATE TABLE IF NOT EXISTS public.user_quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id text NOT NULL,
  quiz_category text NOT NULL,
  mode text NOT NULL DEFAULT 'practice',
  correct int NOT NULL,
  total int NOT NULL,
  pct int NOT NULL CHECK (pct >= 0 AND pct <= 100),
  duration_sec int NOT NULL DEFAULT 0,
  breakdown_json jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.user_quiz_attempts (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.user_case_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  case_id text NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
  score int NOT NULL,
  total_steps int NOT NULL DEFAULT 6,
  selections_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  completed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_case_attempts_user ON public.user_case_attempts (user_id, completed_at DESC);

CREATE TABLE IF NOT EXISTS public.user_asset_reads (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  document_id text NOT NULL REFERENCES public.documents(id) ON DELETE CASCADE,
  read_count int NOT NULL DEFAULT 1,
  first_read_at timestamptz NOT NULL DEFAULT now(),
  last_read_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, document_id)
);

-- 5. Bảng Thống kê Sự kiện (First-Party Analytics)
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id bigserial PRIMARY KEY,
  session_id text NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  event_type text NOT NULL,
  route text,
  target_id text,
  viewport_w int,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_analytics_created ON public.analytics_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON public.analytics_events (event_type, created_at DESC);

-- 6. Bật RLS & Thiết lập Policies
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_step_answers_secret ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_debriefs_secret ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answers_secret ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_case_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_asset_reads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- Catalog public read, admin write
DO $$ DECLARE tbl text; BEGIN
  FOREACH tbl IN ARRAY ARRAY['tracks','modules','documents','cases','case_steps','quizzes','quiz_questions'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS pub_read_%I ON public.%I', tbl, tbl);
    EXECUTE format('CREATE POLICY pub_read_%I ON public.%I FOR SELECT TO anon, authenticated USING (true)', tbl, tbl);
    EXECUTE format('DROP POLICY IF EXISTS adm_write_%I ON public.%I', tbl, tbl);
    EXECUTE format('CREATE POLICY adm_write_%I ON public.%I FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())', tbl, tbl);
  END LOOP;
END $$;

-- Secret tables: ONLY admin (even authenticated learners use RPCs, NEVER raw SELECT)
DO $$ DECLARE stbl text; BEGIN
  FOREACH stbl IN ARRAY ARRAY['case_step_answers_secret','case_debriefs_secret','quiz_answers_secret'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS adm_only_%I ON public.%I', stbl, stbl);
    EXECUTE format('CREATE POLICY adm_only_%I ON public.%I FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())', stbl, stbl);
  END LOOP;
END $$;

-- Profiles: own read/update or admin
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
CREATE POLICY profiles_select_own ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = id OR public.is_admin());
DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- User progress: strictly own user_id or admin read
DROP POLICY IF EXISTS mod_prog_own ON public.user_module_progress;
CREATE POLICY mod_prog_own ON public.user_module_progress FOR ALL TO authenticated
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS quiz_att_own ON public.user_quiz_attempts;
CREATE POLICY quiz_att_own ON public.user_quiz_attempts FOR ALL TO authenticated
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS case_att_own ON public.user_case_attempts;
CREATE POLICY case_att_own ON public.user_case_attempts FOR ALL TO authenticated
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS asset_read_own ON public.user_asset_reads;
CREATE POLICY asset_read_own ON public.user_asset_reads FOR ALL TO authenticated
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id);

-- Analytics: anon + auth INSERT (validated), admin-only SELECT
DROP POLICY IF EXISTS analytics_insert_any ON public.analytics_events;
CREATE POLICY analytics_insert_any ON public.analytics_events FOR INSERT TO anon, authenticated
  WITH CHECK (
    (user_id IS NULL OR user_id = auth.uid())
    AND length(session_id) BETWEEN 4 AND 80
    AND length(event_type) BETWEEN 2 AND 40
  );
DROP POLICY IF EXISTS analytics_select_admin ON public.analytics_events;
CREATE POLICY analytics_select_admin ON public.analytics_events FOR SELECT TO authenticated
  USING (public.is_admin());

-- 7. SERVER-SIDE GRADING & PROGRESS RPCs
-- 7A. Chấm từng bước Case Interview phía server
CREATE OR REPLACE FUNCTION public.grade_case_step(
  p_case_id text,
  p_step_index int,
  p_choice_index int,
  p_lang text DEFAULT 'vi'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_rec record;
  v_choices jsonb;
  v_choice jsonb;
BEGIN
  SELECT correct_choice_index, choices_secret_json, choices_secret_en_json
  INTO v_rec
  FROM public.case_step_answers_secret
  WHERE case_id = p_case_id AND step_index = p_step_index;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Step not found for case % step %', p_case_id, p_step_index;
  END IF;

  v_choices := CASE WHEN p_lang = 'en' AND v_rec.choices_secret_en_json IS NOT NULL
                    THEN v_rec.choices_secret_en_json
                    ELSE v_rec.choices_secret_json END;
  v_choice := v_choices -> p_choice_index;

  RETURN jsonb_build_object(
    'stepIndex', p_step_index,
    'choiceIndex', p_choice_index,
    'isCorrect', (p_choice_index = v_rec.correct_choice_index),
    'feedback', COALESCE(v_choice->>'feedback', ''),
    'dataUnlocked', v_choice->'dataUnlocked',
    'optimalChoiceIndex', v_rec.correct_choice_index
  );
END;
$$;

-- 7B. Hoàn tất & chấm điểm cả 6 bước Case Interview + trả Debrief/IntentReveal
CREATE OR REPLACE FUNCTION public.complete_case_attempt(
  p_case_id text,
  p_selections jsonb,
  p_lang text DEFAULT 'vi'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_debrief record;
  v_step record;
  v_reviews jsonb := '[]'::jsonb;
  v_score int := 0;
  v_total int := 0;
  v_chosen int;
  v_choices jsonb;
  v_picked jsonb;
  v_optimal jsonb;
BEGIN
  FOR v_step IN
    SELECT s.step_index, a.correct_choice_index, a.choices_secret_json, a.choices_secret_en_json
    FROM public.case_steps s
    JOIN public.case_step_answers_secret a
      ON a.case_id = s.case_id AND a.step_index = s.step_index
    WHERE s.case_id = p_case_id
    ORDER BY s.step_index ASC
  LOOP
    v_total := v_total + 1;
    v_chosen := COALESCE((p_selections->>(v_step.step_index))::int, -1);
    IF v_chosen = v_step.correct_choice_index THEN
      v_score := v_score + 1;
    END IF;
    v_choices := CASE WHEN p_lang = 'en' AND v_step.choices_secret_en_json IS NOT NULL
                      THEN v_step.choices_secret_en_json
                      ELSE v_step.choices_secret_json END;
    v_picked := CASE WHEN v_chosen >= 0 THEN v_choices->v_chosen ELSE NULL END;
    v_optimal := v_choices->v_step.correct_choice_index;

    v_reviews := v_reviews || jsonb_build_array(jsonb_build_object(
      'stepIndex', v_step.step_index,
      'chosenIndex', v_chosen,
      'optimalChoiceIndex', v_step.correct_choice_index,
      'isCorrect', (v_chosen = v_step.correct_choice_index),
      'feedback', COALESCE(v_picked->>'feedback', ''),
      'optimalLabel', COALESCE(v_optimal->>'label', '')
    ));
  END LOOP;

  SELECT final_answer_vi, final_answer_en, intent_reveal_vi, intent_reveal_en
  INTO v_debrief
  FROM public.case_debriefs_secret
  WHERE case_id = p_case_id;

  IF v_uid IS NOT NULL AND v_total > 0 THEN
    INSERT INTO public.user_case_attempts (user_id, case_id, score, total_steps, selections_json)
    VALUES (v_uid, p_case_id, v_score, v_total, COALESCE(p_selections, '[]'::jsonb));
  END IF;

  RETURN jsonb_build_object(
    'caseId', p_case_id,
    'score', v_score,
    'totalSteps', v_total,
    'finalAnswer', CASE WHEN p_lang = 'en' AND v_debrief.final_answer_en IS NOT NULL THEN v_debrief.final_answer_en ELSE v_debrief.final_answer_vi END,
    'intentReveal', CASE WHEN p_lang = 'en' AND v_debrief.intent_reveal_en IS NOT NULL THEN v_debrief.intent_reveal_en ELSE v_debrief.intent_reveal_vi END,
    'stepReviews', v_reviews
  );
END;
$$;

-- 7C. Chấm điểm Aptitude Test (đề đơn hoặc Mock Exam 3 mảng) phía server
CREATE OR REPLACE FUNCTION public.grade_quiz_attempt(
  p_quiz_id text,
  p_mode text,
  p_answers jsonb,
  p_duration_sec int DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_item jsonb;
  v_qid text;
  v_qidx int;
  v_chosen int;
  v_ans record;
  v_qcat text;
  v_ok boolean;
  v_correct int := 0;
  v_total int := 0;
  v_pct int := 0;
  v_bd jsonb := '{"numerical":{"correct":0,"total":0},"verbal":{"correct":0,"total":0},"logical":{"correct":0,"total":0}}'::jsonb;
  v_results jsonb := '[]'::jsonb;
  v_att_id uuid;
  v_main_cat text := 'mixed';
BEGIN
  FOR v_item IN SELECT * FROM jsonb_array_elements(COALESCE(p_answers, '[]'::jsonb)) LOOP
    v_qid := v_item->>'quiz_id';
    v_qidx := COALESCE((v_item->>'question_index')::int, -1);
    v_chosen := COALESCE((v_item->>'chosen_index')::int, -1);

    SELECT a.correct_index, a.explain_text, q.quiz_category
    INTO v_ans
    FROM public.quiz_answers_secret a
    JOIN public.quizzes q ON q.id = a.quiz_id
    WHERE a.quiz_id = v_qid AND a.question_index = v_qidx;

    IF FOUND THEN
      v_total := v_total + 1;
      v_ok := (v_chosen = v_ans.correct_index);
      IF v_ok THEN v_correct := v_correct + 1; END IF;
      v_qcat := v_ans.quiz_category;
      IF p_quiz_id <> 'mock' THEN v_main_cat := v_qcat; END IF;

      v_bd := jsonb_set(
        v_bd,
        ARRAY[v_qcat, 'total'],
        to_jsonb(COALESCE((v_bd->v_qcat->>'total')::int, 0) + 1)
      );
      IF v_ok THEN
        v_bd := jsonb_set(
          v_bd,
          ARRAY[v_qcat, 'correct'],
          to_jsonb(COALESCE((v_bd->v_qcat->>'correct')::int, 0) + 1)
        );
      END IF;

      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'quiz_id', v_qid,
        'question_index', v_qidx,
        'chosen_index', v_chosen,
        'correct_index', v_ans.correct_index,
        'is_correct', v_ok,
        'explain', v_ans.explain_text,
        'category', v_qcat
      ));
    END IF;
  END LOOP;

  IF v_total > 0 THEN
    v_pct := round((v_correct::numeric / v_total::numeric) * 100)::int;
  END IF;

  IF v_uid IS NOT NULL AND v_total > 0 THEN
    INSERT INTO public.user_quiz_attempts (user_id, quiz_id, quiz_category, mode, correct, total, pct, duration_sec, breakdown_json)
    VALUES (v_uid, p_quiz_id, v_main_cat, COALESCE(p_mode, 'practice'), v_correct, v_total, v_pct, GREATEST(0, COALESCE(p_duration_sec, 0)), CASE WHEN p_quiz_id = 'mock' THEN v_bd ELSE NULL END)
    RETURNING id INTO v_att_id;
  END IF;

  RETURN jsonb_build_object(
    'attemptId', v_att_id,
    'quizId', p_quiz_id,
    'correct', v_correct,
    'total', v_total,
    'pct', v_pct,
    'breakdown', v_bd,
    'results', v_results
  );
END;
$$;

-- 7D. Ghi tiến độ Module / Đọc tài liệu & Lấy snapshot đồng bộ
CREATE OR REPLACE FUNCTION public.upsert_module_done(p_module_id text, p_completed boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN; END IF;
  INSERT INTO public.user_module_progress (user_id, module_id, completed, updated_at)
  VALUES (auth.uid(), p_module_id, COALESCE(p_completed, true), now())
  ON CONFLICT (user_id, module_id)
  DO UPDATE SET completed = EXCLUDED.completed, updated_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.record_asset_read(p_document_id text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN; END IF;
  INSERT INTO public.user_asset_reads (user_id, document_id, read_count, first_read_at, last_read_at)
  VALUES (auth.uid(), p_document_id, 1, now(), now())
  ON CONFLICT (user_id, document_id)
  DO UPDATE SET read_count = public.user_asset_reads.read_count + 1, last_read_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.get_my_progress_snapshot()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_done jsonb;
  v_scores jsonb;
  v_history jsonb;
  v_cases jsonb;
  v_assets jsonb;
  v_last text;
BEGIN
  IF v_uid IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT last_section INTO v_last FROM public.profiles WHERE id = v_uid;

  SELECT COALESCE(jsonb_object_agg(module_id, true), '{}'::jsonb)
  INTO v_done
  FROM public.user_module_progress
  WHERE user_id = v_uid AND completed = true;

  SELECT COALESCE(jsonb_object_agg(quiz_id, best_pct), '{}'::jsonb)
  INTO v_scores
  FROM (
    SELECT quiz_id, max(pct) AS best_pct
    FROM public.user_quiz_attempts
    WHERE user_id = v_uid
    GROUP BY quiz_id
  ) qmax;

  SELECT COALESCE(jsonb_agg(row_obj ORDER BY created_at ASC), '[]'::jsonb)
  INTO v_history
  FROM (
    SELECT
      jsonb_build_object(
        'attemptId', a.id::text,
        'id', a.quiz_id,
        'type', a.quiz_category,
        'title', COALESCE(qz.title, 'Mock Exam Tổng hợp'),
        'mode', a.mode,
        'correct', a.correct,
        'total', a.total,
        'pct', a.pct,
        'durationSec', a.duration_sec,
        'ts', (extract(epoch FROM a.created_at) * 1000)::bigint,
        'breakdown', a.breakdown_json
      ) AS row_obj,
      a.created_at
    FROM public.user_quiz_attempts a
    LEFT JOIN public.quizzes qz ON qz.id = a.quiz_id
    WHERE a.user_id = v_uid
    ORDER BY a.created_at DESC
    LIMIT 100
  ) hist;

  SELECT COALESCE(jsonb_object_agg(case_id, cp_obj), '{}'::jsonb)
  INTO v_cases
  FROM (
    SELECT
      case_id,
      jsonb_build_object(
        'bestScore', max(score),
        'totalSteps', max(total_steps),
        'attempts', count(*)::int,
        'lastCompletedAt', (extract(epoch FROM max(completed_at)) * 1000)::bigint
      ) AS cp_obj
    FROM public.user_case_attempts
    WHERE user_id = v_uid
    GROUP BY case_id
  ) cs;

  SELECT COALESCE(jsonb_object_agg(document_id, ar_obj), '{}'::jsonb)
  INTO v_assets
  FROM (
    SELECT
      document_id,
      jsonb_build_object(
        'count', read_count,
        'firstReadAt', (extract(epoch FROM first_read_at) * 1000)::bigint,
        'lastReadAt', (extract(epoch FROM last_read_at) * 1000)::bigint
      ) AS ar_obj
    FROM public.user_asset_reads
    WHERE user_id = v_uid
  ) ar;

  RETURN jsonb_build_object(
    'schemaVersion', 2,
    'done', v_done,
    'quizScores', v_scores,
    'quizHistory', v_history,
    'caseProgress', v_cases,
    'assetsRead', v_assets,
    'lastSection', v_last,
    'updatedAt', (extract(epoch FROM now()) * 1000)::bigint
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.grade_case_step(text, int, int, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_case_attempt(text, jsonb, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.grade_quiz_attempt(text, text, jsonb, int) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.upsert_module_done(text, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.record_asset_read(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_progress_snapshot() TO authenticated;

-- 8. Admin Reporting Views (chỉ admin đọc được nhờ RLS + security_invoker)
CREATE OR REPLACE VIEW public.v_admin_user_overview
WITH (security_invoker = true) AS
SELECT
  p.id,
  p.display_name,
  p.email,
  p.role,
  p.last_section,
  p.created_at,
  p.updated_at,
  (SELECT count(*) FROM public.user_module_progress m WHERE m.user_id = p.id AND m.completed) AS modules_done,
  (SELECT count(*) FROM public.user_case_attempts c WHERE c.user_id = p.id) AS case_attempts,
  (SELECT count(*) FROM public.user_quiz_attempts q WHERE q.user_id = p.id) AS quiz_attempts,
  (SELECT coalesce(round(avg(pct)), 0) FROM public.user_quiz_attempts q WHERE q.user_id = p.id) AS avg_quiz_pct,
  (SELECT count(*) FROM public.user_asset_reads r WHERE r.user_id = p.id) AS docs_read
FROM public.profiles p
ORDER BY p.updated_at DESC;

CREATE OR REPLACE VIEW public.v_admin_daily_traffic
WITH (security_invoker = true) AS
SELECT
  date_trunc('day', created_at)::date AS day,
  count(DISTINCT session_id) AS unique_sessions,
  count(DISTINCT user_id) FILTER (WHERE user_id IS NOT NULL) AS active_signed_users,
  count(*) FILTER (WHERE event_type = 'pageview') AS pageviews,
  count(*) FILTER (WHERE event_type = 'doc_view') AS doc_views,
  count(*) FILTER (WHERE event_type = 'case_finish') AS cases_completed,
  count(*) FILTER (WHERE event_type = 'quiz_finish') AS quizzes_completed
FROM public.analytics_events
GROUP BY 1
ORDER BY 1 DESC;

CREATE OR REPLACE VIEW public.v_admin_case_performance
WITH (security_invoker = true) AS
SELECT
  c.id,
  c.code,
  c.track_id,
  c.title_vi,
  count(a.id) AS total_attempts,
  round(avg(a.score::numeric), 2) AS avg_score,
  max(a.completed_at) AS last_attempt_at
FROM public.cases c
LEFT JOIN public.user_case_attempts a ON a.case_id = c.id
GROUP BY c.id, c.code, c.track_id, c.title_vi
ORDER BY total_attempts DESC, c.code ASC;

-- 9. Quyền truy cập Data API (cấp tường minh, không dựa vào default privileges)
--    GRANT quyết định được chạm bảng/cột nào; RLS ở trên quyết định được thấy dòng nào.
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;

GRANT SELECT ON public.tracks, public.modules, public.documents, public.cases,
  public.case_steps, public.quizzes, public.quiz_questions TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.tracks, public.modules, public.documents, public.cases,
  public.case_steps, public.quizzes, public.quiz_questions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.case_step_answers_secret,
  public.case_debriefs_secret, public.quiz_answers_secret TO authenticated;

-- Học viên KHÔNG được tự sửa email/role trong hồ sơ (tránh mạo email để được phong admin)
GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE (display_name, last_section) ON public.profiles TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_module_progress, public.user_quiz_attempts,
  public.user_case_attempts, public.user_asset_reads TO authenticated;

GRANT INSERT ON public.analytics_events TO anon, authenticated;
GRANT SELECT ON public.analytics_events TO authenticated;
GRANT USAGE ON SEQUENCE public.analytics_events_id_seq TO anon, authenticated;

GRANT SELECT ON public.v_admin_user_overview, public.v_admin_daily_traffic,
  public.v_admin_case_performance TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- 10. Hardening: giới hạn kích thước dữ liệu người dùng tự ghi + thu hẹp quyền gọi hàm
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_len_chk;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_len_chk
  CHECK (char_length(display_name) <= 120 AND char_length(coalesce(last_section, '')) <= 40);

ALTER TABLE public.analytics_events DROP CONSTRAINT IF EXISTS analytics_len_chk;
ALTER TABLE public.analytics_events ADD CONSTRAINT analytics_len_chk
  CHECK (char_length(coalesce(route, '')) <= 200 AND char_length(coalesce(target_id, '')) <= 160
         AND coalesce(viewport_w, 0) BETWEEN 0 AND 20000);

ALTER TABLE public.user_quiz_attempts DROP CONSTRAINT IF EXISTS quiz_att_chk;
ALTER TABLE public.user_quiz_attempts ADD CONSTRAINT quiz_att_chk
  CHECK (char_length(quiz_id) <= 80 AND char_length(quiz_category) <= 20 AND char_length(mode) <= 20
         AND total BETWEEN 0 AND 500 AND correct BETWEEN 0 AND total AND duration_sec >= 0
         AND coalesce(pg_column_size(breakdown_json), 0) <= 4000);

ALTER TABLE public.user_case_attempts DROP CONSTRAINT IF EXISTS case_att_chk;
ALTER TABLE public.user_case_attempts ADD CONSTRAINT case_att_chk
  CHECK (total_steps BETWEEN 1 AND 20 AND score BETWEEN 0 AND total_steps
         AND pg_column_size(selections_json) <= 4000);

ALTER FUNCTION public.prevent_role_self_escalation() SET search_path = public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.prevent_role_self_escalation() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.upsert_module_done(text, boolean) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.record_asset_read(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_my_progress_snapshot() FROM PUBLIC, anon;
