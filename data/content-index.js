/* ============================================================
   UNIFIED CONTENT INDEX & SCHEMA (Phase E4-bổ sung + E6)
   Single source of truth for:
     - 48 documents in docs/ (kind: "doc", incl. viewerType & previewUrl)
     - 24 interactive Case Interviews (kind: "case")
     - 24 interactive Aptitude Test sets (kind: "aptitude")
     - 9 navigation modules (kind: "module")
     - 6 frameworks & 7 case types (kind: "framework" | "casetype")
   ============================================================ */
(function (global) {
  "use strict";

  const SCHEMA_VERSION = 2;

  const DOC_CATEGORIES = ["General", "Marketing", "Finance", "Industry", "Aptitude", "Real Case"];
  const DOC_TYPES = [
    "khung giải case",
    "slide lý thuyết",
    "playbook ngành",
    "đề thi thật",
    "đáp án mẫu",
    "tài liệu tham khảo",
    "template slide"
  ];
  const VIEWER_TYPES = ["pdf-js", "converted-pdf", "office-embed"];

  const LEGACY_CATS = {
    framework: "Khung giải case",
    industry: "Playbook ngành",
    marketing: "Marketing",
    book: "Sách case",
    practice: "Case thật",
    template: "Template",
    aptitude: "Aptitude Test"
  };

  /**
 * 54 bản ghi chuẩn cho toàn bộ tài liệu trên trang (48 file docs/ + 6 casebook & case study quốc tế public-docs/).
 * Mỗi entry giữ nguyên id ổn định cũ để tương thích hoàn toàn với assetsRead trên Firestore/localStorage.
   */
  const DOC_GROUPS = [
    {
      "id": "foundation",
      "title": "Nền tảng & Khung giải Case",
      "shortTitle": "Nền tảng & Khung",
      "desc": "8 tập Case Mastery từ cơ bản đến nâng cao và 5 bài nền tảng Marketing."
    },
    {
      "id": "industry",
      "title": "Playbook ngành",
      "shortTitle": "Playbook ngành",
      "desc": "Cấu trúc doanh thu, chi phí, chuỗi giá trị và KPI đặc thù của 6 ngành trọng điểm."
    },
    {
      "id": "casebooks",
      "title": "Casebook MBA & Sách quốc tế",
      "shortTitle": "Casebook & Sách",
      "desc": "5 bộ Casebook MBA chuẩn quốc tế đọc trực tiếp trên trang và 3 đầu sách kinh điển tham khảo."
    },
    {
      "id": "real-cases",
      "title": "Đề thi thật & Case Study",
      "shortTitle": "Đề thi & Case Study",
      "desc": "Đề thi nguyên bản kèm bài giải vô địch từ Harvard, UVTN, HSBC, CBS và Case Study doanh nghiệp."
    },
    {
      "id": "aptitude",
      "title": "Aptitude Test & Đề tuyển dụng Big 4",
      "shortTitle": "Aptitude & Big 4",
      "desc": "Tài liệu ôn luyện Numerical, Verbal, Logical và đề tuyển dụng thực tế của UVTN, EY, KPMG."
    },
    {
      "id": "templates",
      "title": "Template Slide trình bày",
      "shortTitle": "Template Slide",
      "desc": "Bộ khung slide PPTX (xem trước bản PDF trực tuyến và tải file gốc để chỉnh sửa)."
    }
  ];

  const DOCS_INDEX = [
    {
      "id": "cm1",
      "kind": "doc",
      "title": "Case Mastery 1 — Tổng quan cách giải case",
      "type": "khung giải case",
      "category": "General",
      "tags": [
        "overview",
        "mece",
        "process",
        "structuring"
      ],
      "relatedModules": [
        "overview",
        "whatiscase",
        "toolkit",
        "gen-01",
        "gen-04"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 1",
        "url": "docs/case-mastery-1-overview.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-1-overview.pdf",
      "previewUrl": "docs/case-mastery-1-overview.pdf",
      "ext": "pdf",
      "sizeMb": 3.66,
      "cat": "framework",
      "difficulty": "Cơ bản",
      "pages": 37,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm2",
      "kind": "doc",
      "title": "Case Mastery 2 — Case M&A / Thâm nhập thị trường",
      "type": "khung giải case",
      "category": "General",
      "tags": [
        "ma",
        "market-entry",
        "porter5",
        "3c"
      ],
      "relatedModules": [
        "casetypes",
        "toolkit",
        "gen-02",
        "gen-06",
        "fin-01",
        "fin-04"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 2",
        "url": "docs/case-mastery-2-ma.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-2-ma.pdf",
      "previewUrl": "docs/case-mastery-2-ma.pdf",
      "ext": "pdf",
      "sizeMb": 3.4,
      "cat": "framework",
      "difficulty": "Trung bình",
      "pages": 35,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm3",
      "kind": "doc",
      "title": "Case Mastery 3 — Case Lợi nhuận suy giảm",
      "type": "khung giải case",
      "category": "General",
      "tags": [
        "profitability",
        "profit-tree",
        "cost-structure",
        "pricing"
      ],
      "relatedModules": [
        "casetypes",
        "toolkit",
        "gen-03",
        "gen-04",
        "gen-05",
        "gen-08",
        "gen-09",
        "gen-10"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 3",
        "url": "docs/case-mastery-3-profitability.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-3-profitability.pdf",
      "previewUrl": "docs/case-mastery-3-profitability.pdf",
      "ext": "pdf",
      "sizeMb": 5.48,
      "cat": "framework",
      "difficulty": "Trung bình",
      "pages": 58,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm4",
      "kind": "doc",
      "title": "Case Mastery 4 — Case Ra mắt sản phẩm mới",
      "type": "khung giải case",
      "category": "Marketing",
      "tags": [
        "launching",
        "product-launch",
        "npd",
        "market-sizing"
      ],
      "relatedModules": [
        "casetypes",
        "marketing",
        "gen-01",
        "gen-11",
        "fin-03",
        "fin-11"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 4",
        "url": "docs/case-mastery-4-launching.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-4-launching.pdf",
      "previewUrl": "docs/case-mastery-4-launching.pdf",
      "ext": "pdf",
      "sizeMb": 4.73,
      "cat": "framework",
      "difficulty": "Trung bình",
      "pages": 48,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm5",
      "kind": "doc",
      "title": "Case Mastery 5 — Case Truyền thông thương hiệu",
      "type": "khung giải case",
      "category": "Marketing",
      "tags": [
        "branding",
        "brand-funnel",
        "brand-pnl",
        "communication"
      ],
      "relatedModules": [
        "casetypes",
        "marketing",
        "fin-11"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 5",
        "url": "docs/case-mastery-5-brand-comm.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-5-brand-comm.pdf",
      "previewUrl": "docs/case-mastery-5-brand-comm.pdf",
      "ext": "pdf",
      "sizeMb": 5.01,
      "cat": "framework",
      "difficulty": "Trung bình",
      "pages": 49,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm6",
      "kind": "doc",
      "title": "Case Mastery 6 — Case phỏng vấn cá nhân",
      "type": "khung giải case",
      "category": "General",
      "tags": [
        "personal-interview",
        "storytelling",
        "mt-funnel"
      ],
      "relatedModules": [
        "whatiscase",
        "casetypes",
        "caseinterview"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 6",
        "url": "docs/case-mastery-6-personal-interview.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-6-personal-interview.pdf",
      "previewUrl": "docs/case-mastery-6-personal-interview.pdf",
      "ext": "pdf",
      "sizeMb": 4.26,
      "cat": "framework",
      "difficulty": "Cơ bản",
      "pages": 40,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm7",
      "kind": "doc",
      "title": "Case Mastery 7 — Case Assessment Center",
      "type": "khung giải case",
      "category": "General",
      "tags": [
        "assessment-center",
        "group-case",
        "teamwork"
      ],
      "relatedModules": [
        "whatiscase",
        "casetypes",
        "practice"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 7",
        "url": "docs/case-mastery-7-assessment-center.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-7-assessment-center.pdf",
      "previewUrl": "docs/case-mastery-7-assessment-center.pdf",
      "ext": "pdf",
      "sizeMb": 5.25,
      "cat": "framework",
      "difficulty": "Trung bình",
      "pages": 56,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cm8",
      "kind": "doc",
      "title": "Case Mastery 8 — Case Tài chính (Finance)",
      "type": "khung giải case",
      "category": "Finance",
      "tags": [
        "finance",
        "valuation",
        "npv",
        "wacc",
        "working-capital",
        "cash-flow"
      ],
      "relatedModules": [
        "casetypes",
        "caseinterview",
        "fin-01",
        "fin-02",
        "fin-03",
        "fin-04",
        "fin-05",
        "fin-06",
        "fin-07",
        "fin-08",
        "fin-09",
        "fin-10",
        "fin-11",
        "fin-12"
      ],
      "source": {
        "label": "Case Mastery Series · Tập 8 (Finance)",
        "url": "docs/case-mastery-8-finance.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-8-finance.pdf",
      "previewUrl": "docs/case-mastery-8-finance.pdf",
      "ext": "pdf",
      "sizeMb": 2.61,
      "cat": "framework",
      "difficulty": "Khó",
      "pages": 28,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Khung giải case"
    },
    {
      "id": "cmref",
      "kind": "doc",
      "title": "Case Mastery — Tài liệu tham khảo",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "references",
        "glossary",
        "framework"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "source": {
        "label": "Case Mastery References",
        "url": "docs/case-mastery-references.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/case-mastery-references.pdf",
      "previewUrl": "docs/case-mastery-references.pdf",
      "ext": "pdf",
      "sizeMb": 0.07,
      "cat": "framework",
      "difficulty": "Cơ bản",
      "pages": 4,
      "group": "foundation",
      "subgroup": "Bộ Case Mastery",
      "roleLabel": "Tham khảo"
    },
    {
      "id": "mkt0",
      "kind": "doc",
      "title": "Marketing Foundation 0 — Nhập môn Marketing",
      "type": "slide lý thuyết",
      "category": "Marketing",
      "tags": [
        "marketing",
        "stp",
        "4p",
        "foundation"
      ],
      "relatedModules": [
        "marketing"
      ],
      "source": {
        "label": "Marketing Foundation Series · Bài 0",
        "url": "docs/mkt-foundation-0-introduction.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/mkt-foundation-0-introduction.pdf",
      "previewUrl": "docs/mkt-foundation-0-introduction.pdf",
      "ext": "pdf",
      "sizeMb": 4.97,
      "cat": "marketing",
      "difficulty": "Cơ bản",
      "pages": 18,
      "group": "foundation",
      "subgroup": "Marketing Foundation",
      "roleLabel": "Slide lý thuyết"
    },
    {
      "id": "mkt1",
      "kind": "doc",
      "title": "Marketing Foundation 1 — Marketing Process",
      "type": "slide lý thuyết",
      "category": "Marketing",
      "tags": [
        "marketing",
        "process",
        "research",
        "insight"
      ],
      "relatedModules": [
        "marketing",
        "gen-01"
      ],
      "source": {
        "label": "Marketing Foundation Series · Bài 1",
        "url": "docs/mkt-foundation-1-process.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/mkt-foundation-1-process.pdf",
      "previewUrl": "docs/mkt-foundation-1-process.pdf",
      "ext": "pdf",
      "sizeMb": 0.63,
      "cat": "marketing",
      "difficulty": "Cơ bản",
      "pages": 46,
      "group": "foundation",
      "subgroup": "Marketing Foundation",
      "roleLabel": "Slide lý thuyết"
    },
    {
      "id": "mkt3",
      "kind": "doc",
      "title": "Marketing Foundation 3 — Marketing Process (nâng cao)",
      "type": "slide lý thuyết",
      "category": "Marketing",
      "tags": [
        "marketing",
        "planning",
        "gtm",
        "product-launch"
      ],
      "relatedModules": [
        "marketing",
        "gen-01",
        "fin-11"
      ],
      "source": {
        "label": "Marketing Foundation Series · Bài 3",
        "url": "docs/mkt-foundation-3-process.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/mkt-foundation-3-process.pdf",
      "previewUrl": "docs/mkt-foundation-3-process.pdf",
      "ext": "pdf",
      "sizeMb": 5.78,
      "cat": "marketing",
      "difficulty": "Trung bình",
      "pages": 24,
      "group": "foundation",
      "subgroup": "Marketing Foundation",
      "roleLabel": "Slide lý thuyết"
    },
    {
      "id": "mkt4",
      "kind": "doc",
      "title": "Marketing Foundation 4 — Data trong Marketing",
      "type": "slide lý thuyết",
      "category": "Marketing",
      "tags": [
        "marketing",
        "data",
        "analytics",
        "brand-funnel"
      ],
      "relatedModules": [
        "marketing",
        "num7",
        "verb2"
      ],
      "source": {
        "label": "Marketing Foundation Series · Bài 4",
        "url": "docs/mkt-foundation-4-data.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/mkt-foundation-4-data.pdf",
      "previewUrl": "docs/mkt-foundation-4-data.pdf",
      "ext": "pdf",
      "sizeMb": 4.94,
      "cat": "marketing",
      "difficulty": "Trung bình",
      "pages": 19,
      "group": "foundation",
      "subgroup": "Marketing Foundation",
      "roleLabel": "Slide lý thuyết"
    },
    {
      "id": "mkt5",
      "kind": "doc",
      "title": "Marketing Foundation 5 — Digital Marketing",
      "type": "slide lý thuyết",
      "category": "Marketing",
      "tags": [
        "marketing",
        "digital",
        "performance",
        "roas",
        "ecommerce"
      ],
      "relatedModules": [
        "marketing",
        "num7",
        "gen-09"
      ],
      "source": {
        "label": "Marketing Foundation Series · Bài 5",
        "url": "docs/mkt-foundation-5-digital.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/mkt-foundation-5-digital.pdf",
      "previewUrl": "docs/mkt-foundation-5-digital.pdf",
      "ext": "pdf",
      "sizeMb": 5.43,
      "cat": "marketing",
      "difficulty": "Trung bình",
      "pages": 22,
      "group": "foundation",
      "subgroup": "Marketing Foundation",
      "roleLabel": "Slide lý thuyết"
    },
    {
      "id": "ind-fmcg",
      "kind": "doc",
      "title": "Playbook ngành FMCG",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "fmcg",
        "gt-mt",
        "distribution",
        "brand-pnl"
      ],
      "relatedModules": [
        "casetypes",
        "marketing",
        "gen-01",
        "fin-03",
        "fin-11"
      ],
      "source": {
        "label": "BCM Industry Playbook · FMCG",
        "url": "docs/industry-fmcg.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-fmcg.pdf",
      "previewUrl": "docs/industry-fmcg.pdf",
      "ext": "pdf",
      "sizeMb": 2.34,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 19,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "ind-fnb",
      "kind": "doc",
      "title": "Playbook ngành F&B",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "fnb",
        "unit-economics",
        "store-level",
        "payback"
      ],
      "relatedModules": [
        "casetypes",
        "gen-02",
        "fin-08"
      ],
      "source": {
        "label": "BCM Industry Playbook · F&B",
        "url": "docs/industry-fnb.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-fnb.pdf",
      "previewUrl": "docs/industry-fnb.pdf",
      "ext": "pdf",
      "sizeMb": 2.28,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 17,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "ind-cos",
      "kind": "doc",
      "title": "Playbook ngành Cosmetics",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "cosmetics",
        "beauty",
        "retail",
        "ecommerce"
      ],
      "relatedModules": [
        "casetypes",
        "marketing",
        "gen-03",
        "gen-09",
        "fin-07"
      ],
      "source": {
        "label": "BCM Industry Playbook · Cosmetics",
        "url": "docs/industry-cosmetics.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-cosmetics.pdf",
      "previewUrl": "docs/industry-cosmetics.pdf",
      "ext": "pdf",
      "sizeMb": 1.87,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 20,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "ind-ecom",
      "kind": "doc",
      "title": "Playbook ngành E-commerce",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "ecommerce",
        "gmv",
        "take-rate",
        "fulfillment",
        "delivery"
      ],
      "relatedModules": [
        "casetypes",
        "gen-04",
        "gen-09",
        "gen-10"
      ],
      "source": {
        "label": "BCM Industry Playbook · E-commerce",
        "url": "docs/industry-ecommerce.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-ecommerce.pdf",
      "previewUrl": "docs/industry-ecommerce.pdf",
      "ext": "pdf",
      "sizeMb": 1.79,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 15,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "ind-bank",
      "kind": "doc",
      "title": "Playbook ngành Banking",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "banking",
        "nim",
        "casa",
        "credit-risk"
      ],
      "relatedModules": [
        "casetypes",
        "gen-05",
        "fin-09"
      ],
      "source": {
        "label": "BCM Industry Playbook · Banking",
        "url": "docs/industry-banking.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-banking.pdf",
      "previewUrl": "docs/industry-banking.pdf",
      "ext": "pdf",
      "sizeMb": 2.69,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 22,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "ind-ewallet",
      "kind": "doc",
      "title": "Playbook ngành E-wallet",
      "type": "playbook ngành",
      "category": "Industry",
      "tags": [
        "ewallet",
        "fintech",
        "payments",
        "cac",
        "ltv"
      ],
      "relatedModules": [
        "casetypes",
        "verb6"
      ],
      "source": {
        "label": "BCM Industry Playbook · E-wallet",
        "url": "docs/industry-ewallet.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/industry-ewallet.pdf",
      "previewUrl": "docs/industry-ewallet.pdf",
      "ext": "pdf",
      "sizeMb": 3.42,
      "cat": "industry",
      "difficulty": "Trung bình",
      "pages": 34,
      "group": "industry",
      "subgroup": "6 ngành trọng điểm",
      "roleLabel": "Playbook ngành"
    },
    {
      "id": "cb-wharton-2425",
      "kind": "doc",
      "title": "Wharton Consulting Club Casebook 2024–2025",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "casebook",
        "wharton",
        "mba",
        "fmcg",
        "cpg",
        "strategy",
        "profitability",
        "market-entry"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes",
        "caseinterview",
        "practice"
      ],
      "source": {
        "label": "Wharton Consulting Club · 2024–2025",
        "url": "public-docs/wharton-casebook-2024-2025.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/wharton-casebook-2024-2025.pdf",
      "previewUrl": "public-docs/wharton-casebook-2024-2025.pdf",
      "ext": "pdf",
      "sizeMb": 2.58,
      "pages": 280,
      "cat": "book",
      "difficulty": "Trung bình",
      "group": "casebooks",
      "subgroup": "Casebook MBA đọc trực tiếp",
      "roleLabel": "Casebook MBA"
    },
    {
      "id": "cb-kellogg",
      "kind": "doc",
      "title": "Kellogg Consulting Club Casebook (Northwestern)",
      "type": "tài liệu tham khảo",
      "category": "Marketing",
      "tags": [
        "casebook",
        "kellogg",
        "mba",
        "fmcg",
        "marketing",
        "growth",
        "pricing"
      ],
      "relatedModules": [
        "toolkit",
        "marketing",
        "casetypes",
        "caseinterview"
      ],
      "source": {
        "label": "Kellogg Consulting Club · Northwestern",
        "url": "public-docs/kellogg-kcc-casebook.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/kellogg-kcc-casebook.pdf",
      "previewUrl": "public-docs/kellogg-kcc-casebook.pdf",
      "ext": "pdf",
      "sizeMb": 4.83,
      "pages": 277,
      "cat": "book",
      "difficulty": "Trung bình",
      "group": "casebooks",
      "subgroup": "Casebook MBA đọc trực tiếp",
      "roleLabel": "Casebook MBA"
    },
    {
      "id": "cb-upenn",
      "kind": "doc",
      "title": "Penn Case Book with Practice Cases (UPenn)",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "casebook",
        "upenn",
        "market-sizing",
        "frameworks",
        "beginner"
      ],
      "relatedModules": [
        "whatiscase",
        "toolkit",
        "casetypes"
      ],
      "source": {
        "label": "University of Pennsylvania Career Services",
        "url": "public-docs/upenn-case-book.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/upenn-case-book.pdf",
      "previewUrl": "public-docs/upenn-case-book.pdf",
      "ext": "pdf",
      "sizeMb": 1.87,
      "pages": 194,
      "cat": "book",
      "difficulty": "Cơ bản",
      "group": "casebooks",
      "subgroup": "Casebook MBA đọc trực tiếp",
      "roleLabel": "Casebook MBA"
    },
    {
      "id": "cb-esade",
      "kind": "doc",
      "title": "ESADE MBA Consulting Club Casebook",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "casebook",
        "esade",
        "mba",
        "bcg",
        "strategy",
        "operations"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes",
        "caseinterview"
      ],
      "source": {
        "label": "ESADE MBA Consulting Club",
        "url": "public-docs/esade-mba-casebook.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/esade-mba-casebook.pdf",
      "previewUrl": "public-docs/esade-mba-casebook.pdf",
      "ext": "pdf",
      "sizeMb": 1.6,
      "pages": 108,
      "cat": "book",
      "difficulty": "Trung bình",
      "group": "casebooks",
      "subgroup": "Casebook MBA đọc trực tiếp",
      "roleLabel": "Casebook MBA"
    },
    {
      "id": "cb-notredame",
      "kind": "doc",
      "title": "University of Notre Dame Consulting Case Book",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "casebook",
        "notre-dame",
        "consulting",
        "frameworks",
        "networking"
      ],
      "relatedModules": [
        "whatiscase",
        "toolkit",
        "practice"
      ],
      "source": {
        "label": "University of Notre Dame Consulting Connect",
        "url": "public-docs/notre-dame-case-book.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/notre-dame-case-book.pdf",
      "previewUrl": "public-docs/notre-dame-case-book.pdf",
      "ext": "pdf",
      "sizeMb": 7.88,
      "pages": 340,
      "cat": "book",
      "difficulty": "Cơ bản",
      "group": "casebooks",
      "subgroup": "Casebook MBA đọc trực tiếp",
      "roleLabel": "Casebook MBA"
    },
    {
      "id": "book-cip",
      "kind": "doc",
      "title": "Case in Point (2013)",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "book",
        "consulting",
        "ivy-case",
        "profitability"
      ],
      "relatedModules": [
        "toolkit",
        "caseinterview",
        "gen-03",
        "gen-05"
      ],
      "source": {
        "label": "Marc Cosentino · Case in Point (8th Ed.)",
        "url": "docs/book-case-in-point.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/book-case-in-point.pdf",
      "previewUrl": "docs/book-case-in-point.pdf",
      "ext": "pdf",
      "sizeMb": 3.43,
      "cat": "book",
      "difficulty": "Khó",
      "pages": 371,
      "group": "casebooks",
      "subgroup": "Sách kinh điển (bản quyền · chỉ tham khảo)",
      "roleLabel": "Sách bản quyền",
      "copyrightOnly": true
    },
    {
      "id": "book-mci",
      "kind": "doc",
      "title": "Mastering Case Interviews",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "book",
        "consulting",
        "mckinsey",
        "bcg",
        "drills"
      ],
      "relatedModules": [
        "toolkit",
        "caseinterview",
        "gen-01",
        "gen-02",
        "gen-06",
        "gen-07"
      ],
      "source": {
        "label": "Mastering Case Interviews Workbook",
        "url": "docs/book-mastering-case-interviews.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/book-mastering-case-interviews.pdf",
      "previewUrl": "docs/book-mastering-case-interviews.pdf",
      "ext": "pdf",
      "sizeMb": 2.26,
      "cat": "book",
      "difficulty": "Khó",
      "pages": 92,
      "group": "casebooks",
      "subgroup": "Sách kinh điển (bản quyền · chỉ tham khảo)",
      "roleLabel": "Sách bản quyền",
      "copyrightOnly": true
    },
    {
      "id": "book-ci",
      "kind": "doc",
      "title": "Cracked It!",
      "type": "tài liệu tham khảo",
      "category": "General",
      "tags": [
        "book",
        "consulting",
        "issue-tree",
        "pyramid-principle"
      ],
      "relatedModules": [
        "toolkit",
        "caseinterview",
        "gen-08",
        "gen-12"
      ],
      "source": {
        "label": "Garrette, Phelps & Sibony · Cracked It!",
        "url": "docs/book-cracked-it.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/book-cracked-it.pdf",
      "previewUrl": "docs/book-cracked-it.pdf",
      "ext": "pdf",
      "sizeMb": 2.92,
      "cat": "book",
      "difficulty": "Khó",
      "pages": 295,
      "group": "casebooks",
      "subgroup": "Sách kinh điển (bản quyền · chỉ tham khảo)",
      "roleLabel": "Sách bản quyền",
      "copyrightOnly": true
    },
    {
      "id": "hv25-case",
      "kind": "doc",
      "title": "Harvard 2025 — Đề bài",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2025",
        "real-case",
        "competition"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Business Case Competition 2025",
        "url": "docs/harvard-2025-cases.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2025-cases.pdf",
      "previewUrl": "docs/harvard-2025-cases.pdf",
      "ext": "pdf",
      "sizeMb": 2.55,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 7,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hv25-win",
      "kind": "doc",
      "title": "Harvard 2025 — Đáp án vô địch",
      "type": "đáp án mẫu",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2025",
        "winning-deck",
        "solution"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Case Competition 2025 · Winning Deck",
        "url": "docs/harvard-2025-winning.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2025-winning.pdf",
      "previewUrl": "docs/harvard-2025-winning.pdf",
      "ext": "pdf",
      "sizeMb": 2.84,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 38,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "hv24-case",
      "kind": "doc",
      "title": "Harvard 2024 — Đề bài",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2024",
        "real-case",
        "competition"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Business Case Competition 2024",
        "url": "docs/harvard-2024-cases.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2024-cases.pdf",
      "previewUrl": "docs/harvard-2024-cases.pdf",
      "ext": "pdf",
      "sizeMb": 1.68,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 7,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hv24-win",
      "kind": "doc",
      "title": "Harvard 2024 — Đáp án vô địch",
      "type": "đáp án mẫu",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2024",
        "winning-deck",
        "solution"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Case Competition 2024 · Winning Deck",
        "url": "docs/harvard-2024-winning.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2024-winning.pdf",
      "previewUrl": "docs/harvard-2024-winning.pdf",
      "ext": "pdf",
      "sizeMb": 6.18,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 75,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "hv23-case",
      "kind": "doc",
      "title": "Harvard 2023 — Đề bài",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2023",
        "real-case",
        "competition"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Business Case Competition 2023",
        "url": "docs/harvard-2023-cases.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2023-cases.pdf",
      "previewUrl": "docs/harvard-2023-cases.pdf",
      "ext": "pdf",
      "sizeMb": 1.79,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 7,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hv23-win",
      "kind": "doc",
      "title": "Harvard 2023 — Đáp án vô địch",
      "type": "đáp án mẫu",
      "category": "Real Case",
      "tags": [
        "harvard",
        "2023",
        "winning-deck",
        "solution"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Harvard Case Competition 2023 · Winning Deck",
        "url": "docs/harvard-2023-winning.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/harvard-2023-winning.pdf",
      "previewUrl": "docs/harvard-2023-winning.pdf",
      "ext": "pdf",
      "sizeMb": 6.33,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 75,
      "group": "real-cases",
      "subgroup": "Harvard Case Competition (2023–2025)",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "uvtn-de",
      "kind": "doc",
      "title": "UVTN 2025 Big Case — Đề bài",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "uvtn",
        "unilever",
        "2025",
        "big-case"
      ],
      "relatedModules": [
        "practice",
        "gen-01",
        "fin-11"
      ],
      "source": {
        "label": "Unilever Vietnam · Ứng viên Tài năng 2025",
        "url": "docs/uvtn-bigcase-2025-de.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/uvtn-bigcase-2025-de.pdf",
      "previewUrl": "docs/uvtn-bigcase-2025-de.pdf",
      "ext": "pdf",
      "sizeMb": 2,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 15,
      "group": "real-cases",
      "subgroup": "UVTN & Functional Case 2025",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "uvtn-t1",
      "kind": "doc",
      "title": "UVTN 2025 Big Case — Lời giải Team 1",
      "type": "đáp án mẫu",
      "category": "Real Case",
      "tags": [
        "uvtn",
        "unilever",
        "solution",
        "team1"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "UVTN 2025 · Bài giải Team 1",
        "url": "docs/uvtn-bigcase-2025-team1.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/uvtn-bigcase-2025-team1.pdf",
      "previewUrl": "docs/uvtn-bigcase-2025-team1.pdf",
      "ext": "pdf",
      "sizeMb": 1.25,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 20,
      "group": "real-cases",
      "subgroup": "UVTN & Functional Case 2025",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "uvtn-t2",
      "kind": "doc",
      "title": "UVTN 2025 Big Case — Lời giải Team 2",
      "type": "đáp án mẫu",
      "category": "Real Case",
      "tags": [
        "uvtn",
        "unilever",
        "solution",
        "team2"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "UVTN 2025 · Bài giải Team 2",
        "url": "docs/uvtn-bigcase-2025-team2.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/uvtn-bigcase-2025-team2.pdf",
      "previewUrl": "docs/uvtn-bigcase-2025-team2.pdf",
      "ext": "pdf",
      "sizeMb": 1.27,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 24,
      "group": "real-cases",
      "subgroup": "UVTN & Functional Case 2025",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "func-case",
      "kind": "doc",
      "title": "Đề Functional Case 2025",
      "type": "đề thi thật",
      "category": "Finance",
      "tags": [
        "functional",
        "finance",
        "real-case",
        "uvtn"
      ],
      "relatedModules": [
        "aptitude",
        "practice",
        "caseinterview",
        "fin-01",
        "fin-02",
        "fin-03",
        "fin-04",
        "fin-05",
        "fin-06",
        "fin-07",
        "fin-08",
        "fin-09",
        "fin-10",
        "fin-11",
        "fin-12"
      ],
      "source": {
        "label": "Functional Round 2025 · Finance & Function",
        "url": "docs/functional-case-2025.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/functional-case-2025.pdf",
      "previewUrl": "docs/functional-case-2025.pdf",
      "ext": "pdf",
      "sizeMb": 1.21,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 12,
      "group": "real-cases",
      "subgroup": "UVTN & Functional Case 2025",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hsbc-ind",
      "kind": "doc",
      "title": "HSBC Individual Test — Traffic Safety",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "hsbc",
        "individual",
        "real-case",
        "csr"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "HSBC DEAR TOP16 · Individual Assessment",
        "url": "docs/hsbc-individual-traffic-safety.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/hsbc-individual-traffic-safety.pdf",
      "previewUrl": "docs/hsbc-individual-traffic-safety.pdf",
      "ext": "pdf",
      "sizeMb": 0.41,
      "cat": "practice",
      "difficulty": "Trung bình",
      "pages": 37,
      "group": "real-cases",
      "subgroup": "HSBC DEAR TOP16",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hsbc-c1",
      "kind": "doc",
      "title": "HSBC Teamwork Case 01",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "hsbc",
        "teamwork",
        "real-case",
        "banking"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "HSBC DEAR TOP16 Assessment · Teamwork 01",
        "url": "docs/hsbc-teamwork-case01.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/hsbc-teamwork-case01.pdf",
      "previewUrl": "docs/hsbc-teamwork-case01.pdf",
      "ext": "pdf",
      "sizeMb": 1.54,
      "cat": "practice",
      "difficulty": "Trung bình",
      "pages": 25,
      "group": "real-cases",
      "subgroup": "HSBC DEAR TOP16",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hsbc-c2",
      "kind": "doc",
      "title": "HSBC Teamwork Case 02",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "hsbc",
        "teamwork",
        "real-case"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "HSBC DEAR TOP16 Assessment · Teamwork 02",
        "url": "docs/hsbc-teamwork-case02.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/hsbc-teamwork-case02.pdf",
      "previewUrl": "docs/hsbc-teamwork-case02.pdf",
      "ext": "pdf",
      "sizeMb": 1.46,
      "cat": "practice",
      "difficulty": "Trung bình",
      "pages": 23,
      "group": "real-cases",
      "subgroup": "HSBC DEAR TOP16",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "hsbc-c3",
      "kind": "doc",
      "title": "HSBC Teamwork Case 03",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "hsbc",
        "teamwork",
        "real-case"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "HSBC DEAR TOP16 Assessment · Teamwork 03",
        "url": "docs/hsbc-teamwork-case03.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/hsbc-teamwork-case03.pdf",
      "previewUrl": "docs/hsbc-teamwork-case03.pdf",
      "ext": "pdf",
      "sizeMb": 0.85,
      "cat": "practice",
      "difficulty": "Trung bình",
      "pages": 14,
      "group": "real-cases",
      "subgroup": "HSBC DEAR TOP16",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "cbs-case",
      "kind": "doc",
      "title": "CBS — Assessment Camp Marathon Case",
      "type": "đề thi thật",
      "category": "Real Case",
      "tags": [
        "cbs",
        "marathon",
        "real-case",
        "assessment-camp"
      ],
      "relatedModules": [
        "practice"
      ],
      "source": {
        "label": "Copenhagen Business School · Marathon Case",
        "url": "docs/cbs-marathon-case.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/cbs-marathon-case.pdf",
      "previewUrl": "docs/cbs-marathon-case.pdf",
      "ext": "pdf",
      "sizeMb": 1.06,
      "cat": "practice",
      "difficulty": "Khó",
      "pages": 11,
      "group": "real-cases",
      "subgroup": "CBS & Case Study doanh nghiệp",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "cs-unilever-2024",
      "kind": "doc",
      "title": "Case Study: Unilever — Chiến lược & Phát triển bền vững (2024)",
      "type": "tài liệu tham khảo",
      "category": "Real Case",
      "tags": [
        "unilever",
        "fmcg",
        "strategy",
        "sustainability",
        "brand-portfolio",
        "case-study"
      ],
      "relatedModules": [
        "marketing",
        "casetypes",
        "practice",
        "ind-fmcg"
      ],
      "source": {
        "label": "UPF Barcelona School of Management · 2024",
        "url": "public-docs/unilever-case-study-2024.pdf"
      },
      "addedDate": "2026-12-07",
      "viewerType": "pdf-js",
      "url": "public-docs/unilever-case-study-2024.pdf",
      "previewUrl": "public-docs/unilever-case-study-2024.pdf",
      "ext": "pdf",
      "sizeMb": 0.88,
      "pages": 11,
      "cat": "practice",
      "difficulty": "Trung bình",
      "group": "real-cases",
      "subgroup": "CBS & Case Study doanh nghiệp",
      "roleLabel": "Case Study"
    },
    {
      "id": "apt-guide",
      "kind": "doc",
      "title": "Aptitude Test Guideline",
      "type": "tài liệu tham khảo",
      "category": "Aptitude",
      "tags": [
        "aptitude",
        "guideline",
        "numerical",
        "verbal",
        "logical"
      ],
      "relatedModules": [
        "aptitude",
        "num1",
        "verb1",
        "log1"
      ],
      "source": {
        "label": "UVTN Aptitude Guideline",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/aptitude-test-guideline.pdf",
      "previewUrl": "docs/aptitude-test-guideline.pdf",
      "ext": "pdf",
      "sizeMb": 5.96,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 43,
      "group": "aptitude",
      "subgroup": "Aptitude UVTN",
      "roleLabel": "Sách luyện thi"
    },
    {
      "id": "apt-real",
      "kind": "doc",
      "title": "Aptitude Test thật — UVTN 2025",
      "type": "đề thi thật",
      "category": "Aptitude",
      "tags": [
        "aptitude",
        "uvtn",
        "real-test",
        "matrix"
      ],
      "relatedModules": [
        "aptitude",
        "num1",
        "num2",
        "log2",
        "log3"
      ],
      "source": {
        "label": "UVTN 2025 · Đề Aptitude thật",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/aptitude-test-real-uvtn2025.pdf",
      "previewUrl": "docs/aptitude-test-real-uvtn2025.pdf",
      "ext": "pdf",
      "sizeMb": 3.98,
      "cat": "aptitude",
      "difficulty": "Khó",
      "pages": 24,
      "group": "aptitude",
      "subgroup": "Aptitude UVTN",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "iq-numeracy",
      "kind": "doc",
      "title": "Advanced Numeracy Tests",
      "type": "tài liệu tham khảo",
      "category": "Aptitude",
      "tags": [
        "numerical",
        "workbook",
        "ratios",
        "percentages"
      ],
      "relatedModules": [
        "aptitude",
        "num3",
        "num4",
        "num5"
      ],
      "source": {
        "label": "Kogan Page · Advanced Numeracy Tests",
        "url": "docs/iq-advanced-numeracy-tests.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/iq-advanced-numeracy-tests.pdf",
      "previewUrl": "docs/iq-advanced-numeracy-tests.pdf",
      "ext": "pdf",
      "sizeMb": 1.97,
      "cat": "aptitude",
      "difficulty": "Khó",
      "pages": 234,
      "group": "aptitude",
      "subgroup": "Luyện Numerical & Verbal",
      "roleLabel": "Sách luyện thi"
    },
    {
      "id": "iq-verbal",
      "kind": "doc",
      "title": "The Verbal Reasoning Test Workbook",
      "type": "tài liệu tham khảo",
      "category": "Aptitude",
      "tags": [
        "verbal",
        "workbook",
        "true-false-cannot-say"
      ],
      "relatedModules": [
        "aptitude",
        "verb1",
        "verb2",
        "verb3"
      ],
      "source": {
        "label": "Kogan Page · Verbal Reasoning Workbook",
        "url": "docs/iq-verbal-reasoning-workbook.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/iq-verbal-reasoning-workbook.pdf",
      "previewUrl": "docs/iq-verbal-reasoning-workbook.pdf",
      "ext": "pdf",
      "sizeMb": 4.14,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 307,
      "group": "aptitude",
      "subgroup": "Luyện Numerical & Verbal",
      "roleLabel": "Sách luyện thi"
    },
    {
      "id": "iq-num1-q",
      "kind": "doc",
      "title": "Numerical Reasoning Test 1 — Questions",
      "type": "đề thi thật",
      "category": "Aptitude",
      "tags": [
        "numerical",
        "shl",
        "questions",
        "tables"
      ],
      "relatedModules": [
        "aptitude",
        "num1",
        "num6"
      ],
      "source": {
        "label": "SHL-style Numerical Practice · Set 1",
        "url": "docs/iq-numerical-test1-questions.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/iq-numerical-test1-questions.pdf",
      "previewUrl": "docs/iq-numerical-test1-questions.pdf",
      "ext": "pdf",
      "sizeMb": 3.66,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 40,
      "group": "aptitude",
      "subgroup": "Luyện Numerical & Verbal",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "iq-num1-s",
      "kind": "doc",
      "title": "Numerical Reasoning Test 1 — Solutions",
      "type": "đáp án mẫu",
      "category": "Aptitude",
      "tags": [
        "numerical",
        "shl",
        "solutions"
      ],
      "relatedModules": [
        "aptitude",
        "num1",
        "num6"
      ],
      "source": {
        "label": "SHL-style Numerical Practice · Solutions",
        "url": "docs/iq-numerical-test1-solutions.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/iq-numerical-test1-solutions.pdf",
      "previewUrl": "docs/iq-numerical-test1-solutions.pdf",
      "ext": "pdf",
      "sizeMb": 3.68,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 40,
      "group": "aptitude",
      "subgroup": "Luyện Numerical & Verbal",
      "roleLabel": "Đáp án mẫu"
    },
    {
      "id": "big4-ey",
      "kind": "doc",
      "title": "EY Entrance Test",
      "type": "đề thi thật",
      "category": "Aptitude",
      "tags": [
        "big4",
        "ey",
        "entrance-test",
        "finance",
        "logical"
      ],
      "relatedModules": [
        "aptitude",
        "log3",
        "num3"
      ],
      "source": {
        "label": "Ernst & Young (EY) · Entrance Test Sample",
        "url": "docs/big4-ey-entrance-test.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/big4-ey-entrance-test.pdf",
      "previewUrl": "docs/big4-ey-entrance-test.pdf",
      "ext": "pdf",
      "sizeMb": 0.5,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 21,
      "group": "aptitude",
      "subgroup": "Đề tuyển dụng Big 4",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "big4-kpmg",
      "kind": "doc",
      "title": "KPMG Test",
      "type": "đề thi thật",
      "category": "Aptitude",
      "tags": [
        "big4",
        "kpmg",
        "entrance-test",
        "numerical",
        "verbal"
      ],
      "relatedModules": [
        "aptitude",
        "num5",
        "verb4"
      ],
      "source": {
        "label": "KPMG Vietnam · Recruitment Test Sample",
        "url": "docs/big4-kpmg-test.pdf"
      },
      "addedDate": "2026-12-03",
      "viewerType": "pdf-js",
      "url": "docs/big4-kpmg-test.pdf",
      "previewUrl": "docs/big4-kpmg-test.pdf",
      "ext": "pdf",
      "sizeMb": 0.47,
      "cat": "aptitude",
      "difficulty": "Trung bình",
      "pages": 12,
      "group": "aptitude",
      "subgroup": "Đề tuyển dụng Big 4",
      "roleLabel": "Đề thi thật"
    },
    {
      "id": "tpl-case",
      "kind": "doc",
      "title": "Template — Business Case Slide (PPTX · xem PDF trực tiếp)",
      "type": "template slide",
      "category": "General",
      "tags": [
        "template",
        "pptx",
        "slides",
        "storyline"
      ],
      "relatedModules": [
        "toolkit",
        "caseinterview"
      ],
      "source": {
        "label": "BCM Slide Toolkit (PPTX + PDF xem trực tuyến)",
        "url": "docs/template-business-case.pptx"
      },
      "addedDate": "2026-12-03",
      "viewerType": "converted-pdf",
      "url": "docs/template-business-case.pptx",
      "previewUrl": "docs/template-business-case.pdf",
      "previewSizeMb": 8.75,
      "ext": "pptx",
      "sizeMb": 20.46,
      "cat": "template",
      "difficulty": "Trung bình",
      "pages": 299,
      "group": "templates",
      "subgroup": "Bộ slide mẫu PPTX",
      "roleLabel": "Template PPTX"
    },
    {
      "id": "tpl-toolkit",
      "kind": "doc",
      "title": "Template — Consulting Toolkit (PPTX · xem PDF trực tiếp)",
      "type": "template slide",
      "category": "General",
      "tags": [
        "template",
        "pptx",
        "consulting",
        "charts"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "source": {
        "label": "Consulting Slide Library (PPTX + PDF xem trực tuyến)",
        "url": "docs/template-consulting-toolkit.pptx"
      },
      "addedDate": "2026-12-03",
      "viewerType": "converted-pdf",
      "url": "docs/template-consulting-toolkit.pptx",
      "previewUrl": "docs/template-consulting-toolkit.pdf",
      "previewSizeMb": 7.51,
      "ext": "pptx",
      "sizeMb": 12.85,
      "cat": "template",
      "difficulty": "Trung bình",
      "pages": 205,
      "group": "templates",
      "subgroup": "Bộ slide mẫu PPTX",
      "roleLabel": "Template PPTX"
    }
  ];


  // Keep legacy window.BCM_ASSETS & window.BCM_CATS aligned to DOCS_INDEX
  DOCS_INDEX.forEach(function (d) {
    d.mb = d.sizeMb;
    d.entityType = "asset";
    d.meceGroup = "resource";
    d.createdAt = d.addedDate;
    d.author = d.author || "bcm-core";
  });
  global.BCM_ASSETS = DOCS_INDEX;
  global.BCM_CATS = LEGACY_CATS;
  global.BCM_DOC_CATEGORIES = DOC_CATEGORIES.slice();
  global.BCM_DOC_TYPES = DOC_TYPES.slice();
  global.BCM_VIEWER_TYPES = VIEWER_TYPES.slice();
  global.BCM_DOC_GROUPS = DOC_GROUPS.slice();

  /* ============================================================
     UNIFIED CONTENT INDEX BUILDER (docs + modules + frameworks + casetypes + quizzes + cases)
     ============================================================ */
  const _MOD_CAT = {
    overview: "General",
    whatiscase: "General",
    toolkit: "General",
    marketing: "Marketing",
    casetypes: "Industry",
    practice: "Real Case",
    aptitude: "Aptitude",
    caseinterview: "General",
    library: "General"
  };
  const _MOD_TYPE = {
    hub: "lộ trình",
    learn: "chuyên đề lý thuyết",
    selfstudy: "bộ đề PDF tự giải",
    interactive: "mô phỏng chấm điểm",
    resource: "kho tài liệu"
  };

  function buildUnifiedStore() {
    const entries = [];
    const byId = Object.create(null);
    const byKind = { doc: [], module: [], framework: [], casetype: [], aptitude: [], case: [] };
    const duplicateIds = [];

    function pushEntry(rec) {
      if (!rec || !rec.id) return;
      if (byId[rec.id]) {
        duplicateIds.push({ id: rec.id, prevKind: byId[rec.id].kind, nextKind: rec.kind });
        return;
      }
      byId[rec.id] = rec;
      entries.push(rec);
      if (byKind[rec.kind]) byKind[rec.kind].push(rec);
    }

    // 1. Docs (48)
    DOCS_INDEX.forEach(function (d) {
      pushEntry(d);
    });

    // 2. Modules (9)
    const content = global.BCM_CONTENT || {};
    (content.MODULE_META || []).forEach(function (m) {
      m.kind = "module";
      m.type = m.type || _MOD_TYPE[m.group] || "module";
      m.category = m.category || _MOD_CAT[m.id] || "General";
      m.addedDate = m.addedDate || m.createdAt || "2026-12-03";
      m.meceGroup = m.group;
      m.viewerType = "route";
      m.url = "#" + (m.slug || m.id);
      if (!Array.isArray(m.relatedModules)) {
        m.relatedModules = []
          .concat(m.relatedAssets || [])
          .concat(m.relatedQuizzes || [])
          .concat(m.relatedCases || []);
      }
      pushEntry(m);
    });

    // 3. Frameworks (6)
    (content.FRAMEWORKS || []).forEach(function (f) {
      f.kind = "framework";
      f.title = f.title || f.t;
      f.type = "khung phân tích";
      f.category = "General";
      f.addedDate = f.addedDate || f.createdAt || "2026-12-03";
      f.meceGroup = "learn";
      f.viewerType = "route";
      f.url = "#toolkit";
      if (!Array.isArray(f.relatedModules) || !f.relatedModules.length) {
        f.relatedModules = ["toolkit"];
      }
      pushEntry(f);
    });

    // 4. Case Types (7)
    (content.CASETYPES || []).forEach(function (ct) {
      ct.kind = "casetype";
      ct.title = ct.title || ct.t;
      ct.type = "dạng case";
      ct.category = ct.pill === "Finance" ? "Finance" : (ct.pill === "Brand Communication" ? "Marketing" : "General");
      ct.addedDate = ct.addedDate || ct.createdAt || "2026-12-03";
      ct.meceGroup = "learn";
      ct.viewerType = "route";
      ct.url = "#casetypes";
      if (!Array.isArray(ct.relatedModules) || !ct.relatedModules.length) {
        ct.relatedModules = ["casetypes", "toolkit"];
      }
      pushEntry(ct);
    });

    // 5. Aptitude Test Sets (24)
    const quizzes = global.BCM_QUIZZES || {};
    const QUIZ_TYPE_NAME = {
      numerical: "bộ đề numerical",
      verbal: "bộ đề verbal",
      logical: "bộ đề logical"
    };
    Object.keys(quizzes).forEach(function (catKey) {
      (quizzes[catKey] || []).forEach(function (q) {
        q.kind = "aptitude";
        q.type = QUIZ_TYPE_NAME[q.category || catKey] || "bộ đề aptitude";
        q.category = "Aptitude";
        q.addedDate = q.addedDate || q.createdAt || "2026-12-04";
        q.meceGroup = "interactive";
        q.viewerType = "quiz-runner";
        q.url = "#aptitude/" + q.id;
        const mergedRel = ["aptitude"]
          .concat(Array.isArray(q.relatedModules) ? q.relatedModules : [])
          .concat(Array.isArray(q.relatedAssets) ? q.relatedAssets : []);
        q.relatedModules = Array.from(new Set(mergedRel));
        pushEntry(q);
      });
    });

    // 6. Interactive Case Interviews (24)
    (global.CASE_INTERVIEWS || []).forEach(function (c) {
      const isFin = String(c.track || "").indexOf("functional") === 0;
      c.kind = "case";
      c.type = isFin ? "case phỏng vấn tài chính" : "case phỏng vấn tổng hợp";
      c.category = isFin ? "Finance" : "General";
      c.addedDate = c.addedDate || c.createdAt || "2026-12-03";
      c.meceGroup = "interactive";
      c.viewerType = "case-runner";
      c.url = "#case/" + (c.code || c.id.toUpperCase());
      const mergedRel = ["caseinterview"]
        .concat(Array.isArray(c.relatedModules) ? c.relatedModules : [])
        .concat(Array.isArray(c.relatedAssets) ? c.relatedAssets : []);
      c.relatedModules = Array.from(new Set(mergedRel));
      pushEntry(c);
    });

    return { entries: entries, byId: byId, byKind: byKind, duplicateIds: duplicateIds };
  }

  let _store = null;
  function store() {
    if (!_store) _store = buildUnifiedStore();
    return _store;
  }

  function rebuild() {
    _store = buildUnifiedStore();
    return _store;
  }

  function getById(id) {
    return store().byId[id] || null;
  }

  function getByKind(kind) {
    return (store().byKind[kind] || []).slice();
  }

  function getDocs(filter) {
    const f = filter && typeof filter === "object" ? filter : {};
    const grp = f.group && f.group !== "all" ? String(f.group) : null;
    const cat = f.category && f.category !== "all" ? String(f.category) : null;
    const typ = f.type && f.type !== "all" ? String(f.type) : null;
    const tag = f.tag ? String(f.tag).toLowerCase() : null;
    const q = f.query ? String(f.query).trim().toLowerCase() : "";
    const groupTitles = Object.create(null);
    DOC_GROUPS.forEach(function (g) { groupTitles[g.id] = g.title; });

    return getByKind("doc").filter(function (d) {
      if (grp && d.group !== grp) return false;
      if (cat && d.category !== cat) return false;
      if (typ && d.type !== typ) return false;
      if (tag && !(d.tags || []).some(function (t) { return String(t).toLowerCase() === tag; })) return false;
      if (q) {
        const hay = [
          d.title,
          d.subgroup || "",
          d.roleLabel || "",
          groupTitles[d.group] || "",
          d.type,
          d.category,
          d.ext,
          d.source && d.source.label ? d.source.label : "",
          (d.tags || []).join(" ")
        ].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  /**
   * Truy vấn 2 chiều: trả về tất cả tài liệu docs/ có liên quan đến 1 caseId / moduleId / quizId.
   * Khớp cả doc.relatedModules.includes(targetId) LẪN target.relatedAssets / target.relatedModules.
   */
  function getRelatedDocsFor(targetId, limit) {
    const target = getById(targetId);
    const out = [];
    const seen = Object.create(null);

    function addDoc(doc) {
      if (!doc || doc.kind !== "doc" || seen[doc.id]) return;
      seen[doc.id] = true;
      out.push(doc);
    }

    // 1. Direct refs listed on target.relatedAssets / target.relatedModules
    if (target) {
      (target.relatedAssets || []).forEach(function (aid) { addDoc(getById(aid)); });
      (target.relatedModules || []).forEach(function (mid) {
        const ent = getById(mid);
        if (ent && ent.kind === "doc") addDoc(ent);
      });
    }

    // 2. Reverse refs where doc.relatedModules includes targetId
    getByKind("doc").forEach(function (d) {
      if (Array.isArray(d.relatedModules) && d.relatedModules.indexOf(targetId) !== -1) {
        addDoc(d);
      }
    });

    if (typeof limit === "number" && limit > 0) {
      return out.slice(0, limit);
    }
    return out;
  }

  function getRelatedContentForDoc(docId) {
    const doc = getById(docId);
    if (!doc || !Array.isArray(doc.relatedModules)) return [];
    const out = [];
    const seen = Object.create(null);
    doc.relatedModules.forEach(function (refId) {
      if (seen[refId]) return;
      const target = getById(refId);
      if (!target) return;
      seen[refId] = true;
      let shortLabel = target.title;
      if (target.kind === "case") shortLabel = target.code || target.id.toUpperCase();
      else if (target.kind === "module") shortLabel = target.title;
      else if (target.kind === "aptitude") shortLabel = "Aptitude " + target.id.toUpperCase();
      out.push({
        id: target.id,
        kind: target.kind,
        title: target.title,
        label: shortLabel,
        hash: target.url || ("#" + target.id)
      });
    });
    return out;
  }

  function validate() {
    const s = rebuild();
    const required = ["id", "kind", "title", "type", "category", "tags", "relatedModules", "source", "addedDate"];
    const missingFields = [];
    const danglingRefs = [];
    const badViewer = [];
    const byKindCounts = {};

    Object.keys(s.byKind).forEach(function (k) {
      byKindCounts[k] = s.byKind[k].length;
    });

    s.entries.forEach(function (ent) {
      required.forEach(function (field) {
        const val = ent[field];
        const empty = val === undefined || val === null || val === "" || (field === "tags" && (!Array.isArray(val) || val.length === 0));
        if (empty) {
          missingFields.push({ id: ent.id, kind: ent.kind, field: field });
        }
      });
      if (ent.kind === "doc") {
        if (VIEWER_TYPES.indexOf(ent.viewerType) === -1 || !ent.previewUrl) {
          badViewer.push({ id: ent.id, viewerType: ent.viewerType, previewUrl: ent.previewUrl });
        }
      }
      if (Array.isArray(ent.relatedModules)) {
        ent.relatedModules.forEach(function (refId) {
          if (!s.byId[refId]) {
            danglingRefs.push({ from: ent.id, refId: refId });
          }
        });
      }
    });

    const ok =
      s.duplicateIds.length === 0 &&
      missingFields.length === 0 &&
      danglingRefs.length === 0 &&
      badViewer.length === 0;

    return {
      ok: ok,
      schemaVersion: SCHEMA_VERSION,
      total: s.entries.length,
      byKind: byKindCounts,
      duplicateIds: s.duplicateIds,
      missingFields: missingFields,
      danglingRefs: danglingRefs,
      badViewer: badViewer
    };
  }

  global.BCMContentIndex = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    GROUPS: DOC_GROUPS,
    CATEGORIES: DOC_CATEGORIES,
    TYPES: DOC_TYPES,
    VIEWER_TYPES: VIEWER_TYPES,
    DOCS_INDEX: DOCS_INDEX,
    all: function () { return store().entries.slice(); },
    getById: getById,
    getByKind: getByKind,
    getDocs: getDocs,
    getRelatedDocsFor: getRelatedDocsFor,
    getRelatedContentForDoc: getRelatedContentForDoc,
    rebuild: rebuild,
    validate: validate
  };
})(window);
