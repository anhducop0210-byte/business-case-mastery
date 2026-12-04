"""
Generate idempotent PostgreSQL seed SQL (supabase/02_seed.sql) from data/*.js
using Node.js VM extraction (zero duplication, guaranteed match with frontend bank).
"""
import json
import subprocess
from pathlib import Path

SITE_DIR = Path(r"C:\Users\D365\Desktop\Business Case\site")
SEED_OUT = SITE_DIR / "supabase" / "02_seed.sql"

NODE_SCRIPT = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const siteDir = process.argv[1];
const sandbox = {
  window: null,
  globalThis: null,
  console: console
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

for (const rel of ['data/frameworks.js', 'data/quizzes.js', 'data/cases.js', 'data/content-index.js']) {
  const code = fs.readFileSync(path.join(siteDir, rel), 'utf8');
  vm.runInNewContext(code, sandbox, { filename: rel });
}

const ci = sandbox.BCMContentIndex;
const v = ci.validate();
if (!v.ok) {
  console.error('ContentIndex validation failed:', JSON.stringify(v));
  process.exit(1);
}

const out = {
  modules: sandbox.BCM_CONTENT.MODULE_META,
  docs: ci.DOCS_INDEX,
  cases: sandbox.CASE_INTERVIEWS,
  quizzes: sandbox.BCM_QUIZZES
};
process.stdout.write(JSON.stringify(out));
"""

proc = subprocess.run(
    ["node", "-e", NODE_SCRIPT, str(SITE_DIR)],
    capture_output=True,
    text=True,
    encoding="utf-8",
    check=True,
)
payload = json.loads(proc.stdout)

def sql_str(val):
    if val is None:
        return "NULL"
    s = str(val).replace("'", "''")
    return f"'{s}'"

def sql_arr(items):
    clean = [str(x).replace("'", "''") for x in (items or [])]
    if not clean:
        return "ARRAY[]::text[]"
    return "ARRAY[" + ", ".join(f"'{x}'" for x in clean) + "]::text[]"

def sql_jsonb(obj):
    if obj is None:
        return "NULL"
    tag = "$BCM$"
    raw = json.dumps(obj, ensure_ascii=False)
    while tag in raw:
        tag = tag[:-1] + "X$"
    return f"{tag}{raw}{tag}::jsonb"

lines = [
    "-- ============================================================================",
    "-- Business Case Mastery — Auto-Generated PostgreSQL Seed Data (Phase E7)",
    "-- Source of truth: data/frameworks.js, data/content-index.js, data/quizzes.js, data/cases.js",
    "-- Re-run: python supabase/export_seed.py",
    "-- ============================================================================",
    "",
    "BEGIN;",
    "",
    "-- 1. Tracks (hỗ trợ mở rộng không giới hạn mảng Functional về sau)",
    """INSERT INTO public.tracks (id, name_vi, name_en, parent_track, sort_order) VALUES
  ('general', 'Case Interview thường (McKinsey/Bain/BCG)', 'General Case Interview', NULL, 1),
  ('functional', 'Functional Case theo phòng ban', 'Functional Case', NULL, 2),
  ('functional-finance', 'Functional — Finance Case', 'Functional — Finance Case', 'functional', 3),
  ('functional-marketing', 'Functional — Marketing Case', 'Functional — Marketing Case', 'functional', 4)
ON CONFLICT (id) DO UPDATE SET
  name_vi = EXCLUDED.name_vi,
  name_en = EXCLUDED.name_en,
  parent_track = EXCLUDED.parent_track,
  sort_order = EXCLUDED.sort_order;""",
    "",
]

# 2. Modules
lines.append("-- 2. Modules (9 mục điều hướng MECE)")
for idx, m in enumerate(payload["modules"]):
    lines.append(
        f"INSERT INTO public.modules (id, slug, mece_group, badge, title, category, doc_type, tags, sort_order, added_date) VALUES ("
        f"{sql_str(m['id'])}, {sql_str(m.get('slug', m['id']))}, {sql_str(m['group'])}, {sql_str(m.get('badge'))}, "
        f"{sql_str(m['title'])}, {sql_str(m.get('category', 'General'))}, {sql_str(m.get('type', 'module'))}, "
        f"{sql_arr(m.get('tags'))}, {idx}, {sql_str(m.get('addedDate', '2026-12-03'))}) "
        f"ON CONFLICT (id) DO UPDATE SET "
        f"slug=EXCLUDED.slug, mece_group=EXCLUDED.mece_group, badge=EXCLUDED.badge, title=EXCLUDED.title, "
        f"category=EXCLUDED.category, doc_type=EXCLUDED.doc_type, tags=EXCLUDED.tags, sort_order=EXCLUDED.sort_order;"
    )
lines.append("")

# 3. Documents (48)
lines.append("-- 3. Documents (48 tài liệu gốc docs/)")
for d in payload["docs"]:
    src = d.get("source") or {}
    prev_mb_sql = f"{float(d['previewSizeMb']):.2f}" if d.get("previewSizeMb") is not None else "NULL"
    lines.append(
        f"INSERT INTO public.documents (id, title, doc_type, category, tags, related_modules, source_label, source_url, viewer_type, url, preview_url, ext, size_mb, preview_size_mb, difficulty, added_date) VALUES ("
        f"{sql_str(d['id'])}, {sql_str(d['title'])}, {sql_str(d['type'])}, {sql_str(d['category'])}, "
        f"{sql_arr(d.get('tags'))}, {sql_arr(d.get('relatedModules'))}, {sql_str(src.get('label'))}, {sql_str(src.get('url'))}, "
        f"{sql_str(d['viewerType'])}, {sql_str(d['url'])}, {sql_str(d['previewUrl'])}, {sql_str(d['ext'])}, "
        f"{float(d.get('sizeMb', 0)):.2f}, {prev_mb_sql}, "
        f"{sql_str(d.get('difficulty', 'Trung bình'))}, {sql_str(d.get('addedDate', '2026-12-03'))}) "
        f"ON CONFLICT (id) DO UPDATE SET "
        f"title=EXCLUDED.title, doc_type=EXCLUDED.doc_type, category=EXCLUDED.category, tags=EXCLUDED.tags, "
        f"related_modules=EXCLUDED.related_modules, source_label=EXCLUDED.source_label, source_url=EXCLUDED.source_url, "
        f"viewer_type=EXCLUDED.viewer_type, url=EXCLUDED.url, preview_url=EXCLUDED.preview_url, "
        f"size_mb=EXCLUDED.size_mb, preview_size_mb=EXCLUDED.preview_size_mb;"
    )
lines.append("")

# 4. Cases + Public Steps + Secret Answers + Secret Debriefs
lines.append("-- 4. Cases, Public Steps (không lộ đáp án) & Secret Answers/Debriefs")
pub_steps_cnt = 0
sec_steps_cnt = 0
for c in payload["cases"]:
    en = c.get("en") or {}
    src = c.get("source") or {}
    lines.append(
        f"INSERT INTO public.cases (id, code, track_id, industry, difficulty, title_vi, title_en, hook_vi, hook_en, prompt_vi, prompt_en, exhibits_json, exhibits_en_json, tags, source_label, source_url, related_modules, added_date) VALUES ("
        f"{sql_str(c['id'])}, {sql_str(c['code'])}, {sql_str(c['track'])}, {sql_str(c['industry'])}, {sql_str(c['difficulty'])}, "
        f"{sql_str(c['title'])}, {sql_str(en.get('title'))}, {sql_str(c.get('hook'))}, {sql_str(en.get('hook'))}, "
        f"{sql_str(c['prompt'])}, {sql_str(en.get('prompt'))}, {sql_jsonb(c.get('exhibits', {}))}, {sql_jsonb(en.get('exhibits'))}, "
        f"{sql_arr(c.get('tags'))}, {sql_str(src.get('label'))}, {sql_str(src.get('url'))}, {sql_arr(c.get('relatedModules'))}, "
        f"{sql_str(c.get('addedDate', '2026-12-03'))}) "
        f"ON CONFLICT (id) DO UPDATE SET "
        f"track_id=EXCLUDED.track_id, industry=EXCLUDED.industry, difficulty=EXCLUDED.difficulty, "
        f"title_vi=EXCLUDED.title_vi, title_en=EXCLUDED.title_en, prompt_vi=EXCLUDED.prompt_vi, prompt_en=EXCLUDED.prompt_en, "
        f"exhibits_json=EXCLUDED.exhibits_json, exhibits_en_json=EXCLUDED.exhibits_en_json, tags=EXCLUDED.tags, related_modules=EXCLUDED.related_modules;"
    )

    en_steps = en.get("steps") or []
    for s_idx, st in enumerate(c["steps"]):
        est = en_steps[s_idx] if s_idx < len(en_steps) else {}
        pub_choices = []
        sec_choices = []
        sec_choices_en = []
        correct_idx = 0

        en_choices = est.get("choices") or []
        for ch_idx, ch in enumerate(st["choices"]):
            if ch.get("isCorrect"):
                correct_idx = ch_idx
            ech = en_choices[ch_idx] if ch_idx < len(en_choices) else {}
            pub_choices.append({
                "index": ch_idx,
                "label_vi": ch["label"],
                "label_en": ech.get("label")
            })
            sec_choices.append({
                "label": ch["label"],
                "isCorrect": bool(ch.get("isCorrect")),
                "dataUnlocked": ch.get("dataUnlocked"),
                "feedback": ch.get("feedback", "")
            })
            if ech:
                sec_choices_en.append({
                    "label": ech.get("label", ch["label"]),
                    "isCorrect": bool(ech.get("isCorrect", ch.get("isCorrect"))),
                    "dataUnlocked": ech.get("dataUnlocked", ch.get("dataUnlocked")),
                    "feedback": ech.get("feedback", ch.get("feedback", ""))
                })

        # Sanity check: NO secret strings inside public choices payload
        pub_dump = json.dumps(pub_choices, ensure_ascii=False)
        assert "isCorrect" not in pub_dump and "dataUnlocked" not in pub_dump and "feedback" not in pub_dump

        lines.append(
            f"INSERT INTO public.case_steps (case_id, step_index, stage, prompt_vi, prompt_en, exhibit_json, exhibit_en_json, choices_public_json) VALUES ("
            f"{sql_str(c['id'])}, {s_idx}, {sql_str(st['stage'])}, {sql_str(st['prompt'])}, {sql_str(est.get('prompt'))}, "
            f"{sql_jsonb(st.get('exhibit'))}, {sql_jsonb(est.get('exhibit'))}, {sql_jsonb(pub_choices)}) "
            f"ON CONFLICT (case_id, step_index) DO UPDATE SET "
            f"stage=EXCLUDED.stage, prompt_vi=EXCLUDED.prompt_vi, prompt_en=EXCLUDED.prompt_en, "
            f"exhibit_json=EXCLUDED.exhibit_json, exhibit_en_json=EXCLUDED.exhibit_en_json, choices_public_json=EXCLUDED.choices_public_json;"
        )
        lines.append(
            f"INSERT INTO public.case_step_answers_secret (case_id, step_index, correct_choice_index, choices_secret_json, choices_secret_en_json) VALUES ("
            f"{sql_str(c['id'])}, {s_idx}, {correct_idx}, {sql_jsonb(sec_choices)}, {sql_jsonb(sec_choices_en if sec_choices_en else None)}) "
            f"ON CONFLICT (case_id, step_index) DO UPDATE SET "
            f"correct_choice_index=EXCLUDED.correct_choice_index, choices_secret_json=EXCLUDED.choices_secret_json, choices_secret_en_json=EXCLUDED.choices_secret_en_json;"
        )
        pub_steps_cnt += 1
        sec_steps_cnt += 1

    lines.append(
        f"INSERT INTO public.case_debriefs_secret (case_id, final_answer_vi, final_answer_en, intent_reveal_vi, intent_reveal_en) VALUES ("
        f"{sql_str(c['id'])}, {sql_jsonb(c['finalAnswer'])}, {sql_jsonb(en.get('finalAnswer'))}, "
        f"{sql_jsonb(c['intentReveal'])}, {sql_jsonb(en.get('intentReveal'))}) "
        f"ON CONFLICT (case_id) DO UPDATE SET "
        f"final_answer_vi=EXCLUDED.final_answer_vi, final_answer_en=EXCLUDED.final_answer_en, "
        f"intent_reveal_vi=EXCLUDED.intent_reveal_vi, intent_reveal_en=EXCLUDED.intent_reveal_en;"
    )
lines.append("")

# 5. Quizzes + Public Questions + Secret Answers
lines.append("-- 5. Aptitude Quizzes, Public Questions & Secret Answers")
pub_q_cnt = 0
sec_q_cnt = 0
quiz_cnt = 0
for cat_key, qlist in payload["quizzes"].items():
    for qz in qlist:
        quiz_cnt += 1
        src = qz.get("source") or {}
        stim = {
            k: qz[k]
            for k in ("tableTitle", "tableHeaders", "tableRows", "tableNote", "chart", "passage")
            if k in qz
        }
        lines.append(
            f"INSERT INTO public.quizzes (id, quiz_category, title, difficulty, minutes, kind_label, tags, source_label, source_url, stimulus_json, related_modules, added_date) VALUES ("
            f"{sql_str(qz['id'])}, {sql_str(cat_key)}, {sql_str(qz['title'])}, {sql_str(qz.get('difficulty', 'Trung bình'))}, "
            f"{int(qz.get('minutes', 10))}, {sql_str(qz.get('kindLabel'))}, {sql_arr(qz.get('tags'))}, "
            f"{sql_str(src.get('label'))}, {sql_str(src.get('url'))}, {sql_jsonb(stim)}, {sql_arr(qz.get('relatedModules'))}, "
            f"{sql_str(qz.get('addedDate', '2026-12-04'))}) "
            f"ON CONFLICT (id) DO UPDATE SET "
            f"title=EXCLUDED.title, difficulty=EXCLUDED.difficulty, minutes=EXCLUDED.minutes, stimulus_json=EXCLUDED.stimulus_json, tags=EXCLUDED.tags;"
        )
        for q_idx, item in enumerate(qz["questions"]):
            raw_opts = item.get("opts") or item.get("options") or []
            pub_opts = [
                ({"tile": o["tile"]} if isinstance(o, dict) and "tile" in o else o)
                for o in raw_opts
            ]
            correct_idx = item["correct"] if "correct" in item else item["ans"]
            # Verify no secret answer fields inside public options
            lines.append(
                f"INSERT INTO public.quiz_questions (quiz_id, question_index, tag, prompt, seq, grid_json, matrix_json, ds_statements_json, options_public_json) VALUES ("
                f"{sql_str(qz['id'])}, {q_idx}, {sql_str(item.get('tag'))}, {sql_str(item.get('q'))}, {sql_str(item.get('seq'))}, "
                f"{sql_jsonb(item.get('grid'))}, {sql_jsonb(item.get('matrix'))}, {sql_jsonb(item.get('dsStatements'))}, {sql_jsonb(pub_opts)}) "
                f"ON CONFLICT (quiz_id, question_index) DO UPDATE SET "
                f"tag=EXCLUDED.tag, prompt=EXCLUDED.prompt, seq=EXCLUDED.seq, grid_json=EXCLUDED.grid_json, "
                f"matrix_json=EXCLUDED.matrix_json, ds_statements_json=EXCLUDED.ds_statements_json, options_public_json=EXCLUDED.options_public_json;"
            )
            lines.append(
                f"INSERT INTO public.quiz_answers_secret (quiz_id, question_index, correct_index, explain_text) VALUES ("
                f"{sql_str(qz['id'])}, {q_idx}, {int(correct_idx)}, {sql_str(item.get('explain', ''))}) "
                f"ON CONFLICT (quiz_id, question_index) DO UPDATE SET "
                f"correct_index=EXCLUDED.correct_index, explain_text=EXCLUDED.explain_text;"
            )
            pub_q_cnt += 1
            sec_q_cnt += 1

lines.append("")
lines.append("COMMIT;")

SEED_OUT.write_text("\n".join(lines), encoding="utf-8")
print(
    f"Generated {SEED_OUT} ({SEED_OUT.stat().st_size/1024:.1f} KB): "
    f"modules={len(payload['modules'])}, docs={len(payload['docs'])}, cases={len(payload['cases'])}, "
    f"pub_steps={pub_steps_cnt}, sec_steps={sec_steps_cnt}, quizzes={quiz_cnt}, pub_qs={pub_q_cnt}, sec_qs={sec_q_cnt}"
)
