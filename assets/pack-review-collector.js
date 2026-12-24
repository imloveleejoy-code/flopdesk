/* Review Collector pack detail page — EN/KO i18n + honest pack slot. No dependencies, no network. */
(function () {
  "use strict";

  var STORE_LANG = "flopdesk.lang.v1";

  var I18N = {
    en: {
      "meta.title": "Review Collector — Compliance Starter Pack ($29) · FlopDesk",
      "meta.desc": "Review Collector Compliance Starter Pack — $29 one-time digital pack from FlopDesk: a bilingual FTC/Google/Yelp compliance guide (RC-001–RC-016), 60 copy-paste review scripts, 3 printable QR cards and an offline compliance checker. Coming soon — Polar review pending. Not legal advice.",
      "skip.link": "Skip to content",
      "lang.aria": "Language",
      "bar.shopBadge": "SHOP 02",
      "bar.back": "← Back to the desk",
      "bar.shop1": "Shop 01: MCPLIX ↗",
      "bar.shop1short": "MCPLIX ↗",
      "hero.kicker": "FLOPDESK · DIGITAL PACK 01",
      "hero.title": "Review Collector",
      "hero.titleSub": "Compliance Starter Pack",
      "hero.lede": "Ask for honest reviews without buying stars, hiding complaints or risking a fine. A bilingual rulebook, 60 copy-paste messages for 5 industries, 3 printable QR cards and a deterministic checker that runs offline on your computer.",
      "hero.chip1": "16 CFR Part 465",
      "hero.chip2": "RC-001 – RC-016",
      "hero.chip3": "English + 한국어",
      "hero.chip4": "37 sources",
      "hero.chip5": "Not legal advice",
      "hero.ctaPreview": "Preview the printable cards →",
      "hero.ctaChecklist": "See the 12-point checklist",
      "hero.ctaInside": "What's inside",
      "buy.tag": "DIGITAL PACK · 01",
      "buy.priceUnit": "USD · one-time",
      "buy.name": "Review Collector — Compliance Starter Pack",
      "buy.soon": "Coming soon — Polar review pending",
      "buy.buy": "Buy the pack for $29 ↗",
      "buy.note": "No checkout link is live yet — this is not a Buy button. The price is fixed at $29; this slot becomes a Polar.sh checkout link once the account review is approved.",
      "buy.li1": "Instant download — 1 ZIP · 17 files",
      "buy.li2": "One business · print unlimited cards for your own shop",
      "buy.li3": "Offline checker — no account, no subscription",
      "inside.num": "01 · INSIDE",
      "inside.title": "Four tools, one folder",
      "inside.sub": "Everything is plain files — Markdown, HTML and Python. Open them in any text editor or browser; no app, no login, no internet needed.",
      "inside.c1t": "FTC · Google · Yelp Compliance Guide",
      "inside.c1d": "The rulebook in plain English and Korean: the $53,088 per-violation penalty, a 1-second legal vs illegal comparison, the five-platform matrix, all 16 rules RC-001–RC-016, badge templates, send timing, Korea's economic-interest disclosure, a pre-send checklist and 37 sources.",
      "inside.c2t": "60 copy-paste review sequences",
      "inside.c2d": "Five industries — café/bakery, woodworking & local services, online store, beauty & clinics, digital products. First request, reminder, final note, separate thank-you coupon and an SMS line — 60 scripts in EN + KO, every one verified against the checker.",
      "inside.c3t": "Printable QR review cards",
      "inside.c3d": "Three print-first designs in English and Korean: a 4×6″ counter card, a 3.5×2″ receipt slip and a 3×3″ square table card. Editable shop name, blank QR frame, 6 pages at 100% scale — Print / Save as PDF from any browser.",
      "inside.c4t": "Compliance Checker CLI",
      "inside.c4d": "Paste a message, get block / needs_fix / allow_with_disclosure / allow in a second. Deterministic rule engine with 171 tests and 8 worked examples, plus a one-page quickstart for non-developers. Python 3 standard library only.",
      "preview.num": "02 · PREVIEW",
      "preview.title": "Print preview — one of the three card designs",
      "preview.sub": "A real, live preview of Card 01 (counter card, EN + KO). The paid pack adds the receipt slip, the square table card and the editable print file. QR frames are blank on purpose — nothing here points to the wrong shop.",
      "preview.caption": "Preview only: Card 01 of 3. Full pack = 6 print pages (3 designs × EN/KO), editable shop name, QR sticker guide and legal notes.",
      "preview.open": "Open the preview page ↗",
      "compare.num": "03 · THE RULE IN 1 SECOND",
      "compare.title": "Legal vs risky — the lines people cross",
      "compare.sub": "Every row below is checked by the engine as rule IDs. The guide explains the basis (16 CFR §465.4, §465.7, §255.5, platform policies) and gives the safe wording.",
      "compare.h1": "What people write",
      "compare.h2": "Verdict",
      "compare.h3": "Why",
      "compare.r1a": "“5 stars and we'll refund 10%”",
      "compare.r1c": "Rating-conditioned reward — 16 CFR §465.4 (RC-001/002)",
      "compare.r2a": "“Loved it? Tell us on Google!”",
      "compare.r2c": "Implied positive wording + incentive on Google (RC-002/004)",
      "compare.r3a": "“Only our happy customers get the link”",
      "compare.r3c": "Review gating — Fashion Nova cost $4.2M (RC-005/011)",
      "compare.r4a": "“Edit your review and get a coupon”",
      "compare.r4c": "Reward for editing or removing (RC-006)",
      "compare.r5a": "Coupon + “please leave a review” in one email",
      "compare.r5c": "Unconditional coupon bundled with a review ask (RC-009) — split into two messages",
      "compare.r6a": "“Any rating is welcome. Add 1 photo → 10% back.” + badge",
      "compare.r6c": "Action-based, rating-independent, disclosed — own store only",
      "matrix.num": "04 · PLATFORM MATRIX",
      "matrix.title": "Four reward modes × five places",
      "matrix.sub": "Google, Yelp, Amazon and the Shop app lock most incentives automatically. Rewards live on your own store only — and Yelp prohibits asking for reviews at all.",
      "matrix.hmode": "Reward mode",
      "matrix.h1": "Own store",
      "matrix.h2": "Shop app",
      "matrix.h3": "Google",
      "matrix.h4": "Yelp",
      "matrix.h5": "Amazon",
      "matrix.m1": "① No incentive (neutral ask)",
      "matrix.m2": "② Unconditional thank-you coupon",
      "matrix.m3": "③ Next-order discount (any rating)",
      "matrix.m4": "④ Photo review reward (any rating)",
      "rules.num": "05 · THE 16 RULES",
      "rules.title": "RC-001 – RC-016, checked by the engine",
      "rules.sub": "Every rule has a severity, a legal or policy basis, and an EN/KO safe replacement in the bundled rules file.",
      "rule.001": "Rating- or sentiment-conditioned reward",
      "rule.002": "Implied positive wording (“loved it”, “5★”)",
      "rule.003": "Incentive not disclosed (badge missing)",
      "rule.004": "Platform prohibits the incentive",
      "rule.005": "Selective solicitation / review gating",
      "rule.006": "Reward for editing or removing a review",
      "rule.007": "Guaranteed, paid or fake review",
      "rule.008": "Discouraging a negative review",
      "rule.009": "Thank-you coupon bundled with a review ask",
      "rule.010": "In-store pressure or specific content request",
      "rule.011": "Survey gate before review",
      "rule.012": "Undisclosed insider or family review",
      "rule.013": "Korean economic-interest disclosure missing",
      "rule.014": "Quiet-hours send (20:00–09:00)",
      "rule.015": "More than 4 review messages in 30 days",
      "rule.016": "Missing opt-out line",
      "who.num": "06 · WHO IT'S FOR",
      "who.title": "Five industries, one playbook",
      "who.sub": "Each industry has its own trigger, timing, six scripts and a setup note — ready to paste into your email tool or POS.",
      "who.i1": "☕ Café & bakery · +45 min after a visit",
      "who.i2": "🪚 Woodworking, trades & local services · +2 h",
      "who.i3": "📦 Online store · +12 h after delivery",
      "who.i4": "💅 Beauty & clinics · +48 h",
      "who.i5": "💾 Digital product shop · +1 h",
      "check.num": "07 · SAMPLE CHECKLIST",
      "check.title": "The 12-point pre-send checklist",
      "check.sub": "A free sample from Guide §12. Tick all twelve before any review request leaves your shop.",
      "check.i1": "The ask goes to every customer — same link, same wording (RC-005, RC-011)",
      "check.i2": "No sentiment or star condition anywhere in the text (RC-001, RC-002)",
      "check.i3": "The reward is tied to an action, same amount for any rating",
      "check.i4": "The channel allows the incentive you chose — otherwise it is locked (RC-004)",
      "check.i5": "The disclosure badge is in the message and wherever the review is shown (RC-003)",
      "check.i6": "No reward for editing or removing a review (RC-006)",
      "check.i7": "No guarantee, paid review or fake review (RC-007)",
      "check.i8": "Negative reviews are welcomed and routed to customer care (RC-008)",
      "check.i9": "An unconditional thank-you coupon goes in a separate message (RC-009)",
      "check.i10": "No in-store pressure and no requested content (RC-010)",
      "check.i11": "Opt-out line included; send 10:00–19:30; max 4 messages / 30 days (RC-014–016)",
      "check.i12": "Korean-market messages carry the economic-interest disclosure up front (RC-013)",
      "faq.num": "08 · FAQ",
      "faq.title": "Straight answers",
      "faq.q1": "Can I buy it now?",
      "faq.a1": "Not yet. The pack is finished and verified, but the Polar.sh account review is still pending, so there is no checkout link and no Buy button on this page. When the review is approved, the “Coming soon” box turns into a real $29 checkout link — same price, same files.",
      "faq.q2": "Is this legal advice?",
      "faq.a2": "No. It is a plain-language summary of public rules and platform policies as of December 2026, with 37 linked primary sources. Rules change and apply differently to each business — check the sources and consult a qualified professional for your situation.",
      "faq.q3": "Do I need to know how to code?",
      "faq.a3": "No. The guide, the scripts and the printable cards need only a text editor and a browser. The compliance checker comes with a one-page quickstart: install Python 3 once, then copy-paste two commands.",
      "faq.q4": "Will it work for Google or Yelp reviews?",
      "faq.a4": "The pack tells you exactly what is allowed on each platform. Google and your own store both accept a neutral, no-incentive request sent to every customer. Yelp prohibits asking for reviews at all — the pack says so and gives you a reply-only approach instead.",
      "faq.q5": "What exactly do I get in the ZIP?",
      "faq.a5": "17 files: the EN/KO compliance guide, 60 review scripts, the 6-page print-ready QR card HTML, the checker folder (engine, rules file, 171 tests, quickstart, 8 examples) and a README. No subscription, no app, no account.",
      "disc.title": "Not legal advice.",
      "disc.body": "Everything in this pack is general information about U.S. FTC rules, platform policies and Korean disclosure guidelines as of December 2026. It is not a substitute for advice from a qualified professional. Verify the current primary sources before relying on any rule, and never post fake reviews or hide honest ones.",
      "footer.line": "FlopDesk is Shop 02 — the bright pixel sister of MCPLIX (Shop 01). Digital packs live on the desk alongside 10 deterministic MCP tools.",
      "footer.hub": "Shop 01: MCPLIX ↗"
    },
    ko: {
      "meta.title": "Review Collector — 컴플라이언스 스타터 팩 ($29) · FlopDesk",
      "meta.desc": "Review Collector 컴플라이언스 스타터 팩 — FlopDesk의 $29 1회 구매 디지털 팩. FTC·Google·Yelp 컴플라이언스 가이드(RC-001~RC-016), 업종별 복사용 리뷰 스크립트 60개, 인쇄용 QR 카드 3종, 오프라인 컴플라이언스 체커. 곧 열림 — Polar 심사 대기. 법률 자문 아님.",
      "skip.link": "본문으로 건너뛰기",
      "lang.aria": "언어",
      "bar.shopBadge": "SHOP 02",
      "bar.back": "← 데스크로 돌아가기",
      "bar.shop1": "상점 1호: MCPLIX ↗",
      "bar.shop1short": "MCPLIX ↗",
      "hero.kicker": "FLOPDESK · 디지털 팩 01",
      "hero.title": "Review Collector",
      "hero.titleSub": "컴플라이언스 스타터 팩",
      "hero.lede": "별점을 사지 않고, 불만을 숨기지 않고, 벌금 걱정 없이 정직한 후기를 부탁하세요. 영·한 규칙서, 업종 5개용 복사용 문구 60개, 인쇄용 QR 카드 3종, 내 컴퓨터에서 오프라인으로 도는 결정론적 체커까지 한 폴더에.",
      "hero.chip1": "16 CFR Part 465",
      "hero.chip2": "RC-001 – RC-016",
      "hero.chip3": "English + 한국어",
      "hero.chip4": "출처 37개",
      "hero.chip5": "법률 자문 아님",
      "hero.ctaPreview": "인쇄용 카드 미리보기 →",
      "hero.ctaChecklist": "12개 체크리스트 보기",
      "hero.ctaInside": "구성 보기",
      "buy.tag": "디지털 팩 · 01",
      "buy.priceUnit": "USD · 1회 구매",
      "buy.name": "Review Collector — 컴플라이언스 스타터 팩",
      "buy.soon": "곧 열림 — Polar 심사 대기",
      "buy.buy": "팩 구매 $29 ↗",
      "buy.note": "아직 결제 링크가 없어서 이 칸은 구매 버튼이 아닙니다. 가격은 $29로 고정이며, Polar 계정 심사가 끝나면 이 자리가 Polar.sh 결제 링크로 바뀝니다.",
      "buy.li1": "즉시 다운로드 — ZIP 1개 · 파일 17개",
      "buy.li2": "사업체 1곳 사용 · 내 가게 카드는 무제한 인쇄",
      "buy.li3": "오프라인 체커 — 계정도, 구독도 없음",
      "inside.num": "01 · 구성",
      "inside.title": "도구 4종, 폴더 하나",
      "inside.sub": "전부 평범한 파일입니다 — 마크다운, HTML, Python. 텍스트 편집기나 브라우저로 열면 끝. 앱도, 로그인도, 인터넷도 필요 없어요.",
      "inside.c1t": "FTC · Google · Yelp 컴플라이언스 가이드",
      "inside.c1d": "영어와 한국어로 된 규칙서: 위반 1건 최대 $53,088 과징금, 1초 합법·위법 비교, 5개 플랫폼 매트릭스, 규칙 16종 RC-001~RC-016, 고지 배지 템플릿, 행복 타이밍 발송표, 한국의 경제적 이해관계 표시, 발송 전 체크리스트, 출처 37개.",
      "inside.c2t": "복사해서 바로 쓰는 리뷰 시퀀스 60개",
      "inside.c2d": "업종 5개 — 카페·베이커리, 목공·로컬 서비스, 온라인 쇼핑몰, 미용·클리닉, 디지털 상품. 1차 요청, 리마인드, 마지막 안내, 분리된 감사 쿠폰, SMS 한 줄까지 — 영·한 60개 전부 체커를 통과한 문구입니다.",
      "inside.c3t": "인쇄용 QR 리뷰 카드",
      "inside.c3d": "영어·한국어 3종 디자인: 4×6″ 카운터 카드, 3.5×2″ 영수증 슬립, 3×3″ 정사각 테이블 카드. 가게 이름은 클릭해서 입력, QR 프레임은 비워 둔 채 100% 배율 6페이지 — 어느 브라우저에서든 인쇄/PDF 저장.",
      "inside.c4t": "컴플라이언스 체커 CLI",
      "inside.c4d": "메시지를 넣으면 1초 만에 block / needs_fix / allow_with_disclosure / allow 판정. 테스트 171개와 예제 8개를 갖춘 결정론적 규칙 엔진, 비개발자용 1장 퀵스타트 포함. Python 3 표준 라이브러리만 사용.",
      "preview.num": "02 · 미리보기",
      "preview.title": "인쇄 미리보기 — 카드 3종 중 하나",
      "preview.sub": "카드 01(카운터 카드, EN + KO)을 실제로 보여드립니다. 유료 팩에는 영수증 슬립, 정사각 테이블 카드, 이름 입력이 되는 인쇄용 원본 파일이 함께 들어갑니다. QR 프레임은 일부러 비워 두었어요 — 잘못된 가게로 연결되는 일이 없습니다.",
      "preview.caption": "미리보기: 카드 3종 중 01번. 전체 팩 = 인쇄 6페이지(3종 × EN/KO), 가게 이름 입력, QR 스티커 안내, 법률 안내 포함.",
      "preview.open": "미리보기 페이지 열기 ↗",
      "compare.num": "03 · 1초 규칙",
      "compare.title": "합법 vs 위험 — 사람들이 자주 넘는 선",
      "compare.sub": "아래 각 줄은 엔진이 규칙 ID로 검사합니다. 가이드에 근거(16 CFR §465.4, §465.7, §255.5, 플랫폼 정책)와 안전한 문구가 들어 있어요.",
      "compare.h1": "흔히 쓰는 문구",
      "compare.h2": "판정",
      "compare.h3": "이유",
      "compare.r1a": "“5점 주시면 10% 환급”",
      "compare.r1c": "별점 조건 보상 — 16 CFR §465.4 (RC-001/002)",
      "compare.r2a": "“좋으셨다면 Google에 남겨주세요!”",
      "compare.r2c": "묵시적 긍정 표현 + Google 보상 (RC-002/004)",
      "compare.r3a": "“만족한 고객에게만 링크를 보내요”",
      "compare.r3c": "리뷰 게이팅 — Fashion Nova는 $420만을 냈다 (RC-005/011)",
      "compare.r4a": "“후기 수정해주시면 쿠폰 드려요”",
      "compare.r4c": "수정·삭제 대가 (RC-006)",
      "compare.r5a": "한 메일에 쿠폰 + “후기 남겨주세요”",
      "compare.r5c": "무조건부 쿠폰과 리뷰 요청 결합 (RC-009) — 두 메일로 분리",
      "compare.r6a": "“어떤 별점이든 환영. 사진 1장 → 10% 환급” + 배지",
      "compare.r6c": "행동 기반·별점 무관·고지 완료 — 자사몰에서만",
      "matrix.num": "04 · 플랫폼 매트릭스",
      "matrix.title": "보상 모드 4가지 × 5곳",
      "matrix.sub": "Google·Yelp·Amazon·Shop 앱은 대부분의 보상을 자동으로 잠급니다. 보상은 자사몰에서만, 그리고 Yelp는 리뷰 요청 자체가 금지입니다.",
      "matrix.hmode": "보상 모드",
      "matrix.h1": "자사몰",
      "matrix.h2": "Shop 앱",
      "matrix.h3": "Google",
      "matrix.h4": "Yelp",
      "matrix.h5": "Amazon",
      "matrix.m1": "① 보상 없음 (중립 요청)",
      "matrix.m2": "② 무조건부 감사 쿠폰",
      "matrix.m3": "③ 다음 구매 할인 (별점 무관)",
      "matrix.m4": "④ 사진 후기 리워드 (별점 무관)",
      "rules.num": "05 · 규칙 16종",
      "rules.title": "엔진이 검사하는 RC-001 – RC-016",
      "rules.sub": "모든 규칙에 심각도, 법·정책 근거, 영·한 안전 대체 문구가 규칙 파일에 들어 있습니다.",
      "rule.001": "별점·감정 조건 보상",
      "rule.002": "묵시적 긍정 표현 (“좋으셨다면”, “5★”)",
      "rule.003": "대가 고지 누락 (배지 없음)",
      "rule.004": "플랫폼 보상 금지",
      "rule.005": "선택적 요청 / 리뷰 게이팅",
      "rule.006": "후기 수정·삭제 대가",
      "rule.007": "보장·대행·가짜 후기",
      "rule.008": "부정 리뷰 만류",
      "rule.009": "무조건부 감사 쿠폰과 리뷰 요청 결합",
      "rule.010": "현장 압박·특정 내용 요구",
      "rule.011": "설문 게이트 후 리뷰 링크",
      "rule.012": "내부자·친인척 후기 미고지",
      "rule.013": "경제적 이해관계 표시 누락 (KR)",
      "rule.014": "조용한 시간 발송 (20:00~09:00)",
      "rule.015": "30일 내 리뷰 메시지 4건 초과",
      "rule.016": "수신거부 문구 누락",
      "who.num": "06 · 이런 분께",
      "who.title": "업종 5개, 하나의 플레이북",
      "who.sub": "업종마다 트리거, 타이밍, 스크립트 6개, 메모가 따로 있습니다 — 이메일 도구나 POS에 그대로 붙여 넣으면 돼요.",
      "who.i1": "☕ 카페·베이커리 · 방문 후 45분",
      "who.i2": "🪚 목공·시공·로컬 서비스 · +2시간",
      "who.i3": "📦 온라인 쇼핑몰 · 배송 완료 후 12시간",
      "who.i4": "💅 미용·클리닉 · +48시간",
      "who.i5": "💾 디지털 상품 샵 · +1시간",
      "check.num": "07 · 체크리스트 견본",
      "check.title": "발송 전 12개 체크리스트",
      "check.sub": "가이드 §12의 무료 견본입니다. 리뷰 요청을 내보내기 전에 12개를 모두 확인하세요.",
      "check.i1": "모든 고객에게 같은 링크·같은 문구로 부탁한다 (RC-005, RC-011)",
      "check.i2": "문구 어디에도 감정·별점 조건이 없다 (RC-001, RC-002)",
      "check.i3": "보상은 행동에만, 어떤 별점이든 같은 금액",
      "check.i4": "고른 채널이 그 보상을 허용한다 — 아니면 자동 잠금 (RC-004)",
      "check.i5": "고지 배지가 메시지와 후기가 보이는 모든 곳에 있다 (RC-003)",
      "check.i6": "리뷰 수정·삭제 대가가 없다 (RC-006)",
      "check.i7": "보장·대행·가짜 후기가 없다 (RC-007)",
      "check.i8": "부정 리뷰도 환영하고 CS로 연결한다 (RC-008)",
      "check.i9": "무조건부 감사 쿠폰은 별도 메시지로 보낸다 (RC-009)",
      "check.i10": "현장 압박·특정 내용 요구가 없다 (RC-010)",
      "check.i11": "수신거부 문구 포함, 10:00~19:30 발송, 30일 4건 이하 (RC-014~016)",
      "check.i12": "한국 시장 메시지는 맨 앞에 경제적 이해관계 표시 (RC-013)",
      "faq.num": "08 · 자주 묻는 질문",
      "faq.title": "솔직한 답",
      "faq.q1": "지금 살 수 있나요?",
      "faq.a1": "아직은 아닙니다. 팩은 완성·검증됐지만 Polar.sh 계정 심사가 아직 진행 중이라 이 페이지에는 결제 링크도, 구매 버튼도 없습니다. 심사가 승인되면 “곧 열림” 칸이 진짜 $29 결제 링크로 바뀝니다 — 가격과 파일은 그대로예요.",
      "faq.q2": "법률 자문인가요?",
      "faq.a2": "아니요. 2026년 12월 기준 공개된 규정과 플랫폼 정책을 쉬운 말로 정리하고 원문 출처 37개를 링크한 일반 정보입니다. 규정은 바뀌고 업종마다 적용이 다르니, 출처를 확인하고 필요하면 전문가와 상담하세요.",
      "faq.q3": "코딩을 몰라도 되나요?",
      "faq.a3": "네. 가이드·스크립트·인쇄 카드는 텍스트 편집기와 브라우저만 있으면 됩니다. 체커는 1장 퀵스타트가 함께 있어요: Python 3를 한 번 설치하고 명령 두 줄만 복사하면 끝.",
      "faq.q4": "Google·Yelp 리뷰에도 쓸 수 있나요?",
      "faq.a4": "플랫폼별로 무엇이 허용되는지 정확히 알려 줍니다. Google과 자사몰은 보상 없는 중립 요청을 모든 고객에게 보내는 것이 허용됩니다. Yelp는 리뷰 요청 자체가 금지라서, 팩에서 그렇게 안내하고 답글 전용 방법을 대신 드려요.",
      "faq.q5": "ZIP 안에 정확히 뭐가 있나요?",
      "faq.a5": "파일 17개: 영·한 컴플라이언스 가이드, 리뷰 스크립트 60개, 인쇄용 QR 카드 HTML 6페이지, 체커 폴더(엔진·규칙 파일·테스트 171개·퀵스타트·예제 8개), README. 구독도, 앱도, 계정도 없습니다.",
      "disc.title": "법률 자문이 아닙니다.",
      "disc.body": "이 팩의 모든 내용은 2026년 12월 기준 미국 FTC 규칙, 플랫폼 정책, 한국 표시·광고 지침에 관한 일반 정보입니다. 전문가의 자문을 대신하지 않습니다. 어떤 규칙이든 의존하기 전에 최신 원문 출처를 확인하고, 가짜 후기를 쓰거나 정직한 후기를 숨기지 마세요.",
      "footer.line": "FlopDesk는 상점 2호 — 상점 1호 MCPLIX의 밝은 픽셀 자매 가게예요. 결정론적 MCP 도구 10개와 함께 디지털 팩이 데스크에 놓여 있습니다.",
      "footer.hub": "상점 1호: MCPLIX ↗"
    }
  };

  var state = { lang: "en" };

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    var s = dict[key];
    if (s === undefined) s = I18N.en[key];
    return s === undefined ? key : s;
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* private mode */ }
  }

  function renderPackSlot() {
    var slot = document.getElementById("rcp-buy-slot");
    if (!slot) return;
    var data = (window.FLOPDESK && window.FLOPDESK.meta && window.FLOPDESK.meta.reviewCollectorPack) || {};
    var url = data.checkout_url;
    if (typeof url === "string" && url.indexOf("https://") === 0) {
      slot.innerHTML = "";
      var a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("buy.buy");
      slot.appendChild(a);
    } else {
      slot.textContent = t("buy.soon");
    }
  }

  function applyLang(lang) {
    state.lang = lang === "ko" ? "ko" : "en";
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute("data-lang", state.lang);
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      ariaNodes[j].setAttribute("aria-label", t(ariaNodes[j].getAttribute("data-i18n-aria")));
    }
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var k = 0; k < btns.length; k++) {
      btns[k].setAttribute("aria-pressed", btns[k].getAttribute("data-lang-btn") === state.lang ? "true" : "false");
    }
    renderPackSlot();
    safeSet(STORE_LANG, state.lang);
  }

  function init() {
    var saved = safeGet(STORE_LANG);
    state.lang = saved === "ko" ? "ko" : "en";
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var lang = btn.getAttribute("data-lang-btn");
          if (lang !== state.lang) applyLang(lang);
        });
      })(btns[i]);
    }
    applyLang(state.lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
