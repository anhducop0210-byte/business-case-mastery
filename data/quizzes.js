/* ============================================================
   DATA MODULE: Interactive Aptitude Quizzes (24 Sets · 192 Original Qs)
   Upgraded in Phase E3 based on UVTN, SHL, Korn Ferry & BCG/CCAT research.
   ============================================================ */
(function (global) {
  'use strict';

  global.BCM_QUIZZES = {
  "numerical": [
    {
      "id": "num1",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Trung bình",
      "title": "Đề 1 — Hiệu quả chuỗi 4 cửa hàng theo quý",
      "time": "~10 phút",
      "minutes": 10,
      "tags": [
        "retail",
        "margin",
        "multi-step",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format UVTN / SHL (Bảng + Biểu đồ)",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "apt-guide",
        "cm3"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "tableTitle": "Bảng 1: Doanh thu 4 cửa hàng theo quý (triệu đồng)",
      "tableHeaders": [
        "Cửa hàng",
        "Q1",
        "Q2",
        "Q3",
        "Q4"
      ],
      "tableRows": [
        [
          "A",
          "420",
          "465",
          "480",
          "515"
        ],
        [
          "B",
          "310",
          "295",
          "345",
          "370"
        ],
        [
          "C",
          "550",
          "610",
          "590",
          "650"
        ],
        [
          "D",
          "275",
          "300",
          "335",
          "390"
        ]
      ],
      "tableNote": "Lưu ý: Lợi nhuận hoạt động (EBIT) cả năm = Tổng doanh thu năm (Bảng 1) − Giá vốn hàng bán − Chi phí vận hành (Biểu đồ).",
      "chart": {
        "type": "bar",
        "title": "Biểu đồ: Giá vốn (COGS) & Chi phí vận hành (OPEX) cả năm",
        "unit": "triệu đồng",
        "labels": [
          "Cửa hàng A",
          "Cửa hàng B",
          "Cửa hàng C",
          "Cửa hàng D"
        ],
        "series": [
          {
            "name": "Giá vốn (COGS)",
            "data": [
              940,
              726,
              1080,
              650
            ]
          },
          {
            "name": "Vận hành (OPEX)",
            "data": [
              564,
              462,
              792,
              455
            ]
          }
        ]
      },
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Biên lợi nhuận hoạt động (EBIT Margin) gộp chung của toàn bộ 4 cửa hàng cả năm đạt xấp xỉ bao nhiêu phần trăm?",
          "opts": [
            "15,4%",
            "16,8%",
            "17,8%",
            "19,2%"
          ],
          "correct": 2,
          "explain": "Tổng doanh thu 4 CH = 1.880+1.320+2.400+1.300 = 6.900 tr. Tổng COGS+OPEX = (940+564)+(726+462)+(1.080+792)+(650+455) = 5.669 tr. EBIT = 6.900−5.669 = 1.231 tr → 1.231/6.900 ≈ 17,8%."
        },
        {
          "tag": "Multi-step",
          "q": "So sánh tốc độ tăng trưởng doanh thu Q1→Q4 với biên lợi nhuận gộp cả năm (Gross Margin = (Doanh thu − COGS)/Doanh thu) của cửa hàng D, hai chỉ số này lần lượt là:",
          "opts": [
            "+41,8% và 50,0%",
            "+38,5% và 45,0%",
            "+41,8% và 45,0%",
            "+34,2% và 50,0%"
          ],
          "correct": 0,
          "explain": "Tăng trưởng Q1→Q4 của D: (390−275)/275 = 115/275 ≈ 41,8%. Doanh thu năm D = 1.300 tr, COGS = 650 tr → Biên gộp = (1.300−650)/1.300 = 50,0%."
        },
        {
          "tag": "Multi-step",
          "q": "Cửa hàng nào đạt biên EBIT cả năm cao nhất, và cao hơn bao nhiêu điểm phần trăm so với cửa hàng có biên EBIT thấp nhất?",
          "opts": [
            "C cao nhất (22%), hơn B 12 điểm %",
            "A cao nhất (20%), hơn B 10 điểm %",
            "C cao nhất (22%), hơn D 7 điểm %",
            "C cao nhất (25%), hơn B 15 điểm %"
          ],
          "correct": 0,
          "explain": "Biên EBIT: A=(1.880−1.504)/1.880=20%; B=(1.320−1.188)/1.320=10%; C=(2.400−1.872)/2.400=22%; D=(1.300−1.105)/1.300=15%. Chênh C−B = 22%−10% = 12 điểm %."
        },
        {
          "tag": "Multi-step",
          "q": "Tỷ trọng đóng góp của cửa hàng B vào tổng doanh thu Q4 toàn chuỗi thấp hơn hay cao hơn tỷ trọng của B trong tổng doanh thu Q1, và chênh lệch bao nhiêu điểm phần trăm?",
          "opts": [
            "Thấp hơn 1,2 điểm %",
            "Thấp hơn 0,7 điểm %",
            "Cao hơn 0,7 điểm %",
            "Không đổi (~19,2%)"
          ],
          "correct": 1,
          "explain": "Tổng Q1 = 1.555 → B chiếm 310/1.555 ≈ 19,9%. Tổng Q4 = 1.925 → B chiếm 370/1.925 ≈ 19,2%. Giảm ~0,7 điểm %."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử sang Q1 năm sau, doanh thu cửa hàng C tăng 12% so với Q4 năm nay, biên gộp giữ nguyên như bình quân năm nay của C và OPEX quý bằng đúng 1/4 OPEX cả năm trên biểu đồ. EBIT Q1 năm sau của C đạt bao nhiêu?",
          "opts": [
            "196,8 triệu",
            "202,4 triệu",
            "210,5 triệu",
            "218,0 triệu"
          ],
          "correct": 1,
          "explain": "Doanh thu Q1 năm sau của C = 650×1,12 = 728 tr. Biên gộp năm C = (2.400−1.080)/2.400 = 55% → Lãi gộp = 728×55% = 400,4 tr. OPEX quý = 792/4 = 198 tr → EBIT = 400,4−198 = 202,4 tr."
        },
        {
          "tag": "Multi-step",
          "q": "Nếu chi phí vận hành (OPEX) của cửa hàng A tăng thêm 10% trong khi doanh thu và giá vốn giữ nguyên, lợi nhuận hoạt động (EBIT) của A giảm bao nhiêu phần trăm?",
          "opts": [
            "10,0%",
            "12,5%",
            "15,0%",
            "18,2%"
          ],
          "correct": 2,
          "explain": "EBIT hiện tại của A = 1.880−940−564 = 376 tr. Khi OPEX tăng 10% tức tăng +56,4 tr → EBIT giảm 56,4/376 = 15,0%."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Dựa trên dữ liệu sẵn có, câu hỏi: 'Lợi nhuận sau thuế (EAT) cả năm của cửa hàng C là bao nhiêu triệu đồng?' — Hai dữ kiện sau có đủ để kết luận không?",
          "dsStatements": [
            "(1) Thuế suất thuế TNDN áp dụng cho toàn chuỗi là 20% trên lợi nhuận trước thuế.",
            "(2) Doanh thu Q4 của cửa hàng C cao hơn trung bình 4 quý của chính cửa hàng này."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 3,
          "explain": "Trên bảng và biểu đồ chỉ có Doanh thu, COGS, OPEX (ra EBIT = 528 tr), KHÔNG có chi phí lãi vay/thu nhập khác để suy ra Lợi nhuận trước thuế (EBT). (2) thừa dữ kiện. Cả (1) và (2) vẫn chưa đủ tính EAT."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Biết chi phí thuê mặt bằng nằm trong OPEX. Câu hỏi: 'Cửa hàng A hay cửa hàng D có tổng chi phí thuê mặt bằng cả năm cao hơn?' — Đánh giá tính đủ của 2 dữ kiện:",
          "dsStatements": [
            "(1) Tiền thuê mặt bằng chiếm đúng 50% tổng OPEX tại cửa hàng A.",
            "(2) Tiền thuê mặt bằng tại cửa hàng D là 260 triệu đồng/năm."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "Từ Biểu đồ biết OPEX của A = 564 tr. Nhờ (1) tính được thuê mặt bằng A = 50%×564 = 282 tr. Nhờ (2) biết mặt bằng D = 260 tr → kết luận được A > D. Phải có cả (1) và (2)."
        }
      ]
    },
    {
      "id": "num2",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Trung bình",
      "title": "Đề 2 — Bảng giá song song, khuyến mãi & quy đổi vùng",
      "time": "~11 phút",
      "minutes": 11,
      "tags": [
        "pricing",
        "promotion",
        "currency",
        "multi-step",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format UVTN 2025 (2 bảng + Footnote KM)",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "apt-guide",
        "cm4"
      ],
      "relatedModules": [
        "marketing",
        "casetypes"
      ],
      "tableTitle": "Bảng 1 (Khu vực Miền Nam — VNĐ) & Bảng 2 (Khu vực Miền Bắc — niêm yết USD)",
      "tableHeaders": [
        "Mã SP",
        "Số CH Miền Nam",
        "Doanh số Nam (trđ)*",
        "Giá niêm yết Nam (kđ)",
        "Doanh số Bắc ($)",
        "Giá niêm yết Bắc ($)"
      ],
      "tableRows": [
        [
          "P1*",
          "18",
          "324",
          "180",
          "13.600",
          "6,80"
        ],
        [
          "P2**",
          "14",
          "228",
          "152",
          "9.600",
          "6,40"
        ],
        [
          "P3",
          "22",
          "295",
          "118",
          "12.000",
          "4,80"
        ],
        [
          "P4*",
          "12",
          "312",
          "195",
          "14.400",
          "7,20"
        ],
        [
          "P5**",
          "16",
          "370",
          "148",
          "8.400",
          "5,60"
        ]
      ],
      "tableNote": "Quy ước: (*) Khuyến mãi Miền Nam: Mua 3 tính tiền 2. (**) Khuyến mãi Miền Nam: Mua 4 tính tiền 3. Miền Bắc không áp dụng khuyến mãi. Doanh số trong bảng ghi nhận theo giá niêm yết trước KM. Tỷ giá quy đổi: 1 USD = 25.000đ (25 nghìn đồng).",
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Khi khách hàng tận dụng tối đa gói khuyến mãi (* hoặc **), thứ tự 5 sản phẩm tại Miền Nam theo ĐƠN GIÁ THỰC TRẢ tăng dần (từ rẻ nhất đến đắt nhất) là:",
          "opts": [
            "P5, P2, P3, P1, P4",
            "P3, P5, P2, P1, P4",
            "P2, P5, P1, P3, P4",
            "P5, P3, P2, P4, P1"
          ],
          "correct": 0,
          "explain": "Giá thực trả sau KM: P1* = 180×2/3 = 120k; P2** = 152×3/4 = 114k; P3 = 118k (không KM); P4* = 195×2/3 = 130k; P5** = 148×3/4 = 111k → Thứ tự tăng dần: P5 (111) < P2 (114) < P3 (118) < P1 (120) < P4 (130)."
        },
        {
          "tag": "Multi-step",
          "q": "Một khách hàng Miền Nam mua trọn 6 hộp P1* và 4 hộp P2** đều theo đúng gói khuyến mãi. Tỷ lệ tiết kiệm thực tế so với tổng giá niêm yết là bao nhiêu (làm tròn 1 chữ số thập phân)?",
          "opts": [
            "28,4%",
            "30,3%",
            "31,7%",
            "33,3%"
          ],
          "correct": 1,
          "explain": "Giá niêm yết: 6×180 + 4×152 = 1.080 + 608 = 1.688k. Thực trả: 4×180 + 3×152 = 720 + 456 = 1.176k. Tiết kiệm = (1.688−1.176)/1.688 = 512/1.688 ≈ 30,3%."
        },
        {
          "tag": "Multi-step",
          "q": "Quy đổi theo tỷ giá 1 USD = 25.000đ, tổng doanh số 5 sản phẩm của Miền Bắc bằng khoảng bao nhiêu phần trăm tổng doanh số Miền Nam?",
          "opts": [
            "88,6%",
            "91,4%",
            "94,8%",
            "98,2%"
          ],
          "correct": 2,
          "explain": "Tổng Bắc = 13.600+9.600+12.000+14.400+8.400 = $58.000 × 25.000đ = 1.450 triệu đ. Tổng Nam = 324+228+295+312+370 = 1.529 triệu đ. Tỷ số = 1.450/1.529 ≈ 94,8%."
        },
        {
          "tag": "Multi-step",
          "q": "Tính sản lượng bán ra (số hộp) tại Miền Nam: hai sản phẩm nào có tổng số hộp bán ra cao nhất bằng nhau?",
          "opts": [
            "P1 và P4",
            "P3 và P5",
            "P2 và P5",
            "P1 và P3"
          ],
          "correct": 1,
          "explain": "Số hộp = Doanh số (kđ)/Giá niêm yết (kđ): P1=324.000/180=1.800; P2=228.000/152=1.500; P3=295.000/118=2.500; P4=312.000/195=1.600; P5=370.000/148=2.500 → P3 và P5 cùng đạt 2.500 hộp."
        },
        {
          "tag": "Multi-step",
          "q": "Nếu sang tháng tới sản lượng bán P3 ở Miền Bắc tăng 20% đồng thời giá bán USD giảm 10% (tỷ giá giữ nguyên), doanh số P3 Miền Bắc khi quy đổi ra VNĐ sẽ chênh lệch thế nào so với doanh số P3 Miền Nam hiện tại?",
          "opts": [
            "Cao hơn 29 triệu đồng",
            "Thấp hơn 14 triệu đồng",
            "Cao hơn 19 triệu đồng",
            "Thấp hơn 29 triệu đồng"
          ],
          "correct": 0,
          "explain": "Doanh số mới P3 Bắc = $12.000 × 1,2 × 0,9 = $12.960. Đổi sang VNĐ: 12.960 × 25.000đ = 324 triệu đ. So với P3 Nam (295 tr): cao hơn 324 − 295 = 29 triệu đ."
        },
        {
          "tag": "Multi-step",
          "q": "Doanh số bình quân trên mỗi cửa hàng Miền Nam của sản phẩm P4 cao hơn hay thấp hơn sản phẩm P1 bao nhiêu triệu đồng/cửa hàng?",
          "opts": [
            "Cao hơn 8,0 triệu/CH",
            "Thấp hơn 4,0 triệu/CH",
            "Cao hơn 12,0 triệu/CH",
            "Bằng nhau (18,0 triệu/CH)"
          ],
          "correct": 0,
          "explain": "Bình quân/CH: P4 = 312 / 12 = 26,0 tr/CH; P1 = 324 / 18 = 18,0 tr/CH → P4 cao hơn 26 − 18 = 8,0 triệu đ/cửa hàng."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Dữ kiện nào đủ để tính ĐỘ CHÊNH LỆCH biên lợi nhuận gộp (bằng đồng) của 1 hộp P1 giữa Miền Bắc và Miền Nam (không khuyến mãi)?",
          "dsStatements": [
            "(1) Giá vốn nhập kho (COGS) của 1 hộp P1 ở cả hai miền đều bằng 95.000đ.",
            "(2) Tỷ giá thị trường tuần sau dự kiến tăng thêm 2%."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Chênh lệch biên gộp/hộp bằng VNĐ khi COGS bằng nhau thực chất bằng chênh lệch giá bán (Bắc: 6,8×25k=170k; Nam: 180k → chênh 10k) — thậm chí chỉ cần biết (1) khẳng định COGS hai miền bằng nhau ở mức 95k là tính được ngay cả biên gộp mỗi miền lẫn mức chênh lệch. (2) nói về tuần sau, không liên quan hiện tại."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Để tính TỔNG TIỀN THU VỀ THỰC TẾ (sau khuyến mãi) của toàn bộ sản lượng P1* đã bán trong tháng ở Miền Nam, hai dữ kiện sau có đủ không?",
          "dsStatements": [
            "(1) Có đúng 60% lượng hộp P1* được mua theo combo 3 hộp khuyến mãi, 40% còn lại mua lẻ từng hộp.",
            "(2) Mỗi cửa hàng Miền Nam bán tối đa 150 hộp P1* trong tháng."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Từ bảng đã tính được tổng lượng bán P1* = 324.000/180 = 1.800 hộp. Nhờ (1) biết chính xác 1.080 hộp tính giá KM (120k) và 720 hộp tính giá niêm yết (180k) → tính ngay tổng doanh thu thực thu = 259,2 tr. (2) không cần thiết."
        }
      ]
    },
    {
      "id": "num3",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Khó",
      "title": "Đề 3 — Lợi nhuận, Dòng tiền âm & Chu kỳ tiền mặt",
      "time": "~12 phút",
      "minutes": 12,
      "tags": [
        "finance",
        "cashflow",
        "working-capital",
        "negative-chart",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format BCG / Corporate Finance",
        "url": "docs/iq-advanced-numeracy-tests.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-numeracy",
        "cm8",
        "func-case"
      ],
      "relatedModules": [
        "casetypes",
        "toolkit"
      ],
      "tableTitle": "Bảng chỉ số Vốn lưu động & Tổng nợ vay theo quý",
      "tableHeaders": [
        "Chỉ tiêu",
        "Q1",
        "Q2",
        "Q3",
        "Q4"
      ],
      "tableRows": [
        [
          "Số ngày phải thu (DSO)",
          "42",
          "40",
          "58",
          "36"
        ],
        [
          "Số ngày tồn kho (DIO)",
          "55",
          "50",
          "72",
          "46"
        ],
        [
          "Số ngày phải trả (DPO)",
          "38",
          "42",
          "35",
          "44"
        ],
        [
          "Tổng nợ vay cuối quý (tỷ đ)",
          "200",
          "190",
          "240",
          "180"
        ]
      ],
      "tableNote": "Chu kỳ chuyển đổi tiền mặt (CCC) = DSO + DIO − DPO. Độ lệch dòng tiền (CapEx + biến động vốn lưu động) = EBIT − Dòng tiền tự do (FCF).",
      "chart": {
        "type": "bar",
        "title": "Biểu đồ: Lợi nhuận hoạt động (EBIT) & Dòng tiền tự do (FCF)",
        "unit": "tỷ đồng",
        "labels": [
          "Q1",
          "Q2",
          "Q3",
          "Q4"
        ],
        "series": [
          {
            "name": "EBIT",
            "data": [
              40,
              52,
              -12,
              68
            ]
          },
          {
            "name": "FCF (có quý âm)",
            "data": [
              -15,
              22,
              -38,
              45
            ]
          }
        ]
      },
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Chu kỳ chuyển đổi tiền mặt (CCC) của Q3 dài hơn Q4 đúng bao nhiêu ngày, và nguyên nhân lớn nhất tạo nên sự cải thiện ở Q4 là hạng mục nào?",
          "opts": [
            "57 ngày — chủ yếu nhờ giảm DIO (−26 ngày) và giảm DSO (−22 ngày)",
            "48 ngày — chủ yếu nhờ tăng DPO (+9 ngày)",
            "57 ngày — chủ yếu nhờ tăng DPO (+9 ngày)",
            "62 ngày — giảm đều ở cả ba chỉ số"
          ],
          "correct": 0,
          "explain": "CCC Q3 = 58+72−35 = 95 ngày. CCC Q4 = 36+46−44 = 38 ngày → Q3 dài hơn 95−38 = 57 ngày. Trong đó DIO giảm 26 ngày và DSO giảm 22 ngày đóng góp 48/57 ngày cải thiện."
        },
        {
          "tag": "Multi-step",
          "q": "Từ Q3 sang Q4, Dòng tiền tự do (FCF) đã phục hồi (biến động dương) tổng cộng bao nhiêu tỷ đồng?",
          "opts": [
            "7 tỷ đồng",
            "68 tỷ đồng",
            "83 tỷ đồng",
            "95 tỷ đồng"
          ],
          "correct": 2,
          "explain": "Q3: FCF = −38 tỷ; Q4: FCF = +45 tỷ. Mức cải thiện = 45 − (−38) = +83 tỷ đồng (bẫy thường gặp: lấy 45−38=7)."
        },
        {
          "tag": "Multi-step",
          "q": "Tổng EBIT cả năm gấp bao nhiêu lần tổng Dòng tiền tự do (FCF) cả năm (làm tròn 1 chữ số thập phân)?",
          "opts": [
            "8,6 lần",
            "9,8 lần",
            "10,6 lần",
            "12,4 lần"
          ],
          "correct": 2,
          "explain": "Tổng EBIT = 40+52−12+68 = 148 tỷ. Tổng FCF = −15+22−38+45 = 14 tỷ. Tỷ số = 148/14 ≈ 10,57 ≈ 10,6 lần."
        },
        {
          "tag": "Multi-step",
          "q": "Tỷ lệ chuyển hóa tiền mặt (FCF / EBIT) của Q4 cao hơn Q2 bao nhiêu điểm phần trăm?",
          "opts": [
            "20,4 điểm %",
            "23,9 điểm %",
            "27,5 điểm %",
            "31,2 điểm %"
          ],
          "correct": 1,
          "explain": "Q4: 45/68 ≈ 66,2%. Q2: 22/52 ≈ 42,3%. Chênh lệch = 66,2 − 42,3 = 23,9 điểm %."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử lãi suất bình quân trên tổng nợ vay là 8%/năm (tính 2%/quý trên số nợ cuối kỳ). Tại Q4, tỷ lệ Nợ vay cuối quý / EBIT quy năm (4 × EBIT quý 4) đạt xấp xỉ:",
          "opts": [
            "0,58x",
            "0,66x",
            "0,75x",
            "0,82x"
          ],
          "correct": 1,
          "explain": "EBIT quy năm theo đà Q4 = 68 × 4 = 272 tỷ. Nợ cuối Q4 = 180 tỷ → 180 / 272 ≈ 0,662x."
        },
        {
          "tag": "Multi-step",
          "q": "Theo công thức chú thích, phần chênh lệch (EBIT − FCF) lớn nhất xảy ra ở quý nào và đạt giá trị bao nhiêu?",
          "opts": [
            "Q1, 55 tỷ đồng",
            "Q2, 30 tỷ đồng",
            "Q3, 50 tỷ đồng",
            "Q1, 25 tỷ đồng"
          ],
          "correct": 0,
          "explain": "Q1: 40−(−15)=55 tỷ; Q2: 52−22=30 tỷ; Q3: −12−(−38)=26 tỷ; Q4: 68−45=23 tỷ → Lớn nhất là Q1 (55 tỷ)."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Biết doanh thu Q4 là 400 tỷ đồng và biên lợi nhuận gộp Q4 là 35%. Để tính GIÁ TRỊ HÀNG TỒN KHO CUỐI Q4 (bằng tỷ đồng), cần dữ kiện nào?",
          "dsStatements": [
            "(1) Biết Q4 có đúng 90 ngày quy chuẩn để tính DIO = (Tồn kho / Giá vốn quý) × 90.",
            "(2) Giá trị phải thu khách hàng cuối Q4 bằng 160 tỷ đồng."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Với Doanh thu=400 tỷ và Biên gộp=35% → Giá vốn Q4 = 65%×400 = 260 tỷ. DIO Q4 = 46 ngày (trong bảng). Biết thêm (1) quy ước 90 ngày tính được Tồn kho = (46/90)×260 ≈ 132,9 tỷ. (2) thừa dữ kiện."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Để biết trong Q3, công ty đã rút tiền mặt đầu kỳ bao nhiêu để bù đắp dòng tiền âm (-38 tỷ) sau khi đã vay thêm nợ mới ròng (+50 tỷ từ Q2→Q3), cần dữ kiện nào?",
          "dsStatements": [
            "(1) Chi phí tài chính ròng và chia cổ tức trong Q3 lần lượt là 4,8 tỷ và 0 tỷ.",
            "(2) Doanh thu Q3 giảm 15% so với Q2."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "FCF đã phản ánh dòng tiền kinh doanh + CapEx. Biết vay ròng Q3 = 240−190 = +50 tỷ, cùng lãi vay + cổ tức từ (1) sẽ xác định chính xác biến động tiền mặt (ΔCash = FCF + ΔNợ − Lãi/Cổ tức). (2) không giúp tính dòng tiền chi tiết."
        }
      ]
    },
    {
      "id": "num4",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Trung bình",
      "title": "Đề 4 — Tăng trưởng MAU, ARPU & Đơn vị kinh tế SaaS",
      "time": "~10 phút",
      "minutes": 10,
      "tags": [
        "saas",
        "unit-economics",
        "cac-ltv",
        "line-chart",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format McKinsey / Product Analytics",
        "url": "docs/iq-numerical-test1-questions.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-num1-q",
        "iq-num1-s",
        "ind-ecom"
      ],
      "relatedModules": [
        "marketing",
        "toolkit"
      ],
      "tableTitle": "Bảng 1: Chỉ số đơn vị kinh tế bình quân 6 tháng đầu năm",
      "tableHeaders": [
        "Ứng dụng",
        "ARPU / tổng MAU (USD/tháng)",
        "Tỷ lệ trả phí (% MAU)",
        "CAC (USD/user mới)",
        "Biên gộp (%)"
      ],
      "tableRows": [
        [
          "App Alpha",
          "1,50",
          "20%",
          "6,00",
          "80%"
        ],
        [
          "App Beta",
          "2,20",
          "35%",
          "8,80",
          "75%"
        ]
      ],
      "tableNote": "Ghi chú: Doanh thu tháng = MAU × ARPU trên tổng MAU. Thời gian hoàn vốn CAC (Payback) = CAC / (ARPU × Biên gộp).",
      "chart": {
        "type": "line",
        "title": "Biểu đồ: Số người dùng hoạt động hàng tháng (MAU) T1–T6",
        "unit": "nghìn người",
        "labels": [
          "T1",
          "T2",
          "T3",
          "T4",
          "T5",
          "T6"
        ],
        "series": [
          {
            "name": "App Alpha",
            "data": [
              80,
              100,
              120,
              140,
              165,
              200
            ]
          },
          {
            "name": "App Beta",
            "data": [
              110,
              115,
              118,
              125,
              130,
              140
            ]
          }
        ]
      },
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Tại tháng T6, dù App Alpha vượt xa App Beta về MAU, nhưng xét về TỔNG DOANH THU THÁNG và LỢI NHUẬN GỘP THÁNG thì so sánh nào đúng?",
          "opts": [
            "Alpha kém Beta 8.000 USD doanh thu, nhưng hơn Beta 9.000 USD lợi nhuận gộp",
            "Alpha hơn Beta 60.000 USD doanh thu và 48.000 USD lợi nhuận gộp",
            "Beta hơn Alpha 8.000 USD doanh thu và 9.000 USD lợi nhuận gộp",
            "Cả doanh thu lẫn lợi nhuận gộp của Alpha đều cao hơn Beta 15%"
          ],
          "correct": 0,
          "explain": "T6 Doanh thu: Alpha = 200k×$1,50 = $300k; Beta = 140k×$2,20 = $308k → Alpha kém $8k. Lợi nhuận gộp: Alpha = 300k×80% = $240k; Beta = 308k×75% = $231k → Alpha hơn $9k."
        },
        {
          "tag": "Multi-step",
          "q": "Từ T1 đến T6, TỔNG DOANH THU GỘP của cả 2 ứng dụng đã tăng trưởng bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?",
          "opts": [
            "58,4%",
            "64,2%",
            "68,0%",
            "73,5%"
          ],
          "correct": 2,
          "explain": "T1 tổng DT = (80×1,50) + (110×2,20) = 120 + 242 = $362k. T6 tổng DT = 300 + 308 = $608k. Tăng trưởng = (608−362)/362 = 246/362 ≈ 68,0%."
        },
        {
          "tag": "Multi-step",
          "q": "Thời gian hoàn vốn CAC (tính bằng tháng) của App Alpha và App Beta lần lượt xấp xỉ bao nhiêu?",
          "opts": [
            "Alpha: 5,0 tháng · Beta: 5,3 tháng",
            "Alpha: 4,0 tháng · Beta: 4,0 tháng",
            "Alpha: 6,0 tháng · Beta: 5,5 tháng",
            "Alpha: 5,0 tháng · Beta: 6,7 tháng"
          ],
          "correct": 0,
          "explain": "Lãi gộp/MAU/tháng: Alpha = 1,50×80% = $1,20 → Payback = 6,00/1,20 = 5,0 tháng. Beta = 2,20×75% = $1,65 → Payback = 8,80/1,65 ≈ 5,33 tháng."
        },
        {
          "tag": "Multi-step",
          "q": "Tại tháng T6, nhóm người dùng có trả phí của App Alpha chiếm khoảng bao nhiêu phần trăm trên TỔNG số người dùng trả phí của cả hai ứng dụng?",
          "opts": [
            "41,2%",
            "44,9%",
            "50,0%",
            "58,8%"
          ],
          "correct": 1,
          "explain": "Trả phí T6: Alpha = 200k×20% = 40k; Beta = 140k×35% = 49k. Tổng = 89k → Alpha chiếm 40/89 ≈ 44,9% (dù MAU chiếm 58,8%!)."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử toàn bộ doanh thu của Alpha chỉ đến từ nhóm 20% người dùng trả phí, mức ARPPU (doanh thu bình quân trên mỗi người trả phí) của Alpha bằng bao nhiêu USD/tháng?",
          "opts": [
            "3,00 USD",
            "5,50 USD",
            "7,50 USD",
            "8,25 USD"
          ],
          "correct": 2,
          "explain": "ARPU tổng = $1,50 chia cho tỷ lệ trả phí 20% = $1,50 / 0,20 = $7,50/user trả phí/tháng."
        },
        {
          "tag": "Multi-step",
          "q": "Tốc độ tăng trưởng tuyệt đối MAU theo tháng của App Alpha đạt mức tăng bình quân/tháng từ T1 đến T6 là bao nhiêu nghìn người, và từ tháng nào Alpha vượt Beta?",
          "opts": [
            "+24 nghìn/tháng · vượt tại T3",
            "+20 nghìn/tháng · vượt tại T4",
            "+24 nghìn/tháng · vượt tại T2",
            "+30 nghìn/tháng · vượt tại T3"
          ],
          "correct": 0,
          "explain": "T1→T6 qua 5 kỳ: (200−80)/5 = 120/5 = +24 nghìn/tháng. So từng tháng: T1(80<110), T2(100<115), T3(120>118) → Vượt tại T3."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Tổng chi phí thu hút người dùng mới (Marketing Spend) trong tháng T2 của App Alpha là bao nhiêu USD?' — Hai dữ kiện sau có đủ để tính chính xác không?",
          "dsStatements": [
            "(1) Trong tháng T2, App Alpha có 15 nghìn người dùng cũ rời bỏ dịch vụ (churn) và toàn bộ người mới đều qua kênh trả phí.",
            "(2) Doanh thu T2 của Alpha bằng 150 nghìn USD."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "MAU T1=80k, T2=100k → Tăng ròng = +20k. Nhờ (1) biết Churn=15k → Số user mới thực tuyển = 20k + 15k = 35k user mới × CAC $6,00 = $210k. (2) suy ra được ngay từ biểu đồ nên thừa."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Giá trị vòng đời ròng (LTV) của một user App Beta lớn hơn bao nhiêu USD so với App Alpha?' — Xét hai dữ kiện sau:",
          "dsStatements": [
            "(1) Tỷ lệ rời bỏ (Monthly Churn) ổn định của App Beta là 5%/tháng.",
            "(2) Thời gian gắn bó trung bình của một user App Alpha là 10 tháng."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "LTV = (ARPU × Biên gộp) × Thời gian gắn bó (hoặc / Churn%). Nhờ (1) tính được LTV Beta = $1,65 / 0,05 = $33,0. Nhờ (2) tính được LTV Alpha = $1,20 × 10 = $12,0 → hiệu số = $21,0. Cần cả (1) và (2)."
        }
      ]
    },
    {
      "id": "num5",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Khó",
      "title": "Đề 5 — Tỷ giá chéo đa tiền tệ & Định giá xuất khẩu",
      "time": "~12 phút",
      "minutes": 12,
      "tags": [
        "fx",
        "cross-rate",
        "export",
        "reverse-pct",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format UVTN 2025 (Cross-FX)",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "cm8",
        "ind-bank"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "tableTitle": "Bảng tỷ giá quy đổi: Số đơn vị ngoại tệ cho 1 USD",
      "tableHeaders": [
        "Đồng tiền (trên 1 USD)",
        "Tuần 1",
        "Tuần 2",
        "Tuần 3",
        "Tuần 4"
      ],
      "tableRows": [
        [
          "Euro (€)",
          "0,90",
          "0,92",
          "0,95",
          "0,93"
        ],
        [
          "Bảng Anh (£)",
          "0,78",
          "0,80",
          "0,82",
          "0,79"
        ],
        [
          "Yên Nhật (¥)",
          "142,5",
          "148,0",
          "152,0",
          "150,0"
        ],
        [
          "Việt Nam (k VNĐ)",
          "24,5",
          "24,8",
          "25,0",
          "25,2"
        ]
      ],
      "tableNote": "Cách đọc: Ở Tuần 1, 1 USD đổi được 0,90 EUR = 0,78 GBP = 142,5 JPY = 24.500 VNĐ (ghi 24,5 k VNĐ). Không tính phí chuyển đổi.",
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Tại Tuần 3, 1 Euro (€) quy đổi chéo sang Yên Nhật (¥) có giá trị bằng bao nhiêu Yên?",
          "opts": [
            "156,0 Yên",
            "160,0 Yên",
            "161,3 Yên",
            "164,5 Yên"
          ],
          "correct": 1,
          "explain": "Tại Tuần 3: 0,95 EUR = 1 USD = 152,0 JPY → 1 EUR = 152,0 / 0,95 = 160,0 Yên."
        },
        {
          "tag": "Multi-step",
          "q": "Một hợp đồng trị giá €92.000 được thanh toán tại Tuần 2 và quy đổi thẳng sang VNĐ theo tỷ giá Tuần 2 sẽ thu về bao nhiêu triệu VNĐ?",
          "opts": [
            "2.281,6 triệu",
            "2.480,0 triệu",
            "2.520,0 triệu",
            "2.688,0 triệu"
          ],
          "correct": 1,
          "explain": "Đổi EUR sang USD tại W2: 92.000 / 0,92 = 100.000 USD. Đổi sang VNĐ tại W2: 100.000 × 24,8k = 2.480 triệu đ."
        },
        {
          "tag": "Multi-step",
          "q": "Tại Tuần 4, giá cổ phiếu Z là £15,80. Biết khi quy đổi sang Euro theo tỷ giá Tuần 4, mức giá Euro hiện tại đang thấp hơn 20% so với giá Euro 1 năm trước. Giá 1 năm trước tính bằng Euro là bao nhiêu?",
          "opts": [
            "€22,40",
            "€23,25",
            "€24,50",
            "€25,10"
          ],
          "correct": 1,
          "explain": "£15,80 tại W4 = 15,80 / 0,79 = $20,00 → sang EUR W4 = 20,00 × 0,93 = €18,60. Do thấp hơn 20% (tức bằng 80% giá cũ) → Giá 1 năm trước = 18,60 / 0,80 = €23,25."
        },
        {
          "tag": "Multi-step",
          "q": "Một lô linh kiện niêm yết giá ¥15.200/chiếc ở Tuần 3 tương đương bao nhiêu Bảng Anh (£) theo tỷ giá Tuần 3?",
          "opts": [
            "£79,00",
            "£80,00",
            "£82,00",
            "£85,40"
          ],
          "correct": 2,
          "explain": "¥15.200 tại W3 = 15.200 / 152,0 = $100,00 → quy sang Bảng Anh W3: 100 × 0,82 = £82,00."
        },
        {
          "tag": "Multi-step",
          "q": "Tính từ Tuần 1 đến Tuần 3, đồng tiền nào mất giá nhiều nhất tính theo tỷ lệ % so với đồng USD (tức cần thêm nhiều % đơn vị ngoại tệ hơn để đổi 1 USD)?",
          "opts": [
            "Euro (+5,56%)",
            "Bảng Anh (+5,13%)",
            "Yên Nhật (+6,67%)",
            "VNĐ (+2,04%)"
          ],
          "correct": 2,
          "explain": "Yên Nhật tăng từ 142,5 → 152,0 (+9,5 / 142,5 = +6,67%), cao hơn EUR (+5,56%), GBP (+5,13%) và VNĐ (+2,04%)."
        },
        {
          "tag": "Multi-step",
          "q": "Doanh nghiệp sản xuất lô hàng với giá vốn nội địa 1.860 nghìn VNĐ/chiếc và bán xuất khẩu với giá cố định €93,00/chiếc vào Tuần 4. Biên lợi nhuận gộp thu được bằng VNĐ đạt xấp xỉ:",
          "opts": [
            "24,5%",
            "26,2%",
            "27,8%",
            "29,4%"
          ],
          "correct": 1,
          "explain": "€93 tại W4 = 93 / 0,93 = $100 = 2.520 nghìn đ. Lãi gộp = 2.520 − 1.860 = 660 nghìn đ → Biên gộp = 660 / 2.520 ≈ 26,2%."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Khách hàng Nhật Bản đặt mua đơn hàng trị giá 50.000 USD vào Tuần 1 và thanh toán thực tế ở Tuần 4 bằng Yên Nhật. Để tính được khách hàng phải trả nhiều hơn hay ít hơn bao nhiêu Yên do trễ 3 tuần (so với thanh toán ngay tại Tuần 1), cần dữ kiện nào?",
          "dsStatements": [
            "(1) Tỷ giá thỏa thuận trong hợp đồng thả nổi hoàn toàn theo tỷ giá giao ngay ngày thanh toán.",
            "(2) Chi phí vận chuyển đường biển chiếm 6% giá trị hợp đồng."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Ta đã có tỷ giá JPY/USD ở cả W1 (142,5) và W4 (150,0). Chỉ cần (1) xác nhận dùng tỷ giá ngày thanh toán (không chốt tỷ giá W1) là tính được ngay 50.000×(150−142,5) = +375.000 Yên. (2) thừa."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Tổng lợi nhuận sau tỷ giá (bằng VNĐ) của quỹ đầu tư X khi mua tài sản bằng GBP ở Tuần 1 và bán ra bằng GBP ở Tuần 4 là bao nhiêu?' — Xét 2 dữ kiện:",
          "dsStatements": [
            "(1) Quỹ X đầu tư 100% số vốn 1 tỷ VNĐ ở Tuần 1 để mua tài sản.",
            "(2) Giá trị tài sản bằng Bảng Anh đã tăng thêm 10% từ Tuần 1 đến Tuần 4."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "Tỷ giá GBP/VND xác định được cả W1 (24,5/0,78) và W4 (25,2/0,79). Cần cả vốn đầu tư gốc (1) lẫn mức tăng tài sản bằng GBP (2) mới tính ra đúng giá trị lợi nhuận tuyệt đối bằng VNĐ."
        }
      ]
    },
    {
      "id": "num6",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Khó",
      "title": "Đề 6 — Hiệu suất 4 nhà máy, Phế phẩm & Hòa vốn",
      "time": "~12 phút",
      "minutes": 12,
      "tags": [
        "operations",
        "manufacturing",
        "scrap",
        "breakeven",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format McKinsey Ops / SHL",
        "url": "docs/iq-advanced-numeracy-tests.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-numeracy",
        "cm3"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "tableTitle": "Bảng 1: Cấu trúc chi phí, giá bán & tỷ lệ phế phẩm hàng tháng",
      "tableHeaders": [
        "Nhà máy",
        "Tỷ lệ phế phẩm",
        "Biến phí / sp thô (kđ)",
        "Định phí tháng (trđ)",
        "Giá bán / sp đạt chuẩn (kđ)"
      ],
      "tableRows": [
        [
          "NM1",
          "5%",
          "30",
          "1.200",
          "60"
        ],
        [
          "NM2",
          "10%",
          "35",
          "1.800",
          "65"
        ],
        [
          "NM3",
          "10%",
          "32",
          "1.400",
          "60"
        ],
        [
          "NM4",
          "4%",
          "28",
          "1.100",
          "55"
        ]
      ],
      "tableNote": "Lưu ý: Phế phẩm loại bỏ không bán được nhưng VẪN chịu biến phí sản xuất thô. Doanh thu chỉ tính trên sản lượng đạt chuẩn = Sản lượng thô × (1 − Tỷ lệ phế phẩm).",
      "chart": {
        "type": "bar",
        "title": "Biểu đồ: Công suất thiết kế & Sản lượng sản xuất thô hàng tháng",
        "unit": "nghìn sp",
        "labels": [
          "NM1",
          "NM2",
          "NM3",
          "NM4"
        ],
        "series": [
          {
            "name": "Công suất thiết kế",
            "data": [
              100,
              160,
              125,
              80
            ]
          },
          {
            "name": "Sản lượng thô",
            "data": [
              80,
              120,
              90,
              75
            ]
          }
        ]
      },
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Nếu NM2 cải tiến quy trình để giảm tỷ lệ phế phẩm từ 10% xuống còn 5% trên cùng sản lượng thô (120 nghìn sp), lợi nhuận ròng tháng của NM2 sẽ tăng thêm bao nhiêu phần trăm?",
          "opts": [
            "28,5%",
            "34,0%",
            "38,2%",
            "42,6%"
          ],
          "correct": 2,
          "explain": "Hiện tại NM2: sp chuẩn = 120×90% = 108k → DT = 108×65 = 7.020 tr; Tổng CP = 120×35 + 1.800 = 6.000 tr → Lãi = 1.020 tr. Giảm phế phẩm còn 5% → sp chuẩn = 114k (+6k sp × 65k = +390 tr DT, CP không đổi) → Lãi tăng 390/1.020 ≈ 38,2%."
        },
        {
          "tag": "Multi-step",
          "q": "Tỷ lệ phế phẩm bình quân gia quyền trên toàn hệ thống 4 nhà máy trong tháng đạt xấp xỉ:",
          "opts": [
            "6,9%",
            "7,3%",
            "7,7%",
            "8,1%"
          ],
          "correct": 2,
          "explain": "Tổng sản lượng thô = 80+120+90+75 = 365k sp. Tổng phế phẩm = 4+12+9+3 = 28k sp → Tỷ lệ gia quyền = 28 / 365 ≈ 7,7%."
        },
        {
          "tag": "Multi-step",
          "q": "Biên lợi nhuận ròng gộp chung (Tổng lợi nhuận / Tổng doanh thu) của cả 4 nhà máy đạt bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?",
          "opts": [
            "14,8%",
            "16,3%",
            "17,5%",
            "18,9%"
          ],
          "correct": 1,
          "explain": "DT (trđ): NM1=76×60=4.560; NM2=108×65=7.020; NM3=81×60=4.860; NM4=72×55=3.960 → Tổng DT=20.400 tr. Tổng Lãi = 960+1.020+580+760 = 3.320 tr → 3.320/20.400 ≈ 16,3%."
        },
        {
          "tag": "Multi-step",
          "q": "Chi phí sản xuất bình quân thực tế (Tổng chi phí / Số sản phẩm đạt chuẩn) tại nhà máy nào CAO NHẤT?",
          "opts": [
            "NM1 (47,4k)",
            "NM2 (55,6k)",
            "NM3 (52,8k)",
            "NM4 (44,4k)"
          ],
          "correct": 1,
          "explain": "Giá thành/sp chuẩn: NM1=3.600/76=47,4k; NM2=6.000/108=55,6k; NM3=4.280/81=52,8k; NM4=3.200/72=44,4k → NM2 cao nhất (nhưng giá bán cũng cao nhất 65k)."
        },
        {
          "tag": "Multi-step",
          "q": "Tại nhà máy NM1, với tỷ lệ phế phẩm hiện tại là 5%, cần sản xuất ít nhất bao nhiêu nghìn sản phẩm THÔ mỗi tháng để đạt điểm hòa vốn (Lợi nhuận = 0)?",
          "opts": [
            "40,0 nghìn",
            "42,2 nghìn",
            "44,4 nghìn",
            "47,6 nghìn"
          ],
          "correct": 2,
          "explain": "Mỗi sp thô tạo ra 0,95 sp chuẩn → doanh thu thu về 0,95×60k = 57k/sp thô, trừ 30k biến phí → đóng góp 27k/sp thô. Điểm hòa vốn = 1.200.000k / 27k ≈ 44,4 nghìn sp thô."
        },
        {
          "tag": "Multi-step",
          "q": "Nếu NM4 chạy hết 100% công suất thiết kế (80 nghìn sp thô) và giữ nguyên tỷ lệ phế phẩm 4%, lợi nhuận tháng của NM4 sẽ tăng thêm bao nhiêu triệu đồng?",
          "opts": [
            "108 triệu",
            "124 triệu",
            "135 triệu",
            "150 triệu"
          ],
          "correct": 1,
          "explain": "Mỗi thêm 1 nghìn sp thô ở NM4 lãi thêm: 0,96×55 − 28 = 52,8 − 28 = 24,8 triệu. Tăng từ 75k lên 80k (+5k sp thô) → +5 × 24,8 = +124 triệu đồng."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Nếu chuyển 20% sản lượng thô từ NM3 sang sản xuất tại NM1 (hiện còn 20k công suất trống), tổng lợi nhuận toàn hệ thống thay đổi thế nào?' — Đánh giá 2 dữ kiện sau:",
          "dsStatements": [
            "(1) Sản phẩm của NM1 và NM3 có thể bán thay thế hoàn toàn ở giá 60k/sp tại cùng thị trường mục tiêu.",
            "(2) Chi phí vận chuyển liên vùng cho mỗi sp đạt chuẩn từ NM1 về kho khu vực 3 là 2.000đ/sp."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "Khối lượng chuyển = 20%×90 = 18k sp thô (vừa khít 20k công suất dư ở NM1). Dù biết chi phí/sp ở bảng, cần (1) xác nhận tính thay thế sản phẩm & giá bán không đổi và (2) biết phí vận chuyển phát sinh mới tính đúng chênh lệch lợi nhuận ròng."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Tổng công suất thiết kế toàn hệ thống sẽ tăng thêm bao nhiêu nghìn sản phẩm/tháng sau kế hoạch nâng cấp?' — Xét 2 dữ kiện:",
          "dsStatements": [
            "(1) Chỉ các nhà máy đang vận hành từ 78% công suất thiết kế trở lên mới được mở rộng công suất thêm 20%.",
            "(2) Chi phí đầu tư CapEx cho mỗi 10 nghìn công suất tăng thêm là 4 tỷ đồng."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Từ Biểu đồ tính hiệu suất: NM1 = 80/100 = 80%, NM2 = 120/160 = 75%, NM3 = 90/125 = 72%, NM4 = 75/80 = 93,75%. Nhờ (1) xác định đúng NM1 (100k) và NM4 (80k) đạt >=78% → Công suất tăng = 20%×(100+80) = 36 nghìn sp/tháng. (2) thừa dữ kiện CapEx."
        }
      ]
    },
    {
      "id": "num7",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Khó",
      "title": "Đề 7 — Phễu Performance Marketing, CPA & ROAS",
      "time": "~12 phút",
      "minutes": 12,
      "tags": [
        "digital-marketing",
        "roas",
        "cac",
        "funnel",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry / MT Digital",
        "url": "docs/mkt-foundation-4-data.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "mkt4",
        "mkt5",
        "apt-guide"
      ],
      "relatedModules": [
        "marketing",
        "toolkit"
      ],
      "tableTitle": "Bảng hiệu suất 4 kênh quảng cáo trong tháng",
      "tableHeaders": [
        "Kênh",
        "Chi phí Ads (trđ)",
        "CPC (đ/click)",
        "Tỷ lệ chốt CVR (%)",
        "Giá trị đơn AOV (kđ)",
        "Biên gộp (%)"
      ],
      "tableRows": [
        [
          "Search Ads",
          "120",
          "6.000",
          "4,0%",
          "500",
          "50%"
        ],
        [
          "Social Video",
          "180",
          "3.000",
          "2,0%",
          "420",
          "45%"
        ],
        [
          "Display Banner",
          "80",
          "2.000",
          "1,0%",
          "450",
          "45%"
        ],
        [
          "Affiliate",
          "90",
          "4.500",
          "4,5%",
          "400",
          "50%"
        ]
      ],
      "tableNote": "Công thức: Số click = Chi phí Ads / CPC; Số đơn = Số click × CVR; Doanh thu = Số đơn × AOV; Đóng góp ròng sau Ads = (Doanh thu × Biên gộp) − Chi phí Ads; CPA = Chi phí Ads / Số đơn.",
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Kênh nào mang lại Lợi nhuận đóng góp ròng sau chi phí quảng cáo CAO NHẤT trong tháng, và đạt bao nhiêu triệu đồng?",
          "opts": [
            "Search Ads (+80,0 trđ)",
            "Social Video (+46,8 trđ)",
            "Affiliate (+90,0 trđ)",
            "Search Ads (+120,0 trđ)"
          ],
          "correct": 2,
          "explain": "Affiliate: 90tr/4,5k = 20.000 click × 4,5% = 900 đơn × 400k = 360 tr DT × 50% = 180 tr lãi gộp − 90 tr Ads = +90,0 trđ (cao hơn Search +80 tr, Social +46,8 tr, Display +1 tr)."
        },
        {
          "tag": "Multi-step",
          "q": "So sánh chi phí thu hút 1 đơn hàng (CPA) giữa kênh thấp nhất và kênh cao nhất trên bảng, chênh lệch đúng bằng:",
          "opts": [
            "50.000đ",
            "80.000đ",
            "100.000đ",
            "120.000đ"
          ],
          "correct": 2,
          "explain": "CPA = CPC / CVR: Search = 6k/0,04 = 150k; Social = 3k/0,02 = 150k; Display = 2k/0,01 = 200k; Affiliate = 4,5k/0,045 = 100k → Chênh 200k − 100k = 100.000đ."
        },
        {
          "tag": "Multi-step",
          "q": "Với kênh Search Ads, mức giá đấu thầu CPC TỐI ĐA có thể chấp nhận được để kênh vừa chạm điểm hòa vốn sau chi phí quảng cáo (Đóng góp ròng = 0, giả sử CVR/AOV/Biên gộp không đổi) là bao nhiêu?",
          "opts": [
            "8.000đ/click",
            "9.500đ/click",
            "10.000đ/click",
            "12.000đ/click"
          ],
          "correct": 2,
          "explain": "Mỗi đơn Search tạo lãi gộp tối đa = 500k × 50% = 250k → CPA hòa vốn = 250k → CPC tối đa = 250k × CVR(4%) = 10.000đ/click."
        },
        {
          "tag": "Multi-step",
          "q": "Nếu sang tháng tới giá CPC của Social Video tăng thêm 25% trong khi ngân sách Ads giữ nguyên 180 trđ (CVR, AOV, Biên gộp giữ nguyên), đóng góp ròng sau Ads của kênh này còn lại bao nhiêu?",
          "opts": [
            "+1,44 triệu đồng",
            "+11,70 triệu đồng",
            "−5,20 triệu đồng",
            "+18,60 triệu đồng"
          ],
          "correct": 0,
          "explain": "CPC mới = 3.000×1,25 = 3.750đ → Click = 180tr/3.750 = 48.000 click → Đơn = 960 → DT = 960×420k = 403,2 tr → Lãi gộp = 403,2×45% = 181,44 tr → Ròng = 181,44 − 180 = +1,44 trđ."
        },
        {
          "tag": "Multi-step",
          "q": "Tính CPA bình quân chung (Blended CPA = Tổng chi phí Ads / Tổng số đơn) của cả 4 kênh trong tháng (làm tròn đến hàng nghìn đồng):",
          "opts": [
            "135.000đ",
            "142.000đ",
            "148.000đ",
            "150.000đ"
          ],
          "correct": 1,
          "explain": "Tổng chi phí = 120+180+80+90 = 470 trđ. Tổng đơn = 800+1.200+400+900 = 3.300 đơn → CPA chung = 470.000k / 3.300 ≈ 142,4k ≈ 142.000đ."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử rút 40 trđ từ Display Banner (vốn chỉ hòa vốn nhẹ) chuyển toàn bộ sang Search Ads, giả định hiệu quả cận biên trên bảng vẫn giữ nguyên không giảm. Tổng lợi nhuận ròng cả hệ thống sẽ thay đổi thêm bao nhiêu triệu đồng?",
          "opts": [
            "+18,2 trđ",
            "+26,2 trđ",
            "+32,0 trđ",
            "+40,0 trđ"
          ],
          "correct": 1,
          "explain": "Display tạo ròng +1 tr trên 80 tr Ads (tức +0,5 tr cho mỗi 40 tr rút đi → mất 0,5 tr). Search Ads tạo +80 tr trên 120 tr Ads (+66,67% trên chi phí Ads) → thêm 40 tr mang về +26,67 tr ròng. Ròng tăng thêm = +26,67 − 0,50 ≈ +26,2 trđ."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Để biết kênh Search Ads có Tỷ lệ nhấp (CTR) đạt ít nhất 2,5% hay không, cần dữ kiện nào?",
          "dsStatements": [
            "(1) Quảng cáo Search Ads được hiển thị (impressions) tổng cộng 750.000 lượt trong tháng.",
            "(2) Tỷ lệ khách hàng mới quay lại mua lần 2 ở Search Ads là 30%."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Từ bảng tính được Số click Search Ads = 120tr / 6k = 20.000 click. Nhờ (1) biết Impressions = 750.000 → CTR = 20.000 / 750.000 ≈ 2,67% (>= 2,5%). (2) không liên quan."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Tổng lợi nhuận ròng cuối cùng của chiến dịch 4 kênh (sau khi trừ thêm cả chi phí nhân sự vận hành team Marketing) là bao nhiêu?' — Đánh giá 2 dữ kiện:",
          "dsStatements": [
            "(1) Lương và phúc lợi team Marketing chiếm đúng 8% tổng doanh thu thu về từ 4 kênh.",
            "(2) Chi phí hoa hồng cổng thanh toán đã nằm sẵn trong giá vốn (tức đã trừ để ra Biên gộp)."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "Từ bảng tính được Đóng góp ròng sau Ads = 217,8 tr và Tổng Doanh thu = 1.444 tr. Nhờ (1) tính được chi phí team = 8%×1.444 = 115,52 tr. Nhưng vẫn cần (2) để khẳng định không còn chi phí thanh toán ẩn ngoài COGS trước khi kết luận lợi nhuận ròng cuối cùng."
        }
      ]
    },
    {
      "id": "num8",
      "entityType": "quiz",
      "category": "numerical",
      "difficulty": "Khó",
      "title": "Đề 8 — Chi phí nhiên liệu đội xe & Chuyển đổi xe điện",
      "time": "~12 phút",
      "minutes": 12,
      "tags": [
        "logistics",
        "ev",
        "energy",
        "line-chart",
        "sensitivity",
        "data-sufficiency"
      ],
      "source": {
        "label": "Tự biên soạn · format BCG Potential / Case Logistics",
        "url": "docs/iq-advanced-numeracy-tests.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-numeracy",
        "cm3"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "tableTitle": "Bảng quy mô vận hành & doanh thu năm 2025 theo đội xe",
      "tableHeaders": [
        "Đội xe",
        "Số đầu xe",
        "Quãng đường / xe / năm",
        "Định mức dầu (lít/100km)",
        "Doanh thu 2025 (tỷ đ)"
      ],
      "tableRows": [
        [
          "Miền Bắc",
          "40",
          "60.000 km",
          "25",
          "48"
        ],
        [
          "Miền Trung",
          "30",
          "50.000 km",
          "28",
          "32"
        ],
        [
          "Miền Nam",
          "50",
          "70.000 km",
          "24",
          "72"
        ],
        [
          "ĐBSCL",
          "20",
          "60.000 km",
          "25",
          "24"
        ]
      ],
      "tableNote": "Lưu ý: Toàn đội xe năm 2025 hiện chạy 100% dầu Diesel. Xe tải điện (EV) dự kiến tiêu thụ 120 kWh điện / 100km.",
      "chart": {
        "type": "line",
        "title": "Biểu đồ: Giá dầu Diesel (kđ/lít) & Giá điện sạc (kđ/kWh) 2021–2025",
        "unit": "nghìn đồng",
        "labels": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "series": [
          {
            "name": "Dầu Diesel (kđ/lít)",
            "data": [
              16.0,
              22.0,
              20.0,
              21.0,
              24.0
            ]
          },
          {
            "name": "Điện sạc EV (kđ/kWh)",
            "data": [
              3.0,
              3.2,
              3.5,
              3.8,
              4.0
            ]
          }
        ]
      },
      "questions": [
        {
          "tag": "Multi-step",
          "q": "Năm 2025, tổng chi phí nhiên liệu Diesel của toàn bộ 4 đội xe chiếm khoảng bao nhiêu phần trăm trên tổng doanh thu vận tải?",
          "opts": [
            "26,8%",
            "28,1%",
            "29,5%",
            "31,2%"
          ],
          "correct": 2,
          "explain": "Tổng lít dầu (nghìn lít): Bắc 40×600×25/1000=600; Trung 30×500×28/1000=420; Nam 50×700×24/1000=840; ĐBSCL 20×600×25/1000=300 → Tổng = 2.160 nghìn lít × 24k/lít = 51,84 tỷ đ / 176 tỷ DT ≈ 29,5%."
        },
        {
          "tag": "Multi-step",
          "q": "Đội xe nào có tỷ lệ (Chi phí dầu 2025 / Doanh thu) CAO NHẤT, và tỷ lệ đó bằng bao nhiêu phần trăm?",
          "opts": [
            "Miền Bắc (30,0%)",
            "Miền Trung (31,5%)",
            "Miền Nam (28,0%)",
            "ĐBSCL (30,0%)"
          ],
          "correct": 1,
          "explain": "Chi phí dầu 2025 (tỷ đ): Bắc=14,4/48=30,0%; Trung=420k×24k=10,08/32=31,5%; Nam=20,16/72=28,0%; ĐBSCL=7,2/24=30,0% → Miền Trung cao nhất (31,5%)."
        },
        {
          "tag": "Multi-step",
          "q": "Tại Miền Nam năm 2025, nếu chuyển đổi đúng 30% tổng quãng đường vận hành sang chạy xe tải điện EV (120 kWh/100km), riêng chi phí năng lượng tiết kiệm được trong năm là bao nhiêu?",
          "opts": [
            "0,840 tỷ đồng",
            "1,008 tỷ đồng",
            "1,152 tỷ đồng",
            "1,260 tỷ đồng"
          ],
          "correct": 1,
          "explain": "Ở 2025, mỗi 100km tại Miền Nam: chạy Diesel tốn 24×24k = 576k; chạy EV tốn 120×4k = 480k → tiết kiệm 96k/100km. 30% quãng đường Miền Nam = 0,3×50×70.000 = 1.050.000 km (= 10.500 lần 100km) → Tiết kiệm = 10.500 × 96k = 1,008 tỷ đồng."
        },
        {
          "tag": "Multi-step",
          "q": "Tính từ 2021 đến 2025, tốc độ tăng % tích lũy của giá dầu Diesel chênh lệch bao nhiêu điểm phần trăm so với tốc độ tăng % của giá điện sạc EV?",
          "opts": [
            "12,5 điểm %",
            "16,7 điểm %",
            "20,0 điểm %",
            "25,0 điểm %"
          ],
          "correct": 1,
          "explain": "Diesel tăng (24−16)/16 = +50,0%. Điện EV tăng (4,0−3,0)/3,0 = +33,33%. Chênh lệch = 50,0 − 33,33 ≈ 16,7 điểm %."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử các đội xe giữ nguyên quãng đường năm 2025 như năm 2024, riêng biến động giá dầu từ 21k (2024) lên 24k (2025) đã làm chi phí nhiên liệu toàn công ty đội thêm bao nhiêu tỷ đồng?",
          "opts": [
            "4,32 tỷ đồng",
            "5,40 tỷ đồng",
            "6,48 tỷ đồng",
            "7,20 tỷ đồng"
          ],
          "correct": 2,
          "explain": "Tổng lượng dầu = 2.160 nghìn lít. Giá tăng +3k/lít (24−21) → Chi phí đội thêm = 2.160k × 3k = 6,48 tỷ đồng."
        },
        {
          "tag": "Multi-step",
          "q": "Giả sử doanh thu 100% giữ nguyên, nếu biên lợi nhuận ròng (EAT/Doanh thu) năm 2025 của công ty hiện đang là 8%, thì giá dầu tăng thêm +20% (từ 24k lên 28,8k) sẽ làm lợi nhuận ròng giảm bao nhiêu phần trăm?",
          "opts": [
            "36,8%",
            "54,2%",
            "64,5%",
            "73,6%"
          ],
          "correct": 3,
          "explain": "Lợi nhuận ròng hiện tại = 8%×176 = 14,08 tỷ. Giá dầu tăng 20% → chi phí dầu (51,84 tỷ) tăng thêm 51,84×20% = 10,368 tỷ → Lãi ròng giảm 10,368 / 14,08 ≈ 73,6%."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Thời gian hoàn vốn (Payback) khi mua mới 10 xe tải điện EV thay thế cho 10 xe dầu Diesel tại Miền Nam (tính từ phần tiết kiệm nhiên liệu ròng hàng năm) là bao nhiêu năm?' — Xét 2 dữ kiện:",
          "dsStatements": [
            "(1) Giá mua ròng chênh lệch cao hơn của mỗi chiếc xe điện so với xe dầu là 450 triệu đồng/xe (đã trừ giá thanh lý xe cũ).",
            "(2) Chi phí bảo dưỡng hàng năm của mỗi xe điện thấp hơn xe dầu 18 triệu đồng/xe và giá điện/dầu giữ nguyên mức 2025."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 0,
          "explain": "Chú ý câu hỏi chỉ hỏi: 'tính từ phần tiết kiệm NHIÊN LIỆU ròng hàng năm' (không tính bảo dưỡng)! Nhờ bảng tính được tiết kiệm nhiên liệu 1 xe Nam/năm = 700×96k = 67,2 tr. Chỉ cần (1) biết phần đầu tư chênh 450 tr là chia ra ngay 450/67,2 ≈ 6,7 năm. (2) không cần thiết cho phạm vi câu hỏi."
        },
        {
          "tag": "Data Sufficiency",
          "q": "Hỏi: 'Tổng lợi nhuận trước thuế năm 2025 của toàn bộ 4 đội xe đạt bao nhiêu tỷ đồng?' — Xét 2 dữ kiện:",
          "dsStatements": [
            "(1) Chi phí nhiên liệu năm 2025 chiếm đúng 40% tổng chi phí vận hành (bao gồm cả khấu hao, lương tài xế và phí cầu đường).",
            "(2) Công ty không có doanh thu hay chi phí tài chính bất thường ngoài vận tải."
          ],
          "opts": [
            "Chỉ (1) đủ, còn (2) riêng lẻ không đủ",
            "Chỉ (2) đủ, còn (1) riêng lẻ không đủ",
            "Cần kết hợp cả (1) và (2) mới đủ",
            "Ngay cả kết hợp cả (1) và (2) vẫn không đủ"
          ],
          "correct": 2,
          "explain": "Biết Tổng Doanh thu = 176 tỷ và Chi phí dầu = 51,84 tỷ. Nhờ (1) tính Tổng CP vận hành = 51,84/40% = 129,6 tỷ → Lãi vận hành = 46,4 tỷ. Cần thêm (2) xác nhận không có thu/chi tài chính hay bất thường mới kết luận EBT = 46,4 tỷ."
        }
      ]
    }
  ],
  "verbal": [
    {
      "id": "verb1",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Trung bình",
      "title": "Đề 1 — Mở rộng chuỗi bán lẻ ra Hà Nội",
      "time": "~8 phút",
      "minutes": 8,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "retail",
        "expansion",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL Verify / UVTN Verbal",
        "url": "docs/iq-verbal-reasoning-workbook.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-verbal",
        "cm2",
        "apt-real"
      ],
      "relatedModules": [
        "casetypes",
        "toolkit"
      ],
      "passage": "Chuỗi siêu thị mini AnBinh hiện vận hành 120 cửa hàng tại TP.HCM, nắm giữ 18% thị phần kênh bán lẻ hiện đại trong thành phố. Trước sức ép bão hòa mặt bằng ở quận trung tâm, Ban Giám đốc đang thẩm định kế hoạch Bắc tiến tại Hà Nội, nơi quy mô kênh bán lẻ hiện đại tăng trưởng bình quân 12%/năm suốt ba năm qua, song hai đối thủ dẫn đầu đã chiếm tới 55% thị phần kết hợp. Báo cáo nội bộ ghi nhận giá thuê mặt bằng cùng phân khúc tại Hà Nội cao hơn TP.HCM khoảng 20%, trong khi giá trị giỏ hàng trung bình trên mỗi hóa đơn tại Hà Nội lại thấp hơn khoảng 5% so với TP.HCM. Đề án thí điểm dự kiến mở 15 cửa hàng đầu tiên tại Hà Nội ngay trong Năm 1 bằng nguồn vốn 80 tỷ đồng — mức đầu tư này thấp hơn 10% so với ngân sách khởi điểm AnBinh từng giải ngân khi thâm nhập TP.HCM cách đây năm năm. Tuy vậy, đại diện tài chính lưu ý số liệu dự phóng chưa tính tới biến động chi phí logistics lạnh liên vùng.",
      "questions": [
        {
          "q": "AnBinh hiện là chuỗi siêu thị mini giữ thị phần số một tại kênh bán lẻ hiện đại ở TP.HCM.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: đoạn văn chỉ nêu AnBinh nắm 18% thị phần, không cho biết các đối thủ tại TP.HCM chiếm bao nhiêu."
        },
        {
          "q": "Tổng thị phần kết hợp của hai đối thủ lớn tại Hà Nội cao hơn gấp ba lần thị phần của AnBinh tại TP.HCM.",
          "correct": 0,
          "explain": "Đúng: 55% > 3 × 18% (= 54%). Suy ra chính xác bằng số liệu trong bài."
        },
        {
          "q": "Giá trị hóa đơn trung bình thấp hơn tại Hà Nội đi kèm với việc giá thuê mặt bằng ở đây cũng cao hơn TP.HCM.",
          "correct": 0,
          "explain": "Đúng: báo cáo nêu mặt bằng tại Hà Nội cao hơn ~20% và giỏ hàng trung bình thấp hơn ~5%."
        },
        {
          "q": "Ngân sách 80 tỷ cho kế hoạch Hà Nội cao hơn mức vốn AnBinh từng giải ngân khi thâm nhập TP.HCM cách đây năm năm.",
          "correct": 1,
          "explain": "Sai: 80 tỷ 'thấp hơn 10%' so với ngân sách khởi điểm từng giải ngân tại TP.HCM."
        },
        {
          "q": "Tốc độ tăng trưởng 12%/năm của kênh hiện đại tại Hà Nội cao hơn tốc độ tăng trưởng tại TP.HCM.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ nói mặt bằng quận trung tâm TP.HCM bão hòa chứ không nêu số % tăng trưởng của TP.HCM."
        },
        {
          "q": "Báo cáo dự phóng tài chính cho dự án Hà Nội đã phản ánh đầy đủ chi phí vận chuyển lạnh liên vùng.",
          "correct": 1,
          "explain": "Sai: câu cuối nêu rõ số liệu dự phóng CHƯA tính tới biến động chi phí logistics lạnh liên vùng."
        },
        {
          "q": "Trong Năm 1, quy mô số cửa hàng dự kiến mở mới tại Hà Nội chỉ bằng một phần tám số cửa hàng hiện có ở TP.HCM.",
          "correct": 0,
          "explain": "Đúng: 15 / 120 = 1/8."
        },
        {
          "q": "Nhờ tổng vốn đầu tư chỉ 80 tỷ, AnBinh chắc chắn đạt điểm hòa vốn sớm hơn so với thời điểm mở tại TP.HCM.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: không có thông tin về thời gian hòa vốn ở cả hai thị trường."
        }
      ]
    },
    {
      "id": "verb2",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Trung bình",
      "title": "Đề 2 — Tái phân bổ ngân sách truyền thông FMCG",
      "time": "~8 phút",
      "minutes": 8,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "marketing",
        "budget",
        "brand",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / Korn Ferry Verbal",
        "url": "docs/iq-verbal-reasoning-workbook.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-verbal",
        "cm5",
        "mkt5"
      ],
      "relatedModules": [
        "marketing"
      ],
      "passage": "Một tập đoàn hàng tiêu dùng nhanh (FMCG) hiện phân bổ 60% ngân sách truyền thông cho quảng cáo truyền hình truyền thống, 25% cho nền tảng mạng xã hội và 15% còn lại cho hoạt động kích hoạt tại điểm bán (trade marketing). Dữ liệu đo lường hành vi cho thấy phân khúc người tiêu dùng dưới 30 tuổi — hiện đóng góp 45% tổng doanh thu toàn hãng — có tần suất tiếp xúc với quảng cáo truyền hình thấp hơn 50% so với nhóm trên 30 tuổi, trong khi tỷ lệ ghi nhớ thông điệp qua video ngắn lại vượt trội đáng kể. Từ phát hiện này, Giám đốc Marketing đề xuất giữ nguyên tỷ trọng 15% cho trade marketing, đồng thời cân bằng tỷ trọng giữa truyền hình và mạng xã hội về mức 40% – 40% bắt đầu từ quý tới. Một số quản lý bán hàng khu vực e ngại việc cắt giảm sóng truyền hình có thể làm chậm tốc độ phủ thương hiệu tại nông thôn, nơi độ phủ Internet băng rộng vẫn hạn chế. Đề xuất tái phân bổ hiện vẫn đang chờ Hội đồng Quản trị xem xét trong phiên họp cuối tháng.",
      "questions": [
        {
          "q": "Đề xuất điều chỉnh cơ cấu ngân sách 40% – 40% – 15% đã được Hội đồng Quản trị phê duyệt chính thức.",
          "correct": 1,
          "explain": "Sai: đoạn cuối nêu rõ đề xuất 'hiện vẫn đang chờ Hội đồng Quản trị xem xét'."
        },
        {
          "q": "Trong cơ cấu mới được đề xuất, tỷ trọng dành cho trade marketing tăng thêm 5 điểm phần trăm.",
          "correct": 1,
          "explain": "Sai: đề xuất 'giữ nguyên tỷ trọng 15% cho trade marketing'."
        },
        {
          "q": "Theo đề xuất, ngân sách mạng xã hội tăng từ mức 25% lên mức cao gấp đôi mức hiện tại.",
          "correct": 1,
          "explain": "Sai: 40% / 25% = 1,6 lần chứ không phải gấp đôi (2 lần)."
        },
        {
          "q": "Phân khúc khách hàng từ 30 tuổi trở lên hiện đóng góp trên một nửa tổng doanh thu của hãng.",
          "correct": 0,
          "explain": "Đúng: nhóm dưới 30 tuổi góp 45%, nên phần còn lại (từ 30 tuổi trở lên) góp 55% > 50%."
        },
        {
          "q": "Tổng giá trị tiền tuyệt đối chi cho marketing trong quý tới chắc chắn giữ nguyên không thay đổi.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ nói đến tỷ trọng phân bổ %, không nêu tổng quy mô ngân sách bằng tiền có tăng/giảm hay không."
        },
        {
          "q": "Nhóm khách hàng dưới 30 tuổi có tần suất tiếp cận quảng cáo truyền hình thấp hơn một nửa so với nhóm trên 30 tuổi.",
          "correct": 0,
          "explain": "Đúng: bài nêu rõ 'thấp hơn 50% so với nhóm trên 30 tuổi'."
        },
        {
          "q": "Độ phủ Internet băng rộng hạn chế tại khu vực nông thôn đã khiến doanh số nông thôn của hãng sụt giảm trong quý vừa qua.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: quản lý bán hàng chỉ NÊU E NGẠI rủi ro chậm phủ thương hiệu trong tương lai, không nói doanh số nông thôn quý vừa qua đã giảm."
        },
        {
          "q": "Một phần tỷ trọng cắt giảm từ truyền hình (-20 điểm %) không phải toàn bộ đều chuyển sang mạng xã hội (+15 điểm %).",
          "correct": 0,
          "explain": "Đúng: truyền hình giảm 60%→40% (-20 điểm %), mạng xã hội tăng 25%→40% (+15 điểm %), cộng với 15% trade = 95% (phần 5% chênh không thuộc mạng xã hội)."
        }
      ]
    },
    {
      "id": "verb3",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Trung bình",
      "title": "Đề 3 — Tự động hóa kho vận E-commerce Đông Nam Á",
      "time": "~8 phút",
      "minutes": 8,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "ecommerce",
        "logistics",
        "automation",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL Verify Verbal",
        "url": "docs/iq-verbal-reasoning-workbook.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-verbal",
        "ind-ecom"
      ],
      "relatedModules": [
        "casetypes"
      ],
      "passage": "Trong giai đoạn 2022–2025, các sàn thương mại điện tử lớn tại Đông Nam Á đã đầu tư mạnh vào trung tâm chia chọn bán tự động nhằm rút ngắn thời gian giao hàng chặng cuối. Tại một trung tâm phân phối cấp vùng mới khai trương ở Bình Dương, hệ thống băng chuyền nhận diện mã vạch cho phép xử lý 420.000 bưu kiện mỗi ngày, cao hơn 75% so với mô hình phân loại thủ công cùng diện tích sàn. Tuy nhiên, báo cáo kiểm toán vận hành lưu ý rằng tỷ lệ sai sót khi quét các kiện hàng hình dáng bất quy tắc hoặc bao bì bị nhàu vẫn ở mức 3,2%, buộc doanh nghiệp phải duy trì một tổ nhân sự kiểm tra thủ công túc trực 24/7. Ngoài ra, chi phí điện năng và bảo trì thiết bị cố định hàng tháng tại kho tự động cao gấp ba lần kho truyền thống, khiến hiệu quả tiết kiệm chi phí trên mỗi đơn hàng chỉ thực sự rõ rệt khi công suất vận hành đạt tối thiểu 70% thiết kế.",
      "questions": [
        {
          "q": "Mô hình chia chọn thủ công trên cùng diện tích sàn đạt công suất khoảng 240.000 bưu kiện mỗi ngày.",
          "correct": 0,
          "explain": "Đúng: 420.000 cao hơn 75% tức bằng 175% mức thủ công → 420.000 / 1,75 = 240.000 bưu kiện/ngày."
        },
        {
          "q": "Hệ thống băng chuyền tại Bình Dương đã loại bỏ hoàn toàn nhu cầu sử dụng nhân sự trực kiểm tra thủ công.",
          "correct": 1,
          "explain": "Sai: vẫn phải duy trì 'một tổ nhân sự kiểm tra thủ công túc trực 24/7' để xử lý kiện bất quy tắc/nhàu."
        },
        {
          "q": "Tại thời điểm kiểm toán, trung tâm ở Bình Dương đang vận hành vượt mức 80% công suất thiết kế.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ nêu mức tối thiểu 70% để hiệu quả chi phí rõ rệt, không cho biết công suất thực tế hiện tại."
        },
        {
          "q": "Nếu một trung tâm tự động chỉ đạt 55% công suất thiết kế, hiệu quả tiết kiệm chi phí trên mỗi đơn hàng chưa thể hiện rõ rệt.",
          "correct": 0,
          "explain": "Đúng: bài nêu hiệu quả này CHỈ thực sự rõ rệt khi công suất đạt tối thiểu 70%."
        },
        {
          "q": "Tỷ lệ sai sót 3,2% xảy ra đối với tất cả các kiện hàng đi qua băng chuyền bao gồm cả thùng carton vuông chuẩn.",
          "correct": 1,
          "explain": "Sai: đoạn văn chỉ gắn mức 3,2% cho 'các kiện hàng hình dáng bất quy tắc hoặc bao bì bị nhàu', không phải toàn bộ mọi kiện."
        },
        {
          "q": "Chi phí tiền thuê mặt bằng của kho tự động cao gấp ba lần kho truyền thống.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài nói 'chi phí điện năng và bảo trì thiết bị cố định' gấp 3 lần, không đề cập tiền thuê mặt bằng."
        },
        {
          "q": "Không có doanh nghiệp thương mại điện tử nào ở Đông Nam Á đầu tư tự động hóa kho trước năm 2022.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài nói 'trong giai đoạn 2022–2025 đã đầu tư mạnh', không khẳng định trước 2022 không ai đầu tư."
        },
        {
          "q": "Việc rút ngắn thời gian giao hàng chặng cuối là một trong những động lực thúc đẩy đầu tư vào trung tâm chia chọn.",
          "correct": 0,
          "explain": "Đúng: câu mở đầu khẳng định 'nhằm rút ngắn thời gian giao hàng chặng cuối'."
        }
      ]
    },
    {
      "id": "verb4",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Trung bình",
      "title": "Đề 4 — Bao bì tái chế & Thuế nhựa gián tiếp trong FMCG",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "sustainability",
        "fmcg",
        "regulation",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / UVTN Verbal",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "ind-fmcg"
      ],
      "relatedModules": [
        "marketing",
        "casetypes"
      ],
      "passage": "Kể từ đầu năm tài chính tới, quy định Trách nhiệm Mở rộng của Nhà sản xuất (EPR) sẽ yêu cầu các công ty đồ uống đạt tỷ lệ thu hồi và tái chế tối thiểu 22% tổng khối lượng chai nhựa PET đưa ra thị trường, hoặc đóng khoản phí hỗ trợ môi trường tương ứng theo trọng lượng thiếu hụt. Nhiều tập đoàn đa quốc gia đã thử nghiệm thay thế nhựa nguyên sinh bằng hạt nhựa tái chế rPET nhằm cắt giảm lượng phát thải gián tiếp trong chuỗi giá trị (Scope 3). Tuy nhiên, nguồn cung hạt rPET đạt chuẩn tiếp xúc thực phẩm hiện đang khan hiếm tại nội địa, khiến giá nhập khẩu rPET cao hơn từ 18% đến 25% so với nhựa PET nguyên sinh truyền thống. Một khảo sát hành vi trên 1.200 người tiêu dùng đô thị cho thấy 68% số người được hỏi sẵn sàng ủng hộ bao bì xanh về mặt thái độ, nhưng chỉ chưa tới một phần năm chấp nhận trả thêm quá 5% giá bán lẻ cho cùng một sản phẩm.",
      "questions": [
        {
          "q": "Theo quy định EPR sắp tới, doanh nghiệp bắt buộc phải tự tổ chức tái chế ít nhất 22% lượng chai PET và không có lựa chọn tài chính thay thế.",
          "correct": 1,
          "explain": "Sai: quy định nêu 'hoặc đóng khoản phí hỗ trợ môi trường tương ứng theo trọng lượng thiếu hụt'."
        },
        {
          "q": "Trong nhóm 1.200 người tiêu dùng đô thị được khảo sát, số người chấp nhận trả thêm quá 5% giá bán lẻ ít hơn số người thể hiện thái độ ủng hộ bao bì xanh.",
          "correct": 0,
          "explain": "Đúng: 'chưa tới một phần năm' (< 20%) ít hơn nhiều so với 68% ủng hộ về mặt thái độ."
        },
        {
          "q": "Mức chênh lệch giá tối đa của hạt nhựa rPET nhập khẩu so với nhựa PET nguyên sinh là 25%.",
          "correct": 0,
          "explain": "Đúng: đoạn văn nêu rPET nhập khẩu 'cao hơn từ 18% đến 25%'."
        },
        {
          "q": "Người tiêu dùng tại khu vực nông thôn sẵn sàng chi trả cao hơn cho bao bì xanh so với người tiêu dùng đô thị.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: khảo sát chỉ thực hiện trên 1.200 người tiêu dùng đô thị, không có dữ liệu nông thôn."
        },
        {
          "q": "Mức phạt hoặc phí đóng góp EPR theo quy định sẽ tính dựa trên giá trị doanh thu bằng tiền thay vì trọng lượng.",
          "correct": 1,
          "explain": "Sai: bài nêu khoản phí tính 'theo trọng lượng thiếu hụt'."
        },
        {
          "q": "Việc khan hiếm nguồn cung rPET nội địa đạt chuẩn thực phẩm đã trực tiếp góp phần làm chi phí sử dụng rPET cao hơn nhựa nguyên sinh.",
          "correct": 0,
          "explain": "Đúng: văn bản liên kết trực tiếp 'nguồn cung rPET... khan hiếm tại nội địa, khiến giá nhập khẩu rPET cao hơn từ 18% đến 25%'."
        },
        {
          "q": "Tổng lượng phát thải ròng toàn công ty của mọi tập đoàn đồ uống sẽ giảm ít nhất 22% sau khi chuyển sang rPET.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: 22% là tỷ lệ thu hồi tái chế chai PET tối thiểu theo EPR, không phải mức giảm tổng phát thải của doanh nghiệp."
        },
        {
          "q": "Toàn bộ người tiêu dùng trả lời ủng hộ bao bì xanh đều sẵn sàng gánh thêm 10% giá bán sản phẩm.",
          "correct": 1,
          "explain": "Sai: chỉ dưới 20% chấp nhận trả thêm quá 5%, trái ngược với việc 'toàn bộ nhóm 68%' trả thêm 10%."
        }
      ]
    },
    {
      "id": "verb5",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Khó",
      "title": "Đề 5 — Mô hình Hybrid Work & Chi phí văn phòng",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "org",
        "hr",
        "real-estate",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry Verbal",
        "url": "docs/iq-verbal-reasoning-workbook.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "iq-verbal",
        "cm7"
      ],
      "relatedModules": [
        "whatiscase",
        "toolkit"
      ],
      "passage": "Sau hai năm triển khai mô hình làm việc kết hợp (3 ngày tại văn phòng, 2 ngày làm việc từ xa mỗi tuần), một ngân hàng thương mại quy mô 3.500 nhân sự tại khu vực văn phòng trụ sở đã công bố đánh giá tổng kết nội bộ. Theo đó, diện tích bàn làm việc cố định được chuyển đổi thành không gian chia sẻ (hot-desking), giúp ngân hàng trả lại hai tầng thuê văn phòng hạng A và tiết kiệm 14 tỷ đồng tiền thuê mặt bằng mỗi năm. Tuy nhiên, chi phí đầu tư nâng cấp hệ thống bảo mật truy cập từ xa và thiết bị hội nghị truyền hình trong năm đầu tiên lên tới 19 tỷ đồng. Chỉ số đo lường hiệu suất đầu ra của khối công nghệ tăng 9%, trong khi điểm gắn kết nhân viên mới gia nhập dưới 6 tháng lại giảm nhẹ từ 7,8 xuống 7,1 trên thang 10 do thiếu tương tác trực tiếp cùng người hướng dẫn. Ban Nhân sự khuyến nghị duy trì mô hình hiện tại nhưng bắt buộc nhân sự mới phải có mặt đủ năm ngày/tuần trong hai tháng thử việc.",
      "questions": [
        {
          "q": "Tính riêng trong năm đầu tiên triển khai Hybrid Work, số tiền tiết kiệm được từ thuê mặt bằng đã vượt quá chi phí đầu tư công nghệ và bảo mật mới.",
          "correct": 1,
          "explain": "Sai: tiết kiệm thuê mặt bằng 14 tỷ/năm ít hơn chi phí đầu tư công nghệ bảo mật năm đầu (19 tỷ)."
        },
        {
          "q": "Sau hai tháng thử việc, tất cả nhân sự mới của ngân hàng vẫn phải tiếp tục làm việc đủ năm ngày/tuần tại văn phòng suốt năm đầu.",
          "correct": 1,
          "explain": "Sai: Ban Nhân sự chỉ khuyến nghị bắt buộc 5 ngày/tuần 'trong hai tháng thử việc'."
        },
        {
          "q": "Mỗi tầng văn phòng hạng A mà ngân hàng trả lại có giá thuê chính xác bằng nhau là 7 tỷ đồng/năm.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: biết tổng tiết kiệm của 2 tầng là 14 tỷ/năm, nhưng có thể hai tầng có diện tích hoặc đơn giá thuê khác nhau."
        },
        {
          "q": "Chỉ số hiệu suất khối công nghệ tăng đồng thời điểm gắn kết của nhân sự mới gia nhập dưới 6 tháng có xu hướng đi xuống.",
          "correct": 0,
          "explain": "Đúng: khối công nghệ tăng 9%, còn điểm gắn kết nhân sự mới <6 tháng giảm từ 7,8 xuống 7,1."
        },
        {
          "q": "Ngân hàng đã cắt giảm quy mô tổng số nhân sự trụ sở từ 3.500 người xuống thấp hơn để giảm diện tích mặt bằng.",
          "correct": 1,
          "explain": "Sai: tiết kiệm diện tích nhờ chuyển đổi bàn làm việc cố định sang không gian chia sẻ (hot-desking), không phải cắt giảm nhân sự."
        },
        {
          "q": "Tỷ lệ nghỉ việc tự nguyện của khối công nghệ tại ngân hàng đã giảm xuống mức thấp kỷ lục nhờ tăng 9% hiệu suất.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài hoàn toàn không đề cập tỷ lệ nghỉ việc của bất kỳ khối nào."
        },
        {
          "q": "Ngân hàng xác định nguyên nhân dẫn tới sụt giảm điểm gắn kết của nhân viên mới là do thiếu tương tác trực tiếp cùng người hướng dẫn.",
          "correct": 0,
          "explain": "Đúng: văn bản nêu rõ 'giảm nhẹ... do thiếu tương tác trực tiếp cùng người hướng dẫn'."
        },
        {
          "q": "Chi phí bảo trì phần mềm bảo mật truy cập từ xa từ năm thứ hai trở đi chắc chắn dưới 5 tỷ đồng/năm.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ công bố chi phí đầu tư năm đầu (19 tỷ), không có số liệu duy trì các năm tiếp theo."
        }
      ]
    },
    {
      "id": "verb6",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Khó",
      "title": "Đề 6 — Ví điện tử & Tín dụng tiêu dùng vùng cấp 2–3",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "fintech",
        "ewallet",
        "banking",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / Korn Ferry Verbal",
        "url": "docs/industry-ewallet.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "ind-ewallet",
        "ind-bank",
        "iq-verbal"
      ],
      "relatedModules": [
        "casetypes"
      ],
      "passage": "Báo cáo ngành tài chính số cho thấy tốc độ mở tài khoản ví điện tử mới tại các đô thị loại II và III trong năm qua tăng gấp đôi mức bình quân tại hai thành phố lớn nhất, chủ yếu nhờ chiến dịch miễn phí chuyển tiền và phủ mã QR tại chợ truyền thống. Tuy vậy, giá trị giao dịch bình quân của người dùng tại nhóm tỉnh này chỉ đạt khoảng 40% so với nhóm khách hàng thành thị lõi, đồng thời nguồn thu chủ lực từ phí thanh toán hóa đơn điện nước bị thu hẹp bởi cạnh tranh hoàn tiền. Để cải thiện biên lợi nhuận trên mỗi người dùng hoạt động (ARPU), hai ví điện tử dẫn đầu đã bắt đầu hợp tác với công ty tài chính triển khai hạn mức chi tiêu trước – trả sau (BNPL) cho các giỏ hàng từ 300 nghìn đến 5 triệu đồng. Mặc dù tỷ lệ duyệt hồ sơ tự động đạt 82%, dữ liệu ba tháng thí điểm ghi nhận tỷ lệ chậm thanh toán trên 30 ngày ở nhóm khách hàng mới chưa có lịch sử tín dụng ngân hàng cao gấp ba lần nhóm đã từng mở thẻ tín dụng.",
      "questions": [
        {
          "q": "Số lượng tuyệt đối tài khoản ví điện tử đang hoạt động tại đô thị loại II và III hiện đã vượt quá số lượng tại hai thành phố lớn nhất.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ nói TỐC ĐỘ mở tài khoản mới tăng gấp đôi, không cho biết tổng quy mô số dư tài khoản ban đầu."
        },
        {
          "q": "Khoản vay mua trước trả sau (BNPL) đang được thử nghiệm áp dụng cho cả những đơn hàng có giá trị 150 nghìn đồng.",
          "correct": 1,
          "explain": "Sai: bài nêu rõ hạn mức BNPL triển khai 'cho các giỏ hàng từ 300 nghìn đến 5 triệu đồng'."
        },
        {
          "q": "Các ví điện tử bắt buộc phải hợp tác với ngân hàng trung ương mới được triển khai sản phẩm BNPL.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài nói hai ví hợp tác với 'công ty tài chính', không đề cập yêu cầu liên quan tới ngân hàng trung ương."
        },
        {
          "q": "Trong giai đoạn thí điểm BNPL 3 tháng, nhóm chưa từng có lịch sử tín dụng ngân hàng có rủi ro trả chậm trên 30 ngày cao hơn hẳn nhóm đã từng mở thẻ tín dụng.",
          "correct": 0,
          "explain": "Đúng: tỷ lệ chậm thanh toán trên 30 ngày của nhóm chưa có lịch sử tín dụng 'cao gấp ba lần' nhóm đã có thẻ tín dụng."
        },
        {
          "q": "Giá trị giao dịch bình quân tại đô thị loại II–III hiện bằng hơn một nửa giá trị giao dịch bình quân của thành thị lõi.",
          "correct": 1,
          "explain": "Sai: chỉ đạt 'khoảng 40%', thấp hơn mức một nửa (50%)."
        },
        {
          "q": "Doanh thu phí thanh toán hóa đơn điện nước sụt giảm biên lợi nhuận một phần do áp lực cạnh tranh hoàn tiền.",
          "correct": 0,
          "explain": "Đúng: bài nêu nguồn thu chủ lực từ phí thanh toán hóa đơn 'bị thu hẹp bởi cạnh tranh hoàn tiền'."
        },
        {
          "q": "Chiến lược triển khai BNPL hướng tới mục tiêu cải thiện ARPU trên mỗi người dùng hoạt động.",
          "correct": 0,
          "explain": "Đúng: bài ghi rõ 'Để cải thiện biên lợi nhuận trên mỗi người dùng hoạt động (ARPU), hai ví điện tử dẫn đầu đã bắt đầu hợp tác... triển khai BNPL'."
        },
        {
          "q": "18% người nộp đơn bị hệ thống duyệt BNPL tự động từ chối sẽ đồng thời bị khóa quyền thanh toán bằng mã QR trên ví điện tử.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: đoạn văn chỉ nêu tỷ lệ duyệt tự động 82% (tức 18% không được duyệt tự động), không hề nhắc tới việc khóa tính năng quét mã QR."
        }
      ]
    },
    {
      "id": "verb7",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Khó",
      "title": "Đề 7 — Định giá động trong vận tải hành khách",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "pricing",
        "aviation",
        "strategy",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / BCG Verbal",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "cm3"
      ],
      "relatedModules": [
        "marketing",
        "casetypes"
      ],
      "passage": "Thuật toán định giá động (Dynamic Pricing) cho phép hãng hàng không chi phí thấp điều chỉnh giá vé theo thời gian thực dựa trên hệ số lấp đầy ghế hiện hữu và khoảng cách ngày khởi hành, qua đó nâng hệ số sử dụng ghế bình quân lên 87%. Trước hiệu quả này, một doanh nghiệp đường sắt liên vùng đã thử áp dụng cơ chế giá linh hoạt tương tự cho hai tuyến trọng điểm trong mùa cao điểm hè. Kết quả cho thấy doanh thu trên mỗi toa xe tăng 14% nhờ thu phụ thu cao hơn đối với nhóm khách doanh nhân đặt vé sát giờ. Dẫu vậy, cơ chế mới vấp phải phản ứng trái chiều từ nhóm hành khách đi lại thường xuyên cuối tuần vì biên độ giá tăng tới 45% chỉ trong vài giờ trước tàu chạy, dẫn tới chỉ số hài lòng khách hàng (CSAT) của tuyến thử nghiệm giảm từ 84 điểm xuống 73 điểm. Cơ quan quản lý giao thông sau đó đã yêu cầu đặt trần biến động giá tối đa không vượt quá 25% so với mức giá cơ sở niêm yết.",
      "questions": [
        {
          "q": "Việc áp dụng thử nghiệm giá linh hoạt trên hai tuyến đường sắt trọng điểm không làm giảm doanh thu bình quân trên mỗi toa xe.",
          "correct": 0,
          "explain": "Đúng: doanh thu trên mỗi toa xe thực tế đã TĂNG 14%, nên không bị giảm."
        },
        {
          "q": "Nhóm hành khách doanh nhân đặt vé sát giờ là nguyên nhân duy nhất khiến điểm CSAT sụt giảm 11 điểm.",
          "correct": 1,
          "explain": "Sai: văn bản nêu phản ứng trái chiều dẫn tới giảm CSAT đến từ 'nhóm hành khách đi lại thường xuyên cuối tuần', không phải nhóm doanh nhân."
        },
        {
          "q": "Sau yêu cầu của cơ quan quản lý, doanh nghiệp đường sắt buộc phải hủy bỏ hoàn toàn thuật toán định giá động trên mọi tuyến.",
          "correct": 1,
          "explain": "Sai: cơ quan quản lý chỉ yêu cầu 'đặt trần biến động giá tối đa không vượt quá 25% so với mức giá cơ sở niêm yết', không hủy bỏ hoàn toàn."
        },
        {
          "q": "Hãng hàng không chi phí thấp được nhắc tới ở đầu bài đạt hệ số lấp đầy ghế 87% đồng thời có biên lợi nhuận ròng cao hơn doanh nghiệp đường sắt.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài hoàn toàn không cung cấp số liệu biên lợi nhuận của hãng hàng không hay đường sắt."
        },
        {
          "q": "Điểm hài lòng khách hàng (CSAT) tại hai tuyến đường sắt thử nghiệm đã giảm đi hơn 10% một cách tương đối (so với mức 84 điểm ban đầu).",
          "correct": 0,
          "explain": "Đúng: giảm từ 84 xuống 73 điểm → mức giảm tương đối = (84−73)/84 ≈ 13,1% (> 10%)."
        },
        {
          "q": "Mức tăng giá 45% từng xảy ra trong giai đoạn thử nghiệm đã vượt quá giới hạn trần 25% mà cơ quan quản lý đặt ra sau đó.",
          "correct": 0,
          "explain": "Đúng: 45% > trần 25%."
        },
        {
          "q": "Trong các tháng mùa đông thấp điểm, doanh nghiệp đường sắt vẫn được phép áp dụng biên độ tăng giá 45% như giai đoạn thử nghiệm.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ cho biết cơ quan quản lý đặt trần tối đa 25% sau giai đoạn thử nghiệm, không nói có ngoại lệ cho mùa thấp điểm hay không."
        },
        {
          "q": "Khi áp dụng cơ chế giá mới trong mùa cao điểm hè, số lượng hành khách doanh nhân đặt vé trước hơn 1 tháng tăng mạnh.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài chỉ nói nhóm doanh nhân đặt vé sát giờ chịu phụ thu cao hơn, không nhắc gì về đặt vé trước > 1 tháng."
        }
      ]
    },
    {
      "id": "verb8",
      "entityType": "quiz",
      "category": "verbal",
      "difficulty": "Khó",
      "title": "Đề 8 — Nội địa hóa chuỗi cung ứng thiết bị công nghiệp",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "True / False / Cannot Say",
      "tags": [
        "supply-chain",
        "manufacturing",
        "procurement",
        "true-false-cannot-say"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry / McKinsey Verbal",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "book-ci"
      ],
      "relatedModules": [
        "toolkit",
        "casetypes"
      ],
      "passage": "Để giảm phụ thuộc vào nguồn linh kiện nhập khẩu từ một quốc gia duy nhất vốn chiếm tới 72% giá trị vật tư đầu vào, tập đoàn thiết bị công nghiệp V-Mech đã khởi động chiến lược đa dạng hóa nguồn cung theo mô hình 'Nội địa kết hợp khu vực' trong vòng ba năm. Sau 18 tháng triển khai, tỷ trọng mua từ nhà cung cấp nội địa đã nâng từ 15% lên 34% tổng giá trị mua hàng, qua đó rút ngắn thời gian chờ giao hàng trung bình từ 38 ngày xuống còn 21 ngày. Tuy nhiên, do quy mô đơn hàng chia nhỏ cho nhiều đối tác mới, đơn giá mua một số linh kiện chính xác hiện vẫn cao hơn 6% đến 9% so với hợp đồng tập trung cũ. Đội ngũ mua hàng khẳng định khoảng cách chi phí này sẽ thu hẹp xuống dưới 3% khi sản lượng đơn hàng nội địa vượt ngưỡng quy mô kinh tế vào cuối Năm 3, với điều kiện các nhà cung cấp mới giữ được tỷ lệ đạt chuẩn kỹ thuật tối thiểu 99,2%.",
      "questions": [
        {
          "q": "Sau 18 tháng thực hiện chiến lược, tỷ trọng mua hàng nội địa của V-Mech đã tăng lên hơn gấp đôi mức ban đầu.",
          "correct": 0,
          "explain": "Đúng: tăng từ 15% lên 34% (> 2 × 15% = 30%)."
        },
        {
          "q": "Trước khi khởi động chiến lược đa dạng hóa, ngoài 72% linh kiện nhập từ một quốc gia duy nhất và 15% nội địa, V-Mech vẫn còn 13% giá trị đầu vào đến từ các nguồn khác.",
          "correct": 0,
          "explain": "Đúng: 100% − 72% − 15% = 13% từ các nguồn khác."
        },
        {
          "q": "Thời gian chờ giao hàng trung bình đã giảm một nửa so với mốc 38 ngày ban đầu.",
          "correct": 1,
          "explain": "Sai: từ 38 ngày xuống 21 ngày (giảm 17/38 ≈ 44,7%, chưa tới một nửa là 19 ngày)."
        },
        {
          "q": "Tất cả mọi loại linh kiện do nhà cung cấp nội địa mới sản xuất đều đang đắt hơn từ 6% đến 9% so với nguồn cũ.",
          "correct": 1,
          "explain": "Sai: đoạn văn chỉ nói 'MỘT SỐ linh kiện chính xác', không phải tất cả mọi loại linh kiện."
        },
        {
          "q": "Tỷ trọng linh kiện nhập khẩu từ quốc gia từng chiếm 72% hiện nay chắc chắn đã giảm xuống dưới 50%.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: ta biết tỷ trọng nội địa lên 34%, nên tổng nguồn ngoài nội địa là 66% — hoàn toàn có khả năng quốc gia đó vẫn chiếm 53% hoặc đã xuống 45%."
        },
        {
          "q": "Đội ngũ mua hàng tin rằng mục tiêu thu hẹp chênh lệch giá xuống dưới 3% vào cuối Năm 3 sẽ đạt được bất kể chất lượng kỹ thuật của nhà cung cấp mới.",
          "correct": 1,
          "explain": "Sai: bài nêu rõ 'VỚI ĐIỀU KIỆN các nhà cung cấp mới giữ được tỷ lệ đạt chuẩn kỹ thuật tối thiểu 99,2%'."
        },
        {
          "q": "Nhờ thời gian chờ rút ngắn từ 38 xuống 21 ngày, tồn kho an toàn bằng tiền mặt của V-Mech đã giảm 40%.",
          "correct": 2,
          "explain": "Không đủ dữ kiện: bài không cung cấp số liệu nào về giá trị tồn kho của V-Mech."
        },
        {
          "q": "Chiến lược ba năm của V-Mech mới đi qua được nửa chặng đường thời gian tại thời điểm công bố số liệu 18 tháng.",
          "correct": 0,
          "explain": "Đúng: 18 tháng / 36 tháng (ba năm) = đúng 1/2 chặng đường."
        }
      ]
    }
  ],
  "logical": [
    {
      "id": "log1",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Trung bình",
      "title": "Đề 1 — Chuỗi số & Ký tự quy luật kép",
      "time": "~9 phút",
      "minutes": 9,
      "kindLabel": "Chuỗi quy luật kép",
      "tags": [
        "sequences",
        "dual-rule",
        "alphanumeric"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / Aptitude Guideline",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Chuỗi đan xen",
          "seq": "4, 10, 9, 14, 16, 18, 25, ?",
          "opts": [
            "20",
            "22",
            "24",
            "36"
          ],
          "correct": 1,
          "explain": "Hai dãy đan xen vị trí lẻ–chẵn: lẻ = 2², 3², 4², 5² (4,9,16,25); chẵn tăng đều +4 (10, 14, 18 → 18+4 = 22)."
        },
        {
          "tag": "Hiệu bậc hai",
          "seq": "3, 5, 10, 19, 33, 53, ?",
          "opts": [
            "77",
            "79",
            "80",
            "82"
          ],
          "correct": 2,
          "explain": "Hiệu bậc 1: +2, +5, +9, +14, +20 (mức chênh hiệu tăng đều +3, +4, +5, +6 → kế tiếp +7 → +27) → 53 + 27 = 80."
        },
        {
          "tag": "Quy luật đệ quy",
          "seq": "2, 5, 9, 19, 37, 75, ?",
          "opts": [
            "147",
            "149",
            "150",
            "151"
          ],
          "correct": 1,
          "explain": "Nhân 2 rồi xen kẽ +1 và −1: 2×2+1=5, 5×2−1=9, 9×2+1=19, 19×2−1=37, 37×2+1=75 → tiếp theo 75×2−1 = 149."
        },
        {
          "tag": "Mã chữ & số",
          "seq": "A2, D6, G12, J20, M30, ?",
          "opts": [
            "O40",
            "P42",
            "P44",
            "Q42"
          ],
          "correct": 1,
          "explain": "Chữ cái nhảy +3 vị trí (A→D→G→J→M→P); Số bằng n×(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30 → 6×7 = 42 → P42."
        },
        {
          "tag": "Phép toán xen kẽ",
          "seq": "120, 60, 66, 22, 28, 7, ?",
          "opts": [
            "1,4",
            "11",
            "13",
            "14"
          ],
          "correct": 2,
          "explain": "Chu kỳ phép toán: ÷2, +6, ÷3, +6, ÷4 → tiếp theo là +6: 7 + 6 = 13."
        },
        {
          "tag": "Fibonacci biến thể",
          "seq": "2, 3, 6, 10, 17, 28, ?",
          "opts": [
            "44",
            "45",
            "46",
            "48"
          ],
          "correct": 2,
          "explain": "Mỗi số bằng tổng 2 số liền trước cộng thêm 1: 10+17+1=28 → tiếp theo 17+28+1 = 46."
        },
        {
          "tag": "Cặp chữ ngược chiều",
          "seq": "AZ, BY, DX, GW, KV, ?",
          "opts": [
            "OU",
            "PT",
            "PU",
            "QU"
          ],
          "correct": 2,
          "explain": "Chữ đầu tiến +1, +2, +3, +4 → tiếp +5: K(11)+5 = P(16). Chữ sau lùi đều −1: Z→Y→X→W→V→U. Kết quả: PU."
        },
        {
          "tag": "Lũy thừa dịch chuyển",
          "seq": "0, 7, 26, 63, 124, ?",
          "opts": [
            "186",
            "215",
            "216",
            "217"
          ],
          "correct": 1,
          "explain": "Công thức n³ − 1 với n=1..5 (0, 7, 26, 63, 124) → tiếp theo 6³ − 1 = 216 − 1 = 215."
        }
      ]
    },
    {
      "id": "log2",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Trung bình",
      "title": "Đề 2 — Ma trận số 2 chiều (3×3 & 4×4)",
      "time": "~10 phút",
      "minutes": 10,
      "kindLabel": "Ma trận số 2D",
      "tags": [
        "numeric-grid",
        "uvtn",
        "2d-pattern"
      ],
      "source": {
        "label": "Tự biên soạn · format UVTN 2025 (Bảng số)",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "apt-guide"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 3×3",
          "grid": [
            [
              4,
              7,
              15
            ],
            [
              6,
              9,
              21
            ],
            [
              7,
              11,
              "?"
            ]
          ],
          "opts": [
            "23",
            "25",
            "27",
            "29"
          ],
          "correct": 1,
          "explain": "Mỗi hàng: Số thứ 3 = 2 × (Số thứ 1) + (Số thứ 2). Kiểm tra: 2×4+7=15, 2×6+9=21 → Hàng 3: 2×7 + 11 = 25."
        },
        {
          "tag": "Ma trận 3×3",
          "grid": [
            [
              3,
              4,
              6
            ],
            [
              5,
              8,
              9
            ],
            [
              16,
              24,
              "?"
            ]
          ],
          "opts": [
            "27",
            "28",
            "30",
            "32"
          ],
          "correct": 2,
          "explain": "Theo từng cột: Hàng 3 = (Hàng 1 + Hàng 2) × 2. Kiểm tra: (3+5)×2=16, (4+8)×2=24 → Cột 3: (6+9)×2 = 30."
        },
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              4,
              6,
              3,
              7
            ],
            [
              5,
              8,
              4,
              8
            ],
            [
              7,
              9,
              6,
              8
            ],
            [
              8,
              10,
              9,
              "?"
            ]
          ],
          "opts": [
            "6",
            "7",
            "8",
            "9"
          ],
          "correct": 2,
          "explain": "Tổng các số mỗi hàng tăng đều +5: Hàng 1 = 20, Hàng 2 = 25, Hàng 3 = 30 → Hàng 4 phải bằng 35 → 35 − (8+10+9) = 8."
        },
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              2,
              5,
              11,
              23
            ],
            [
              3,
              8,
              18,
              38
            ],
            [
              1,
              5,
              13,
              29
            ],
            [
              2,
              8,
              20,
              "?"
            ]
          ],
          "opts": [
            "40",
            "42",
            "44",
            "48"
          ],
          "correct": 2,
          "explain": "Theo từng hàng k (k=1..4): mỗi số sau = số trước × 2 + k. Hàng 4 (k=4): 2×2+4=8, 8×2+4=20 → 20×2+4 = 44."
        },
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              5,
              6,
              7,
              8
            ],
            [
              3,
              4,
              2,
              5
            ],
            [
              4,
              5,
              3,
              4
            ],
            [
              17,
              26,
              19,
              "?"
            ]
          ],
          "opts": [
            "25",
            "27",
            "29",
            "32"
          ],
          "correct": 1,
          "explain": "Theo từng cột: Hàng 4 = (Hàng 1 × Hàng 3) − Hàng 2. Kiểm tra: 5×4−3=17, 6×5−4=26, 7×3−2=19 → Cột 4: 8×4 − 5 = 27."
        },
        {
          "tag": "Ma trận dịch chuyển",
          "grid": [
            [
              50,
              51,
              49,
              52
            ],
            [
              46,
              47,
              45,
              48
            ],
            [
              49,
              50,
              48,
              51
            ],
            [
              47,
              48,
              46,
              "?"
            ]
          ],
          "opts": [
            "47",
            "48",
            "49",
            "50"
          ],
          "correct": 2,
          "explain": "Hiệu giữ nguyên giữa các cột: (+1, −2, +3) ở mọi hàng; đồng thời từ hàng xuống hàng dịch chuyển (−4, +3, −2) → Cột 4 = Cột 3 + 3 = 46 + 3 = 49 (và 51 − 2 = 49)."
        },
        {
          "tag": "Ma trận 3×3",
          "grid": [
            [
              3,
              4,
              5
            ],
            [
              5,
              7,
              18
            ],
            [
              6,
              9,
              "?"
            ]
          ],
          "opts": [
            "21",
            "25",
            "27",
            "30"
          ],
          "correct": 2,
          "explain": "Hàng ngang: Số thứ 3 = (Số thứ 1)² − Số thứ 2. Kiểm tra: 3²−4=5, 5²−7=18 → Hàng 3: 6² − 9 = 36 − 9 = 27."
        },
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              4,
              8,
              12,
              8
            ],
            [
              5,
              11,
              14,
              10
            ],
            [
              7,
              9,
              17,
              11
            ],
            [
              6,
              14,
              19,
              "?"
            ]
          ],
          "opts": [
            "12",
            "13",
            "14",
            "15"
          ],
          "correct": 1,
          "explain": "Số ở cột 4 chính bằng trung bình cộng 3 số đầu tiên trên cùng hàng: (4+8+12)/3=8, (5+11+14)/3=10, (7+9+17)/3=11 → (6+14+19)/3 = 39/3 = 13."
        }
      ]
    },
    {
      "id": "log3",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Trung bình",
      "title": "Đề 3 — Ma trận hình học 3×3 SVG (Phần 1)",
      "time": "~10 phút",
      "minutes": 10,
      "kindLabel": "Ma trận 3×3 SVG",
      "tags": [
        "matrix-svg",
        "korn-ferry",
        "shl-inductive",
        "rotation"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry / SHL Inductive",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát quy luật biến đổi hình dạng và góc xoay theo hàng/cột để chọn hình điền vào ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "outline",
                "color": "accent",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Hai quy luật song hành: (1) Hình dạng theo Latin Square mỗi hàng đủ Tam giác, Mũi tên, Ngũ giác → ô (3,3) thiếu Mũi tên; (2) Theo cột từ trái sang phải, góc xoay tăng đều +90° (0° → 90° → 180°) → chọn Mũi tên đặc hướng xuống (180°)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Xác định hình thích hợp cho ô ? dựa trên quy luật xoay và kiểu tô nền:",
          "matrix": {
            "cells": [
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "diamond",
                "rot": 90,
                "fill": "half",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "diamond",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "half",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 270,
                "fill": "solid",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "half",
                "color": "gold",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "half",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 dùng hình Mũi tên; Cột 3 có kiểu tô đặc (solid); Góc xoay tăng +90° mỗi bước sang phải/xuống: hàng 3 là 180° → 270° → 0° (hướng lên)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Mỗi hàng và mỗi cột đều chứa đủ các biến thể hình dạng, màu sắc và kiểu tô. Chọn ô ? phù hợp:",
          "matrix": {
            "cells": [
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "pentagon",
                "rot": 180,
                "fill": "striped",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 180,
                "fill": "striped",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 90,
                "fill": "striped",
                "color": "accent",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Cột 3 là Ngũ giác xoay +90° theo từng hàng (0°→90°→180°); kiểu tô dịch vòng (r+c)%3 cho giá trị Striped (sọc chéo); màu sắc mỗi hàng đủ 3 màu (Teal/Vàng/Đen) theo bước dịch (r+2c)%3 → Ngũ giác sọc chéo màu Teal (Accent) xoay 180°."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm quy luật của ký hiệu bên trong hình và kiểu tô viền/nền để hoàn thành ma trận:",
          "matrix": {
            "cells": [
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Tam giác; Kiểu tô nền dịch lùi mỗi cột ((2+4)%3 = 0 → Outline / viền rỗng); Ký hiệu bên trong xoay vòng (r+c)%3: chấm tròn → dấu cộng → vòng tròn → ô (3,3) là Tam giác viền rỗng chứa Dấu cộng (plus)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát hướng mũi tên và sự thay đổi màu sắc qua các hàng và cột để chọn ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 45,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "outline",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 135,
                "fill": "solid",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "striped",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 225,
                "fill": "striped",
                "color": "gold",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "striped",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 225,
                "fill": "striped",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "striped",
                "color": "accent",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Góc xoay mũi tên mỗi cột tăng +45° (Hàng 3: 180° → 225° → 270° chỉ sang trái); Hàng 3 dùng kiểu tô Striped; Cột 3 luôn dùng màu Ink (đen/trắng) → Mũi tên sọc màu Ink chỉ sang trái (270°)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Xác định mảnh ghép còn thiếu ở góc dưới bên phải dựa trên hai quy luật đồng thời:",
          "matrix": {
            "cells": [
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "half",
                "color": "ink",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "ink",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Latin Square hình dạng (r+c)%3: Tròn, Thoi, Lục giác → (2+2)%3 = Thoi (diamond); Cột 3 tô đặc (solid); Hàng 3 dùng màu Ink."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm quy luật biến đổi kép (kiểu tô nền và vạch bên trong) để điền vào dấu ?:",
          "matrix": {
            "cells": [
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "line-h"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "line-v"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "line-h"
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "line-v"
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "line-h"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "line-v"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "line-h"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Lục giác vàng; Cột 3 luôn mang ký hiệu dấu cộng (plus) bên trong; Kiểu tô dịch vòng mỗi hàng (Hàng 3: striped → outline → solid) → Lục giác đặc vàng có dấu cộng trắng bên trong."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tổng hợp 3 thuộc tính (hình dạng, góc xoay, màu sắc) để chọn đáp án đúng cho ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "half",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "half",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "outline",
                "color": "accent",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 180,
                "fill": "half",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 90,
                "fill": "half",
                "color": "gold",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 180,
                "fill": "half",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "half",
                "color": "gold",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Ở (r=2, c=2): (2×2+2)%3=0 → Tam giác; Góc xoay (4+2)×90° = 540° ≡ 180° (chỉ xuống); (2+2)%3=1 → Half-fill màu Gold (vàng)."
        }
      ]
    },
    {
      "id": "log4",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Trung bình",
      "title": "Đề 4 — Ma trận hình học 3×3 SVG (Phần 2: Đếm & Định vị)",
      "time": "~10 phút",
      "minutes": 10,
      "kindLabel": "Ma trận 3×3 SVG",
      "tags": [
        "matrix-svg",
        "counting",
        "orbiting-dot"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry / SHL Inductive",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát số lượng hình trong mỗi ô và chuyển động của chấm tròn vệ tinh ở góc ô:",
          "matrix": {
            "cells": [
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "tr"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "br"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "tl"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "tr"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "br"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "bl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "br"
              }
            }
          ],
          "correct": 0,
          "explain": "Số lượng hình theo Latin Square (1, 2, 3) → ô (2,2) có ((2+2)%3)+1 = 2 hình tròn; Chấm góc dịch theo chiều kim đồng hồ qua từng ô từ 0..8 (tl→tr→br→bl→tl→tr→br→bl→tl): ô cuối quay lại góc trên-trái (tl)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm số lượng khối hình và vị trí chấm tròn nằm ở cạnh của ô còn thiếu:",
          "matrix": {
            "cells": [
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 3,
                "dotPos": "r"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "b"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "r"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "l"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "b"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 2,
                "dotPos": "l"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "r"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Lục giác; Cột 3 là kiểu tô Outline; Số lượng theo Latin Square ((2+4)%3+1 = 1); Chấm cạnh dịch theo bước (r+c)%4: trên→phải→dưới→trái → tại (2,2) chỉ số 4%4=0 tức cạnh Trên (t)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Quy luật số học kết hợp hình học theo từng hàng ngang: chọn đúng ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 3
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 2
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 4
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 2
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 4
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 4
              }
            }
          ],
          "correct": 0,
          "explain": "Số phần tử ở cột 3 bằng TỔNG số phần tử của cột 1 và cột 2 trên cùng hàng (H1: 1+1=2; H2: 1+2=3; H3: 2+2 = 4 hình tròn); Kiểu tô dịch vòng về Striped."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Xác định số lượng hình thoi, màu sắc và chấm góc cho ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 4,
                "dotPos": "tl"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 3,
                "dotPos": "tl"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 4,
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 2,
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 3,
                "dotPos": "br"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 2,
                "dotPos": "tl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              }
            }
          ],
          "correct": 0,
          "explain": "Số lượng cột 3 = Cột 1 − Cột 2 (H1: 4−1=3; H2: 4−2=2; H3: 3−2 = 1); Màu sắc tại (2,2) theo bước (2r+c)%3=0 → Accent (Teal); Chấm góc tại (2,2): (4+2)%4=2 → góc dưới-phải (br)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Theo dõi đồng thời hướng mũi tên, số lượng mũi tên và chấm tròn ngược chiều kim đồng hồ:",
          "matrix": {
            "cells": [
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "bl"
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "tr"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "tr"
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "tl"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "tr"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "tl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "bl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "bl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              }
            }
          ],
          "correct": 0,
          "explain": "Số mũi tên tăng dần theo cột: 1 → 2 → 3; Góc xoay mũi tên từ ô 0 đến ô 8 quay 90° theo chiều kim đồng hồ mỗi ô (0, 90, 180, 270, 0, 90, 180, 270 → ô 8 quay về 0° chỉ lên); Chấm góc chạy ngược chiều kim đồng hồ với index (r+c)%4 → index 0 = bl (dưới-trái)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát đủ 3 quy luật trên mỗi hàng (số lượng, màu sắc, chấm định vị) để điền ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 2,
                "dotPos": "none"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 3,
                "dotPos": "b"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2,
                "dotPos": "t"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "ink",
                "count": 3,
                "dotPos": "none"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 3,
                "dotPos": "t"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "none"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2,
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 2,
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 3,
                "dotPos": "b"
              }
            }
          ],
          "correct": 0,
          "explain": "Cột 1→2→3: tam giác hướng 0°→180°→0° (lên–xuống–lên) và chấm định vị ở Trên → Không có → Dưới; Số lượng & màu sắc theo Latin Square (2,2) cho 2 tam giác màu Gold."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm quy luật nhân số lượng phần tử kết hợp hình dạng và kiểu tô trong ma trận:",
          "matrix": {
            "cells": [
              {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "cross",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "cross",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 4
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 3
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 3
              }
            },
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 4
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 3
              }
            },
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 3
              }
            }
          ],
          "correct": 0,
          "explain": "Số lượng cột 3 = Cột 1 × Cột 2 (1×2=2, 2×2=4, 1×3 = 3); Hình dạng Latin Square tại (2+2)%3=1 là Chữ thập (cross); Kiểu tô tại (4+2)%3=0 là Solid."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Chọn đáp án đảm bảo mỗi hàng và cột đều tuân thủ đủ quy luật tổng phần tử và chấm cạnh:",
          "matrix": {
            "cells": [
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "l"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 3,
                "dotPos": "r"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "t"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "t"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "l"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "dotPos": "r"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2,
                "dotPos": "r"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "l"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "l"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 3,
                "dotPos": "l"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng & cột luôn đủ bộ (1, 2, 3) hình → (2,2) ứng với phần tử thứ (4%3=1) của [1,3,2] là 3 Lục giác; Kiểu tô (4+2)%3=0 là Outline (viền rỗng); Chấm cạnh dịch về bên Trái (l)."
        }
      ]
    },
    {
      "id": "log5",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Khó",
      "title": "Đề 5 — Mã ký tự đa chiều & Suy luận biến đổi",
      "time": "~10 phút",
      "minutes": 10,
      "kindLabel": "Mã ký tự & chuỗi đa biến",
      "tags": [
        "alphanumeric",
        "codes",
        "ccat"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL / CCAT",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Bộ ba mã",
          "seq": "A4C, B8F, D13I, G19L, K26O, ?",
          "opts": [
            "P29R",
            "P34R",
            "O33R",
            "P34S"
          ],
          "correct": 1,
          "explain": "Chữ đầu tăng dần +1, +2, +3, +4 → tiếp +5: K(11)+5 = P(16). Chữ cuối tăng đều +3: C→F→I→L→O→R(18). Số ở giữa bằng tổng vị trí 2 chữ cái: 16 + 18 = 34 → P34R."
        },
        {
          "tag": "Chuỗi phân số kép",
          "seq": "1/2, 3/5, 6/10, 10/17, 15/26, ?",
          "opts": [
            "20/35",
            "21/35",
            "21/37",
            "22/39"
          ],
          "correct": 2,
          "explain": "Tử số tăng +2, +3, +4, +5 → +6 = 21. Mẫu số tăng +3, +5, +7, +9 → +11 = 37 → Kết quả: 21/37."
        },
        {
          "tag": "Dịch vòng ký số",
          "seq": "1357, 3579, 5791, 7913, ?",
          "opts": [
            "9135",
            "9153",
            "9315",
            "1539"
          ],
          "correct": 0,
          "explain": "Mỗi bước đẩy 3 chữ số sau lên trước và nối tiếp số lẻ kế tiếp theo vòng 1→3→5→7→9→1: 7913 đẩy thành 913 + 5 = 9135."
        },
        {
          "tag": "Cặp tọa độ",
          "seq": "(3; 7), (5; 13), (8; 22), (12; 34), (17; ?)",
          "opts": [
            "46",
            "48",
            "49",
            "51"
          ],
          "correct": 2,
          "explain": "Thành phần sau liên kết với thành phần trước theo công thức y = 3x − 2 (3×3−2=7; 5×3−2=13; 8×3−2=22; 12×3−2=34) → 17×3 − 2 = 49."
        },
        {
          "tag": "Số nguyên tố & chữ",
          "seq": "2B, 3C, 5E, 7G, 11K, 13M, ?",
          "opts": [
            "15O",
            "17P",
            "17Q",
            "19S"
          ],
          "correct": 2,
          "explain": "Số là dãy số nguyên tố liên tiếp (2, 3, 5, 7, 11, 13 → 17). Chữ cái đứng đúng ở vị trí tương ứng của số đó trong bảng chữ cái Anh (2=B, 3=C, 5=E, 7=G, 11=K, 13=M → 17=Q) → 17Q."
        },
        {
          "tag": "Tích vị trí chữ",
          "seq": "BE10, CF18, DG28, EH40, ?",
          "opts": [
            "FI50",
            "FI54",
            "FJ54",
            "GH56"
          ],
          "correct": 1,
          "explain": "Chữ 1 tiến +1 (B→C→D→E→F(6)); Chữ 2 tiến +1 (E→F→G→H→I(9)); Số bằng tích vị trí hai chữ cái: 6 × 9 = 54 → FI54."
        },
        {
          "tag": "Số thập phân nhiều bước",
          "seq": "1,5 · 3,5 · 8,0 · 17,5 · 37,0 · ?",
          "opts": [
            "74,5",
            "76,0",
            "76,5",
            "78,5"
          ],
          "correct": 2,
          "explain": "Quy luật nhân 2 rồi cộng dần +0,5 (tăng 0,5 mỗi bước): 37,0 × 2 + 2,5 = 76,5."
        },
        {
          "tag": "Chữ cái dao động biên độ",
          "seq": "M, K, N, J, O, I, ?",
          "opts": [
            "G",
            "H",
            "P",
            "Q"
          ],
          "correct": 2,
          "explain": "Biên độ đảo dấu tăng đều 1 đơn vị: M(13)−2=K(11), +3=N(14), −4=J(10), +5=O(15), −6=I(9) → +7: 9+7 = 16 = P."
        }
      ]
    },
    {
      "id": "log6",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Khó",
      "title": "Đề 6 — Ma trận hình học 3×3 SVG Nâng cao (Phần 3)",
      "time": "~11 phút",
      "minutes": 11,
      "kindLabel": "Ma trận 3×3 SVG (3 quy luật)",
      "tags": [
        "matrix-svg",
        "multi-rule",
        "korn-ferry"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry Assessment of Potential",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 3×3",
          "q": "Ma trận 3 quy luật đồng thời (hình dạng, góc xoay, ký hiệu lõi): chọn ô ? đúng nhất:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "pentagon",
                "rot": 180,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "plus"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "pentagon",
                "rot": 270,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "circle"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 90,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "plus"
              }
            },
            {
              "tile": {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              }
            }
          ],
          "correct": 0,
          "explain": "Ở hàng 3 cột 3: Hình dạng Latin Square [Tam giác, Ngũ giác, Mũi tên] tại (2+4)%3=0 là Tam giác; Góc xoay = (r+c)×90° = 360° = 0° (chỉ lên); Lõi hàng 3 cố định là Vòng tròn nhỏ; Màu sắc = Accent (Teal)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Phân tích độc lập cả 3 lớp (tô nền, vạch trong, chấm góc) để suy ra ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "line-h",
                "dotPos": "tl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "plus",
                "dotPos": "br"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "line-v",
                "dotPos": "tl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "inner": "line-v",
                "dotPos": "tr"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "line-h",
                "dotPos": "bl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "plus",
                "dotPos": "tr"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "plus",
                "dotPos": "br"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "line-v",
                "dotPos": "tl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "inner": "line-h",
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "inner": "line-v",
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "inner": "line-h",
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "line-h",
                "dotPos": "br"
              }
            }
          ],
          "correct": 0,
          "explain": "Cột 3 dùng màu Ink; Tô nền (r+c)%3 = Striped; Vạch trong (r+2c)%3=0 là vạch ngang (line-h); Chấm góc quay theo (r+2c)%4=2 là góc dưới-phải (br)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm quy luật xoay chiều đối xứng và biến đổi kiểu tô nửa (half-fill) ở ô ?:",
          "matrix": {
            "cells": [
              {
                "shape": "hex",
                "rot": 270,
                "fill": "half",
                "color": "gold",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "hex",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "r"
              },
              {
                "shape": "hex",
                "rot": 90,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "pentagon",
                "rot": 270,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "r"
              },
              {
                "shape": "pentagon",
                "rot": 180,
                "fill": "half",
                "color": "gold",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "l"
              },
              {
                "shape": "triangle",
                "rot": 270,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "l"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 90,
                "fill": "half",
                "color": "gold",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 0,
                "fill": "half",
                "color": "gold",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 90,
                "fill": "half",
                "color": "gold",
                "count": 1,
                "dotPos": "r"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 dùng Tam giác; Cột 1→2→3 xoay ngược kim đồng hồ −90° mỗi bước (270° → 180° → 90° chỉ sang phải); Kiểu tô tại (2,2) = Half-fill; Chấm cạnh (2+2)%4=0 ở cạnh Trên (t)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Xác định số lượng hình, kiểu tô sọc/đặc/viền và ký hiệu lõi ở vị trí còn thiếu:",
          "matrix": {
            "cells": [
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "dot",
                "dotPos": "bl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "inner": "square",
                "dotPos": "br"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "plus",
                "dotPos": "tr"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "plus",
                "dotPos": "br"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "dot",
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "square",
                "dotPos": "tl"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "inner": "square",
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "plus",
                "dotPos": "tl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "dot",
                "dotPos": "bl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "plus",
                "dotPos": "bl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "dot",
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "dot",
                "dotPos": "bl"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 màu Ink; Hình dạng Latin Square [Thoi, Vuông, Tròn] tại (2+2)%3=1 cho Hình vuông (square); Kiểu tô (4+2)%3=0 là Solid; Ký hiệu lõi là Chấm trắng (dot); Chấm góc chạy ngược kim đồng hồ cho góc dưới-trái (bl)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát bước nhảy góc xoay 45° của mũi tên kết hợp đếm số lượng và màu sắc:",
          "matrix": {
            "cells": [
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 3
              },
              {
                "shape": "arrow",
                "rot": 45,
                "fill": "solid",
                "color": "gold",
                "count": 2
              },
              {
                "shape": "arrow",
                "rot": 135,
                "fill": "solid",
                "color": "accent",
                "count": 3
              },
              {
                "shape": "arrow",
                "rot": 225,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "ink",
                "count": 3
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 1
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "accent",
                "count": 2
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 2
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "accent",
                "count": 3
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "gold",
                "count": 2
              }
            }
          ],
          "correct": 0,
          "explain": "Tại hàng 3 (90° cơ sở) cộng bước cột +90° (90° → 180° → 270° chỉ sang trái); Số lượng Latin Square = 2 mũi tên; Màu sắc (2+4)%3=0 → màu Accent (Teal)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Phân tích 3 yếu tố độc lập (hình, số phần tử, chấm góc) của bài toán ma trận 3×3:",
          "matrix": {
            "cells": [
              {
                "shape": "cross",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "tl"
              },
              {
                "shape": "cross",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "cross",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 4,
                "dotPos": "tr"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 4,
                "dotPos": "tr"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 4,
                "dotPos": "tr"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 4,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 luôn là Hình vuông (square); Cột 3 luôn tô Half-fill; Bộ số lượng (2, 1, 4) dịch vòng tới vị trí (2+2)%3=1 tức 1 hình vuông; Chấm góc tại (4%4=0) ở trên-trái (tl)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm mảnh ghép hợp lệ duy nhất tuân theo đồng thời quy luật hàng và cột:",
          "matrix": {
            "cells": [
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "dotPos": "r"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "dotPos": "l"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "r"
              },
              {
                "shape": "pentagon",
                "rot": 180,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "triangle",
                "rot": 270,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "l"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "dotPos": "t"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "dotPos": "r"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              }
            }
          ],
          "correct": 0,
          "explain": "Cột 3 là Mũi tên; Hàng 3 là kiểu tô Outline; Góc xoay (r+c)×90° = 360° ≡ 0° (hướng lên); Màu sắc tại (2+2)%3=1 là Ink; Chấm cạnh dịch liên tục 0..8 tại 8%4=0 là cạnh Trên (t)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Câu tổng hợp độ khó cao: đối chiếu đầy đủ cả xoay hình, số phần tử và chấm định vị:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 3,
                "dotPos": "tl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 3,
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "br"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "br"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "bl"
              },
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2,
                "dotPos": "tl"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "tr"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 có 1 phần tử; Hình dạng Latin Square cho Hình vuông (square); Kiểu tô [outline, half, solid] tại (4+2)%3=0 là viền rỗng (outline); Chấm góc (4+2)%4=2 ở góc dưới-phải (br)."
        }
      ]
    },
    {
      "id": "log7",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Khó",
      "title": "Đề 7 — Ma trận số phức hợp & Suy luận ràng buộc",
      "time": "~11 phút",
      "minutes": 11,
      "kindLabel": "Ma trận số 4×4 & Logic",
      "tags": [
        "deductive",
        "constraints",
        "4x4-grid"
      ],
      "source": {
        "label": "Tự biên soạn · format SHL Deductive / UVTN",
        "url": "docs/aptitude-test-real-uvtn2025.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-real",
        "apt-guide"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              2,
              5,
              3,
              11
            ],
            [
              3,
              4,
              4,
              16
            ],
            [
              4,
              6,
              5,
              26
            ],
            [
              5,
              3,
              6,
              "?"
            ]
          ],
          "opts": [
            "30",
            "33",
            "35",
            "38"
          ],
          "correct": 1,
          "explain": "Mỗi hàng: Cột 4 = (Cột 1 × Cột 3) + Cột 2. Kiểm tra: 2×3+5=11, 3×4+4=16, 4×5+6=26 → Hàng 4: 5×6 + 3 = 33."
        },
        {
          "tag": "Ma trận 3×3",
          "grid": [
            [
              3,
              4,
              7
            ],
            [
              5,
              2,
              14
            ],
            [
              4,
              6,
              "?"
            ]
          ],
          "opts": [
            "20",
            "24",
            "30",
            "32"
          ],
          "correct": 2,
          "explain": "Theo hàng k (k=1..3): Cột 3 = (Cột 1 + Cột 2) × k. Hàng 1: (3+4)×1=7; Hàng 2: (5+2)×2=14 → Hàng 3: (4+6)×3 = 30."
        },
        {
          "tag": "Ma trận 4×4",
          "grid": [
            [
              2,
              3,
              5,
              4
            ],
            [
              4,
              6,
              9,
              7
            ],
            [
              8,
              12,
              17,
              13
            ],
            [
              16,
              24,
              33,
              "?"
            ]
          ],
          "opts": [
            "23",
            "25",
            "26",
            "27"
          ],
          "correct": 1,
          "explain": "Cả 4 cột đều tăng theo dạng nhân 2 trừ hằng số cột (C1: ×2−0; C2: ×2−0; C3: ×2−1; C4: ×2−1): 4×2−1=7, 7×2−1=13 → 13×2−1 = 25."
        },
        {
          "tag": "Ma trận 3×3",
          "grid": [
            [
              2,
              4,
              5
            ],
            [
              3,
              2,
              4
            ],
            [
              7,
              18,
              "?"
            ]
          ],
          "opts": [
            "24",
            "27",
            "29",
            "31"
          ],
          "correct": 2,
          "explain": "Theo cột: Hàng 3 = (Hàng 1)² + Hàng 2. Kiểm tra: 2²+3=7, 4²+2=18 → Cột 3: 5² + 4 = 29."
        },
        {
          "tag": "Suy luận ràng buộc",
          "q": "Năm dự án A, B, C, D, E được xếp lịch triển khai liên tiếp từ Tuần 1 đến Tuần 5 (mỗi tuần 1 dự án): (1) B chạy ngay sau A; (2) C chạy sau D đúng 2 tuần; (3) E chỉ chạy vào một trong các tuần 2, 3 hoặc 4; (4) D chạy ở Tuần 1 hoặc Tuần 2; (5) A không chạy ở Tuần 1. Dự án nào CHẮC CHẮN chạy ở Tuần 3?",
          "opts": [
            "A",
            "B",
            "C",
            "E"
          ],
          "correct": 2,
          "explain": "Nếu D ở Tuần 2 → C ở Tuần 4, các tuần còn lại (1, 3, 5) không chứa được cặp kề (A,B). Suy ra duy nhất D ở Tuần 1 và C ở Tuần 3. Do A≠Tuần 1 và E∉{1,5} nên E ở Tuần 2, còn cặp (A,B) xếp vào (Tuần 4, Tuần 5) → Tuần 3 chắc chắn là C."
        },
        {
          "tag": "Suy luận điều kiện",
          "q": "Trong đợt đánh giá MT, một ứng viên vượt qua Vòng Case nếu đạt ĐỒNG THỜI 2 điều kiện: (i) Điểm Logic ≥ 75% và (ii) Hoặc đạt Verbal ≥ 80%, hoặc có điểm Numerical ≥ 85%. Nhận định nào CHẮC CHẮN ĐÚNG?",
          "opts": [
            "Ứng viên đạt Logic 80%, Verbal 75%, Numerical 82% sẽ trượt Vòng Case",
            "Mọi ứng viên đạt Verbal 90% đều chắc chắn qua Vòng Case",
            "Ứng viên đạt Logic 75% và Verbal 80% vẫn có thể trượt nếu Numerical thấp",
            "Chỉ cần Numerical đạt 95% là đủ điều kiện qua Vòng Case"
          ],
          "correct": 0,
          "explain": "Kiểm tra điều kiện: Logic 80% (>=75%, đạt i), nhưng Verbal 75% (<80%) VÀ Numerical 82% (<85%) → không thỏa mãn (ii) → chắc chắn trượt. Các phương án khác đều sai vì quên điều kiện kép (i) hoặc hiểu nhầm chữ 'hoặc'."
        },
        {
          "tag": "Suy luận phân bổ",
          "q": "Bốn chuyên viên Lan, Minh, Nga, Phúc mỗi người phụ trách đúng 1 ngành (FMCG, Ngân hàng, Bán lẻ, Logistics) tại Hà Nội hoặc TP.HCM (mỗi thành phố đúng 2 người): (1) Lan phụ trách Ngân hàng ở Hà Nội; (2) Người phụ trách Logistics làm tại TP.HCM; (3) Phúc làm ở Hà Nội và không phụ trách Bán lẻ; (4) Nga không phụ trách Bán lẻ. Vậy Minh phụ trách ngành nào?",
          "opts": [
            "FMCG",
            "Ngân hàng",
            "Bán lẻ",
            "Logistics"
          ],
          "correct": 2,
          "explain": "Hà Nội có Lan (Ngân hàng) và Phúc (không làm Bán lẻ theo (3), không làm Logistics theo (2)) → Phúc bắt buộc làm FMCG! Do đó Minh và Nga ở TP.HCM chia nhau Bán lẻ và Logistics. Vì Nga không làm Bán lẻ (4), nên Minh chắc chắn phụ trách Bán lẻ (còn Nga phụ trách Logistics)."
        },
        {
          "tag": "Ma trận số ngược",
          "grid": [
            [
              6,
              5,
              19
            ],
            [
              7,
              4,
              17
            ],
            [
              8,
              6,
              "?"
            ]
          ],
          "opts": [
            "30",
            "32",
            "34",
            "36"
          ],
          "correct": 2,
          "explain": "Mỗi hàng: Cột 3 = (Cột 1 × Cột 2) − (Cột 1 + Cột 2). Kiểm tra: 6×5−11=19; 7×4−11=17 → Hàng 3: 8×6 − (8+6) = 48 − 14 = 34."
        }
      ]
    },
    {
      "id": "log8",
      "entityType": "quiz",
      "category": "logical",
      "difficulty": "Khó",
      "title": "Đề 8 — Ma trận hình học 3×3 SVG Tổng hợp (Phần 4)",
      "time": "~11 phút",
      "minutes": 11,
      "kindLabel": "Ma trận 3×3 SVG tổng hợp",
      "tags": [
        "matrix-svg",
        "synthesis",
        "korn-ferry",
        "shl"
      ],
      "source": {
        "label": "Tự biên soạn · format Korn Ferry / SHL Verify",
        "url": "docs/aptitude-test-guideline.pdf"
      },
      "createdAt": "2026-12-04",
      "author": "bcm-core",
      "relatedAssets": [
        "apt-guide",
        "apt-real"
      ],
      "relatedModules": [
        "toolkit"
      ],
      "questions": [
        {
          "tag": "Ma trận 3×3",
          "q": "Ma trận tổng hợp chuẩn Korn Ferry: xác định đúng cả hình, màu, kiểu tô và vị trí chấm góc:",
          "matrix": {
            "cells": [
              {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "pentagon",
                "rot": 90,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "br"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "dotPos": "tl"
              }
            }
          ],
          "correct": 0,
          "explain": "Ở hàng 3 cột 3: Hình (2+4)%3=0 là Mũi tên; Góc xoay = 180° (chỉ xuống); Tô nền = Solid; Màu = Gold (vàng); Chấm góc nhảy bước đôi (+2 góc theo chiều KĐH qua mỗi ô) rơi về vị trí trên-trái (tl)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm đáp án cho ô ? khi các nhóm phần tử vừa đổi số lượng vừa đổi kiểu tô nửa:",
          "matrix": {
            "cells": [
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 4,
                "dotPos": "t"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "r"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1,
                "dotPos": "b"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2,
                "dotPos": "b"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "l"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 4,
                "dotPos": "t"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "dotPos": "t"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 4,
                "dotPos": "r"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 4,
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2,
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 2,
                "dotPos": "t"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Hình vuông; Bộ số lượng Latin Square [4, 2, 1] tại (2+2)%3=1 cho đúng 2 hình vuông; Kiểu tô (r+2c)%3=0 là viền rỗng (outline); Chấm cạnh (2r+c)%4=2 là cạnh Dưới (b)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Xác định hình dạng, hướng xoay 45° và ký hiệu lõi trắng/màu trong ma trận:",
          "matrix": {
            "cells": [
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "triangle",
                "rot": 45,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "line-v"
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "line-v"
              },
              {
                "shape": "arrow",
                "rot": 135,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "dot"
              },
              {
                "shape": "pentagon",
                "rot": 180,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "circle"
              },
              {
                "shape": "pentagon",
                "rot": 225,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "line-v"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "triangle",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "dot"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 225,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "dot"
              }
            },
            {
              "tile": {
                "shape": "triangle",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "circle"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 270,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "dot"
              }
            }
          ],
          "correct": 0,
          "explain": "Cột 3 màu Ink; Hình dạng (2+2)%3=1 là Tam giác; Góc xoay hàng 3: 180° → 225° → 270° (đỉnh chỉ sang trái); Ký hiệu lõi tại (4+2)%3=0 là chấm tròn trắng (dot)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Quan sát quy luật bù trừ: hai ô đầu mỗi hàng cộng lại xác định số lượng, đồng thời biến đổi vạch trong:",
          "matrix": {
            "cells": [
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "dotPos": "bl"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "half",
                "color": "gold",
                "count": 2,
                "dotPos": "tr"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 3,
                "dotPos": "bl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 2,
                "dotPos": "br"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2,
                "dotPos": "tl"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 4,
                "dotPos": "br"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tr"
              },
              {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "ink",
                "count": 3,
                "dotPos": "bl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 4,
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 3,
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 4,
                "dotPos": "tr"
              }
            },
            {
              "tile": {
                "shape": "diamond",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 4,
                "dotPos": "br"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Hình thoi; Số lượng cột 3 = Cột 1 + Cột 2 (1+2=3, 2+2=4, 1+3 = 4); Cột 3 tô đặc (solid); Màu tại (4+2)%3=0 là Accent; Chấm góc tại (2+4)%4=2 theo chiều ngược KĐH là góc trên-phải (tr)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Theo dõi chuyển động đồng thời của chấm góc và chấm cạnh cùng phép xoay mũi tên:",
          "matrix": {
            "cells": [
              {
                "shape": "arrow",
                "rot": 315,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tr"
              },
              {
                "shape": "arrow",
                "rot": 225,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 225,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tr"
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 135,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "bl"
              },
              {
                "shape": "arrow",
                "rot": 135,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "dotPos": "br"
              },
              {
                "shape": "arrow",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "bl"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 45,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 180,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 45,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "dotPos": "tl"
              }
            }
          ],
          "correct": 0,
          "explain": "Mũi tên bắt đầu ở 315°, giảm −45° mỗi cột và −90° mỗi hàng → ở (2,2): 315 − 180 − 90 = 45° (nghiêng chéo lên-phải); Kiểu tô tại (2+2)%3=1 là Striped; Chấm góc tại (2+2)%4=0 ở trên-trái (tl)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Suy luận quy luật hình đa giác, kiểu tô và số lượng phần tử theo đường chéo:",
          "matrix": {
            "cells": [
              {
                "shape": "cross",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "half",
                "color": "gold",
                "count": 4
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "ink",
                "count": 2
              },
              {
                "shape": "cross",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 4
              },
              {
                "shape": "pentagon",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 4
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 2
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 2
              }
            },
            {
              "tile": {
                "shape": "hex",
                "rot": 0,
                "fill": "half",
                "color": "accent",
                "count": 1
              }
            },
            {
              "tile": {
                "shape": "cross",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1
              }
            }
          ],
          "correct": 0,
          "explain": "Tại (2,2): Hình dạng (4+2)%3=0 là Chữ thập (cross); Kiểu tô [outline, half, solid] tại (2+2)%3=1 là Half-fill; Màu (4+2)%3=0 là Accent; Số lượng [1, 2, 4] tại (2+4)%3=0 là 1 hình."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Tìm mảnh ghép chuẩn cho vị trí ? khi quy luật xoay góc gắn kèm số lượng phần tử:",
          "matrix": {
            "cells": [
              {
                "shape": "triangle",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 2
              },
              {
                "shape": "triangle",
                "rot": 90,
                "fill": "striped",
                "color": "gold",
                "count": 3
              },
              {
                "shape": "triangle",
                "rot": 180,
                "fill": "outline",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 90,
                "fill": "solid",
                "color": "gold",
                "count": 3
              },
              {
                "shape": "square",
                "rot": 180,
                "fill": "striped",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "square",
                "rot": 270,
                "fill": "outline",
                "color": "accent",
                "count": 2
              },
              {
                "shape": "arrow",
                "rot": 180,
                "fill": "solid",
                "color": "ink",
                "count": 1
              },
              {
                "shape": "arrow",
                "rot": 270,
                "fill": "striped",
                "color": "accent",
                "count": 2
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 3
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 90,
                "fill": "outline",
                "color": "gold",
                "count": 3
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 2
              }
            },
            {
              "tile": {
                "shape": "arrow",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 3
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 là Mũi tên; Cột 3 dùng kiểu tô viền rỗng (outline); Màu tại (2+2)%3=1 là Gold; Số lượng = 3 mũi tên; Góc xoay (2+2)×90° = 0° (chỉ lên)."
        },
        {
          "tag": "Ma trận 3×3",
          "q": "Câu cuối ma trận 3×3: kiểm tra đồng thời hình dạng, màu sắc, kiểu tô, lõi và chấm cạnh:",
          "matrix": {
            "cells": [
              {
                "shape": "hex",
                "rot": 0,
                "fill": "solid",
                "color": "ink",
                "count": 1,
                "inner": "plus",
                "dotPos": "t"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "striped",
                "color": "ink",
                "count": 1,
                "inner": "dot",
                "dotPos": "r"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "outline",
                "color": "ink",
                "count": 1,
                "inner": "line-h",
                "dotPos": "b"
              },
              {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "accent",
                "count": 1,
                "inner": "line-h",
                "dotPos": "b"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "solid",
                "color": "accent",
                "count": 1,
                "inner": "plus",
                "dotPos": "l"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "striped",
                "color": "accent",
                "count": 1,
                "inner": "dot",
                "dotPos": "t"
              },
              {
                "shape": "square",
                "rot": 0,
                "fill": "striped",
                "color": "gold",
                "count": 1,
                "inner": "dot",
                "dotPos": "t"
              },
              {
                "shape": "hex",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "line-h",
                "dotPos": "r"
              }
            ]
          },
          "opts": [
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "plus",
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "dot",
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "outline",
                "color": "gold",
                "count": 1,
                "inner": "plus",
                "dotPos": "b"
              }
            },
            {
              "tile": {
                "shape": "circle",
                "rot": 0,
                "fill": "solid",
                "color": "gold",
                "count": 1,
                "inner": "plus",
                "dotPos": "t"
              }
            }
          ],
          "correct": 0,
          "explain": "Hàng 3 màu Gold; Hình dạng (2+2)%3=1 là Tròn; Kiểu tô (4+2)%3=0 là Solid; Ký hiệu lõi (2+4)%3=0 là Dấu cộng trắng (plus); Chấm cạnh (4+2)%4=2 ở cạnh Dưới (b)."
        }
      ]
    }
  ]
};
})(window);
