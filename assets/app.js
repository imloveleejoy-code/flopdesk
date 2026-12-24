/* FlopDesk (Shop 02) — vanilla JS desktop engine. No dependencies, no network. */
(function () {
  "use strict";

  var DATA = window.FLOPDESK;
  var SPR = window.FLOPDESK_SPRITES;
  if (!DATA || !SPR) return;

  var TOOLS = DATA.tools;
  var META = DATA.meta;
  var TOOL_BY_ID = {};
  TOOLS.forEach(function (t) { TOOL_BY_ID[t.id] = t; });

  var STORE_LANG = "flopdesk.lang.v1";
  var STORE_PROGRESS = "flopdesk.progress.v1";
  var MOBILE_MQ = "(max-width: 640px)";

  /* ------------------------------------------------------------------ i18n */
  var I18N = {
    en: {
      "skip.link": "Skip to tools",
      "doc.title": "FlopDesk — A Retro Pixel MCP Tool Desk (Shop 02)",
      "doc.desc": "FlopDesk is the bright retro pixel sister shop of MCPLIX (Shop 01): 10 live deterministic MCP tools you open like classic desktop icons. 3 free calls a day on every tool. 4 tools check out live on Apify Store ($0.02 per check · $0.08 per 5-check batch); Completion Receipt QA is priced per image ($0.90 per image · $4.50 per 5-image bundle).",
      "bar.tools": "Tools",
      "bar.about": "About",
      "bar.shop1": "Shop 01: MCPLIX ↗",
      "bar.shop1short": "MCPLIX ↗",
      "bar.shopBadge": "SHOP 02",
      "bar.menuAria": "Menu",
      "lang.aria": "Language",
      "hero.kicker": "MCPLIX presents · Shop 02",
      "hero.noteTitle": "HOW TO PLAY",
      "hero.lead": "Ten tiny MCP tools for AI agents — click a pixel icon to pop open its window, copy the config, or pay per call on Apify.",
      "hero.sticker1": "3 FREE CALLS / DAY",
      "hero.sticker2": "$0 BUDGET · HAWAII INDIE",
      "arcade.label": "Flop Arcade",
      "arcade.run": "INSERT COIN > RUN",
      "arcade.ready": "READY!",
      "arcade.running": "OPENING...",
      "arcade.coin": "COIN +1!",
      "arcade.clear": "ALL CLEAR ★",
      "banner.line": "10 TINY TOOLS · 3 FREE CALLS A DAY · NO CARD NEEDED",
      "tools.title": "DESKTOP · 10 TOOLS",
      "tools.hint": "Click an icon to open a window · drag windows by the title bar",
      "icon.readme": "README.txt",
      "icon.trash": "Trash",
      "footer.line": "FlopDesk is Shop 02 — the bright pixel sister of MCPLIX (Shop 01). Same 10 deterministic tools, 3 free calls a day each.",
      "footer.hub": "Shop 01: MCPLIX ↗",
      "pack.stub": "PACK",
      "pack.title": "FlopDesk Starter Pack",
      "pack.desc": "A one-time digital pack of all 10 tools — planned at $9–$12. Live per-call checkout for 4 tools is on Apify Store today.",
      "pack.price": "$9–$12 · planned",
      "pack.soon": "Coming soon — Polar.sh / Lemon Squeezy Checkout",
      "pack.buy": "Buy the pack ↗",
      "rcp.stub": "NEW",
      "rcp.kicker": "DIGITAL PACK · $29 ONE-TIME",
      "rcp.title": "Review Collector — Compliance Starter Pack",
      "rcp.desc": "Ask for honest reviews without buying stars, hiding complaints or risking a fine: a bilingual compliance guide, 60 copy-paste scripts, 3 printable QR cards and an offline checker you run on your own computer.",
      "rcp.meta": "16 CFR Part 465 · RC-001–RC-016 · EN + KO · Not legal advice",
      "rcp.price": "$29 · one-time",
      "rcp.soon": "Coming soon — Polar review pending",
      "rcp.buy": "Buy the pack for $29 ↗",
      "rcp.detail": "View the pack →",
      "win.close": "Close window",
      "win.freeChip": "{n} FREE / DAY",
      "win.liveStatus": "LIVE · {n} free calls a day",
      "win.inside": "WHAT'S INSIDE",
      "win.configTitle": "MCP CONFIG · STREAMABLE HTTP",
      "win.copy": "Copy MCP Config",
      "win.copyShort": "COPY",
      "win.copied": "COPIED ✓",
      "win.tryLive": "Try Live ↗",
      "win.tryLiveTitle": "Open this tool in the MCPLIX hub (Shop 01)",
      "win.openHub": "Open Shop 01 Hub ↗",
      "win.payApify": "Pay on Apify ↗",
      "win.mcpize": "MCPize listing ↗",
      "win.mcpizePending": "MCPize · in review ↗",
      "win.vReg": "MCP Registry · Active",
      "win.vGlama": "Glama · Healthy · TDQS {grade} {score}/5.0",
      "win.vSchema": "Schema v{schema}",
      "toast.copied": "MCP config copied to clipboard!",
      "toast.copyFail": "Copy failed — select the config text instead.",
      "about.title": "README.txt",
      "about.heading": "About FlopDesk",
      "about.origin": "A $0-budget indie toolkit from Hawaii — by MCPLIX.",
      "about.sister": "Same 10 deterministic tools as Shop 01 (MCPLIX) — rebuilt as a playful retro desktop.",
      "about.cta": "Visit Shop 01: MCPLIX ↗",
      "about.close": "Close",
      "about.t1": "> whoami",
      "about.t2": "MCPLIX — Shop 01 · dark deterministic dev tools",
      "about.t3": "> flopdesk --about",
      "about.t4": "Shop 02 · retro pixel desktop · 10 live MCP tools · $0 budget",
      "about.t5": "> free_tier",
      "about.t6": "3 free calls a day on every tool · no card needed",
      "about.t7": "> checkout",
      "about.t8": "Apify Store live for 4 tools · Polar.sh / Lemon Squeezy pack coming soon",
      "trash.title": "Trash",
      "trash.sub": "Deleted bugs: 0. We catch them with deterministic checks instead.",
      "trash.line": "Empty! Nothing to throw away — all 10 tools are live with 3 free calls a day."
    },
    ko: {
      "skip.link": "도구로 건너뛰기",
      "doc.title": "FlopDesk — 레트로 픽셀 MCP 도구 데스크 (상점 2호)",
      "doc.desc": "FlopDesk는 MCPLIX(상점 1호)의 밝은 레트로 픽셀 자매 가게예요. 라이브 MCP 도구 10개를 클래식 데스크톱 아이콘처럼 눌러서 열어요. 모든 도구 하루 3회 무료. Apify Store에서 4종 결제 가능(건당 $0.02 · 5회 배치 $0.08), Completion Receipt QA는 이미지당 $0.90 · 5장 묶음 $4.50.",
      "bar.tools": "도구",
      "bar.about": "소개",
      "bar.shop1": "상점 1호: MCPLIX ↗",
      "bar.shop1short": "MCPLIX ↗",
      "bar.shopBadge": "SHOP 02",
      "bar.menuAria": "메뉴",
      "lang.aria": "언어",
      "hero.kicker": "MCPLIX가 차린 · 상점 2호",
      "hero.noteTitle": "사용법",
      "hero.lead": "AI 에이전트를 위한 작은 MCP 도구 10개 — 픽셀 아이콘을 누르면 창이 팡 열려요. 설정을 복사하거나 Apify에서 건당 결제할 수 있어요.",
      "hero.sticker1": "하루 3회 무료",
      "hero.sticker2": "0원 예산 · 하와이 인디",
      "arcade.label": "플롭 아케이드",
      "arcade.run": "코인 넣고 실행 >",
      "arcade.ready": "준비!",
      "arcade.running": "여는 중...",
      "arcade.coin": "코인 +1!",
      "arcade.clear": "올 클리어 ★",
      "banner.line": "작은 도구 10개 · 하루 3회 무료 · 카드 필요 없음",
      "tools.title": "데스크톱 · 도구 10개",
      "tools.hint": "아이콘을 누르면 창이 열려요 · 창은 제목 막대를 잡고 드래그하세요",
      "icon.readme": "README.txt",
      "icon.trash": "휴지통",
      "footer.line": "FlopDesk는 상점 2호 — 어둡고 진지한 상점 1호 MCPLIX의 밝은 픽셀 자매 가게예요. 같은 결정론적 도구 10개, 각 하루 3회 무료.",
      "footer.hub": "상점 1호: MCPLIX ↗",
      "pack.stub": "팩",
      "pack.title": "FlopDesk 스타터 팩",
      "pack.desc": "도구 10개를 한 번에 담는 디지털 팩 — $9~$12 예정. 오늘 바로 결제되는 4종은 Apify Store에서 건당 결제할 수 있어요.",
      "pack.price": "$9~$12 예정",
      "pack.soon": "곧 열림 — Polar.sh / Lemon Squeezy Checkout",
      "pack.buy": "팩 구매 ↗",
      "rcp.stub": "NEW",
      "rcp.kicker": "디지털 팩 · $29 1회 구매",
      "rcp.title": "Review Collector — 컴플라이언스 스타터 팩",
      "rcp.desc": "별점을 사지 않고, 불만을 숨기지 않고, 벌금 걱정 없이 정직한 후기를 부탁하세요: 영·한 컴플라이언스 가이드, 복사용 스크립트 60개, 인쇄용 QR 카드 3종, 내 컴퓨터에서 도는 오프라인 체커.",
      "rcp.meta": "16 CFR Part 465 · RC-001~RC-016 · EN + KO · 법률 자문 아님",
      "rcp.price": "$29 · 1회 구매",
      "rcp.soon": "곧 열림 — Polar 심사 대기",
      "rcp.buy": "팩 구매 $29 ↗",
      "rcp.detail": "팩 보러가기 →",
      "win.close": "창 닫기",
      "win.freeChip": "하루 {n}회 무료",
      "win.liveStatus": "라이브 · 하루 {n}회 무료",
      "win.inside": "이 도구가 하는 일",
      "win.configTitle": "MCP 설정 · STREAMABLE HTTP",
      "win.copy": "MCP 설정 복사",
      "win.copyShort": "복사",
      "win.copied": "복사됨 ✓",
      "win.tryLive": "라이브로 열기 ↗",
      "win.tryLiveTitle": "상점 1호 MCPLIX 허브에서 이 도구 열기",
      "win.openHub": "상점 1호 허브 열기 ↗",
      "win.payApify": "Apify에서 결제 ↗",
      "win.mcpize": "MCPize 등록 페이지 ↗",
      "win.mcpizePending": "MCPize · 심사 중 ↗",
      "win.vReg": "MCP Registry · 활성",
      "win.vGlama": "Glama · 정상 · TDQS {grade} {score}/5.0",
      "win.vSchema": "스키마 v{schema}",
      "toast.copied": "MCP 설정을 클립보드에 복사했어요!",
      "toast.copyFail": "복사에 실패했어요 — 설정 텍스트를 직접 선택해 주세요.",
      "about.title": "README.txt",
      "about.heading": "FlopDesk 소개",
      "about.origin": "0원 예산으로 만든 하와이 인디 툴킷 — by MCPLIX.",
      "about.sister": "상점 1호(MCPLIX)의 결정론적 도구 10종 그대로 — 밝고 재밌는 레트로 데스크톱으로 다시 만들었어요.",
      "about.cta": "상점 1호 MCPLIX 방문 ↗",
      "about.close": "닫기",
      "about.t1": "> whoami",
      "about.t2": "MCPLIX — 상점 1호 · 어두운 결정론적 개발자 도구",
      "about.t3": "> flopdesk --about",
      "about.t4": "상점 2호 · 레트로 픽셀 데스크톱 · 라이브 MCP 도구 10개 · 0원 예산",
      "about.t5": "> free_tier",
      "about.t6": "모든 도구 하루 3회 무료 · 카드 필요 없음",
      "about.t7": "> checkout",
      "about.t8": "Apify Store 4종 결제 가능 · Polar.sh / Lemon Squeezy 팩 곧 열림",
      "trash.title": "휴지통",
      "trash.sub": "지운 버그: 0개. 대신 결정론적 검사로 잡아요.",
      "trash.line": "비었어요! 버릴 게 없네요 — 도구 10개 모두 라이브, 하루 3회 무료예요."
    }
  };

  /* ----------------------------------------------------------------- state */
  var state = {
    lang: "en",
    opened: {},
    coins: 0,
    activeId: null,
    lastIdx: 0
  };
  var wins = {};        // id -> { el, kind }
  var zTop = 800;

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* private mode */ }
  }

  function loadState() {
    var savedLang = safeGet(STORE_LANG);
    state.lang = savedLang === "ko" ? "ko" : "en";
    try {
      var raw = safeGet(STORE_PROGRESS);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === "object") {
          state.opened = (p.opened && typeof p.opened === "object") ? p.opened : {};
          state.coins = typeof p.coins === "number" && p.coins >= 0 ? Math.min(p.coins, 10) : 0;
        }
      }
    } catch (e) { /* ignore corrupt */ }
  }
  function saveProgress() {
    try {
      safeSet(STORE_PROGRESS, JSON.stringify({ opened: state.opened, coins: state.coins }));
    } catch (e) { /* ignore */ }
  }

  /* ----------------------------------------------------------------- utils */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en;
    var s = dict[key] !== undefined ? dict[key] : I18N.en[key];
    if (s === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    }
    return s;
  }

  function isMobile() { return window.matchMedia(MOBILE_MQ).matches; }

  /* -------------------------------------------------------------- sprites */
  function spriteRows(name) {
    return SPR.icons[name] || SPR.extra[name] || SPR.characters[name] || null;
  }

  function spriteSvg(name, cls) {
    var rows = spriteRows(name);
    if (!rows) return "";
    var pal = SPR._palette;
    var w = 0;
    rows.forEach(function (r) { if (r.length > w) w = r.length; });
    var h = rows.length;
    var byColor = {};
    rows.forEach(function (row, y) {
      var x = 0;
      while (x < row.length) {
        var ch = row.charAt(x);
        if (ch === "." || ch === " ") { x++; continue; }
        var x2 = x;
        while (x2 < row.length && row.charAt(x2) === ch) x2++;
        var d = byColor[ch] || (byColor[ch] = []);
        d.push("M" + x + " " + y + "h" + (x2 - x) + "v1h-" + (x2 - x) + "z");
        x = x2;
      }
    });
    var paths = Object.keys(byColor).map(function (ch) {
      return '<path fill="' + pal[ch] + '" d="' + byColor[ch].join("") + '"/>';
    }).join("");
    return '<svg class="px' + (cls ? " " + cls : "") + '" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + paths + "</svg>";
  }

  function hydrateSprites(root) {
    $$("[data-sprite]", root || document).forEach(function (el) {
      var name = el.getAttribute("data-sprite");
      if (!el.firstChild) el.innerHTML = spriteSvg(name);
    });
  }

  /* ------------------------------------------------------------------ dom */
  var els = {};
  function cacheEls() {
    els.clock = $("#clock");
    els.grid = $("#icon-grid");
    els.charRow = $("#char-row");
    els.dropdown = $("#tools-dropdown");
    els.menuTools = $("#menu-tools");
    els.cabRun = $("#cab-run");
    els.cabLvl = $("#cab-lvl");
    els.cabCount = $("#cab-count");
    els.cabMsg = $("#cab-msg");
    els.layer = $("#window-layer");
    els.backdrop = $("#sheet-backdrop");
    els.toast = $("#toast");
    els.metaDesc = document.querySelector('meta[name="description"]');
  }

  /* -------------------------------------------------------------- rendering */
  function priceTagFor(tool) {
    if (tool.apifyUrl) return "$" + (tool.pricePaid.en.match(/^\$?[0-9.]+/) || [""])[0].replace("$", "");
    if (tool.id === "completion-receipt-qa") return "$0.90";
    return "";
  }

  function renderIconGrid() {
    var html = TOOLS.map(function (tool) {
      var tag = priceTagFor(tool);
      var label = tool.shortName[state.lang] || tool.name[state.lang];
      return (
        '<button class="desk-icon" type="button" data-tool="' + esc(tool.id) + '" aria-expanded="false" title="' + esc(tool.name[state.lang] + " — " + tool.priceSummary[state.lang]) + '">' +
          '<span class="sprite-wrap">' +
            '<span class="sprite sprite-lg">' + spriteSvg(tool.icon) + "</span>" +
            (tag ? '<span class="price-tag" aria-hidden="true">' + esc(tag) + "</span>" : "") +
          "</span>" +
          '<span class="icon-label">' + esc(label) + "</span>" +
        "</button>"
      );
    }).join("");
    html +=
      '<button class="desk-icon desk-icon-extra" type="button" data-action="about" title="' + esc(t("about.heading")) + '">' +
        '<span class="sprite-wrap"><span class="sprite sprite-lg">' + spriteSvg("readme") + "</span></span>" +
        '<span class="icon-label">' + esc(t("icon.readme")) + "</span>" +
      "</button>" +
      '<button class="desk-icon desk-icon-extra" type="button" data-action="trash" title="' + esc(t("trash.title")) + '">' +
        '<span class="sprite-wrap"><span class="sprite sprite-lg">' + spriteSvg("trash") + "</span></span>" +
        '<span class="icon-label">' + esc(t("icon.trash")) + "</span>" +
      "</button>";
    els.grid.innerHTML = html;
    syncIconStates();
  }

  function syncIconStates() {
    $$(".desk-icon[data-tool]", els.grid).forEach(function (btn) {
      var id = btn.getAttribute("data-tool");
      btn.setAttribute("aria-expanded", wins[id] ? "true" : "false");
    });
    var aboutBtn = $('.desk-icon[data-action="about"]', els.grid);
    if (aboutBtn) aboutBtn.setAttribute("aria-expanded", wins.about ? "true" : "false");
    var trashBtn = $('.desk-icon[data-action="trash"]', els.grid);
    if (trashBtn) trashBtn.setAttribute("aria-expanded", wins.trash ? "true" : "false");
  }

  function renderCharRow() {
    var order = ["floppy", "robot", "ghost", "star", "cat", "pot", "cloud", "mushroom", "controller", "coin", "heart", "alien"];
    els.charRow.innerHTML = order.map(function (name) {
      return '<span class="char">' + spriteSvg(name) + "</span>";
    }).join("");
  }

  function renderDropdown() {
    els.dropdown.innerHTML =
      '<p class="dd-head">' + esc("SHOP 02 · " + t("bar.tools").toUpperCase()) + "</p>" +
      TOOLS.map(function (tool) {
        return (
          '<button class="dd-item" type="button" data-tool="' + esc(tool.id) + '">' +
            '<span class="dd-icon">' + spriteSvg(tool.icon) + "</span>" +
            '<span class="dd-name">' + esc(tool.name[state.lang]) + "</span>" +
          "</button>"
        );
      }).join("");
  }

  /* --------------------------------------------------------------- windows */
  function configFor(tool) {
    var o = { mcpServers: {} };
    o.mcpServers[tool.id] = { type: "streamable-http", url: tool.endpoint };
    return JSON.stringify(o, null, 2);
  }

  function toolBodyHtml(tool) {
    var lang = state.lang;
    var cfg = esc(configFor(tool));
    var gl = tool.verify;
    var scoreTxt = Number(gl.tdqsScore).toFixed(1);
    var priceLinks = "";
    if (tool.apifyUrl) {
      priceLinks += '<a class="btn btn-yellow btn-sm" href="' + esc(tool.apifyUrl) + '" target="_blank" rel="noopener">' + esc(t("win.payApify")) + "</a>";
    }
    if (tool.mcpizeUrl) {
      priceLinks += '<a class="btn btn-cream btn-sm" href="' + esc(tool.mcpizeUrl) + '" target="_blank" rel="noopener">' + esc(tool.mcpizePending ? t("win.mcpizePending") : t("win.mcpize")) + "</a>";
    }
    return (
      '<header class="win-head">' +
        '<span class="win-icon" aria-hidden="true">' + spriteSvg(tool.icon) + "</span>" +
        '<div class="win-head-text">' +
          '<h2 id="win-h-' + esc(tool.id) + '">' + esc(tool.name[lang]) + "</h2>" +
          '<p class="win-status"><span class="dot" aria-hidden="true"></span><span>' + esc(t("win.liveStatus", { n: tool.freePerDay })) + "</span>" +
            '<span class="win-cat">' + esc(tool.categoryLabel[lang]) + "</span></p>" +
        "</div>" +
      "</header>" +
      '<p class="win-tagline">' + esc(tool.tagline[lang]) + "</p>" +
      '<h3 class="win-sec">' + esc(t("win.inside")) + "</h3>" +
      '<ul class="win-tools">' +
        tool.tools.map(function (it) {
          return "<li><code>" + esc(it.name) + "</code><span>" + esc(it.desc[lang]) + "</span></li>";
        }).join("") +
      "</ul>" +
      '<div class="price-box">' +
        '<div class="price-top">' +
          '<span class="chip chip-yellow">' + esc(t("win.freeChip", { n: tool.freePerDay })) + "</span>" +
          '<strong class="price-main">' + esc(tool.pricePaid[lang]) + "</strong>" +
        "</div>" +
        '<p class="price-note">' + esc(tool.priceNote[lang]) + "</p>" +
        (priceLinks ? '<div class="price-links">' + priceLinks + "</div>" : "") +
      "</div>" +
      '<div class="config-box">' +
        '<div class="config-head"><span>' + esc(t("win.configTitle")) + '</span><button class="mini-copy" type="button" data-copy="' + esc(tool.id) + '" data-copy-label="win.copyShort">' + esc(t("win.copyShort")) + "</button></div>" +
        "<pre><code>" + cfg + "</code></pre>" +
      "</div>" +
      '<div class="verify-row">' +
        '<span class="vchip">' + esc(t("win.vReg")) + "</span>" +
        '<span class="vchip">' + esc(t("win.vGlama", { grade: gl.tdqsGrade, score: scoreTxt })) + "</span>" +
        '<span class="vchip">' + esc(t("win.vSchema", { schema: gl.schema })) + "</span>" +
      "</div>" +
      '<div class="win-actions">' +
        '<button class="btn btn-yellow" type="button" data-copy="' + esc(tool.id) + '" data-copy-label="win.copy">' + esc(t("win.copy")) + "</button>" +
        '<a class="btn btn-cream" href="' + esc(tool.hubUrl) + '" target="_blank" rel="noopener" title="' + esc(t("win.tryLiveTitle")) + '">' + esc(t("win.tryLive")) + "</a>" +
      "</div>" +
      '<p class="win-foot"><a href="' + esc(META.shop1Url) + '" target="_blank" rel="noopener">' + esc(t("win.openHub")) + "</a></p>"
    );
  }

  function aboutBodyHtml() {
    return (
      '<header class="win-head">' +
        '<span class="win-icon win-icon-floppy" aria-hidden="true">' + spriteSvg("floppy") + "</span>" +
        '<div class="win-head-text">' +
          '<h2 id="win-h-about">' + esc(t("about.heading")) + "</h2>" +
          '<p class="win-status"><span class="chip chip-yellow">' + esc("SHOP 02 · FlopDesk") + "</span></p>" +
        "</div>" +
      "</header>" +
      '<p class="win-tagline">' + esc(t("about.origin")) + "</p>" +
      '<p class="about-sister">' + esc(t("about.sister")) + "</p>" +
      '<div class="config-box">' +
        "<pre><code>" + esc([t("about.t1"), t("about.t2"), t("about.t3"), t("about.t4"), t("about.t5"), t("about.t6"), t("about.t7"), t("about.t8")].join("\n")) + "</code></pre>" +
      "</div>" +
      '<div class="win-actions">' +
        '<a class="btn btn-yellow" href="' + esc(META.shop1Url) + '" target="_blank" rel="noopener">' + esc(t("about.cta")) + "</a>" +
        '<button class="btn btn-cream" type="button" data-close="about">' + esc(t("about.close")) + "</button>" +
      "</div>"
    );
  }

  function trashBodyHtml() {
    return (
      '<header class="win-head">' +
        '<span class="win-icon" aria-hidden="true">' + spriteSvg("trash") + "</span>" +
        '<div class="win-head-text">' +
          '<h2 id="win-h-trash">' + esc(t("trash.title")) + "</h2>" +
          '<p class="win-status"><span class="dot" aria-hidden="true"></span><span>0 items</span></p>' +
        "</div>" +
      "</header>" +
      '<p class="win-tagline">' + esc(t("trash.line")) + "</p>" +
      '<p class="about-sister">' + esc(t("trash.sub")) + "</p>" +
      '<div class="win-actions"><button class="btn btn-cream" type="button" data-close="trash">' + esc(t("about.close")) + "</button></div>"
    );
  }

  function winInnerHtml(id, kind) {
    var titleText, headingId, body;
    if (kind === "tool") {
      var tool = TOOL_BY_ID[id];
      titleText = tool.shortName[state.lang] || tool.name[state.lang];
      headingId = "win-h-" + tool.id;
      body = toolBodyHtml(tool);
    } else if (kind === "about") {
      titleText = t("about.title");
      headingId = "win-h-about";
      body = aboutBodyHtml();
    } else {
      titleText = t("trash.title");
      headingId = "win-h-trash";
      body = trashBodyHtml();
    }
    return (
      '<div class="win-bar">' +
        '<button class="win-close" type="button" aria-label="' + esc(t("win.close")) + '"><span aria-hidden="true">×</span></button>' +
        '<span class="win-title">' + esc(titleText) + "</span>" +
        '<span class="win-zoom" aria-hidden="true"></span>' +
      "</div>" +
      '<div class="win-body" role="document">' + body + "</div>"
    );
  }

  function focusWindow(id) {
    if (!wins[id]) return;
    zTop += 1;
    wins[id].el.style.zIndex = String(zTop);
    Object.keys(wins).forEach(function (k) {
      wins[k].el.classList.toggle("is-active", k === id);
    });
    state.activeId = id;
  }

  function openWindow(id, kind) {
    if (wins[id]) { focusWindow(id); return; }
    if (isMobile()) {
      // one bottom sheet at a time on phones
      Object.keys(wins).forEach(function (k) { closeWindow(k, true); });
    }
    var el = document.createElement("section");
    el.className = "win";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", isMobile() ? "true" : "false");
    el.setAttribute("tabindex", "-1");
    el.setAttribute("data-win", id);
    el.innerHTML = winInnerHtml(id, kind);
    el.setAttribute("aria-labelledby", kind === "tool" ? "win-h-" + id : "win-h-" + kind);
    els.layer.appendChild(el);
    wins[id] = { el: el, kind: kind };

    if (isMobile()) {
      els.backdrop.hidden = false;
      document.documentElement.classList.add("sheet-open");
    } else {
      var idx = kind === "tool" ? (TOOL_BY_ID[id].order - 1) : 1;
      placeWindow(el, idx);
    }

    focusWindow(id);
    syncIconStates();

    if (kind === "tool") {
      state.lastIdx = TOOL_BY_ID[id].order;
      if (!state.opened[id]) {
        state.opened[id] = true;
        state.coins = Math.min(10, state.coins + 1);
        saveProgress();
        updateArcade(true);
      }
    }
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }

  function placeWindow(el, idx) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = el.offsetWidth || Math.min(560, vw - 40);
    var h = el.offsetHeight || 560;
    var cols = 3;
    var col = idx % cols;
    var row = Math.floor(idx / cols) % 3;
    var x = Math.round((vw - w) / 2 + (col - 1) * 44 + (idx % 2 ? 10 : -8));
    var y = 64 + row * 28 + (idx % 3) * 8;
    x = Math.max(10, Math.min(x, vw - w - 10));
    y = Math.max(52, Math.min(y, Math.max(52, vh - h - 14)));
    el.style.left = x + "px";
    el.style.top = y + "px";
  }

  function closeWindow(id, silent) {
    var w = wins[id];
    if (!w) return;
    w.el.parentNode.removeChild(w.el);
    delete wins[id];
    if (state.activeId === id) state.activeId = null;
    if (isMobile() && Object.keys(wins).length === 0) {
      els.backdrop.hidden = true;
      document.documentElement.classList.remove("sheet-open");
    }
    syncIconStates();
    if (!silent) {
      var target = id === "about" || id === "trash"
        ? $('.desk-icon[data-action="' + id + '"]', els.grid)
        : $('.desk-icon[data-tool="' + id + '"]', els.grid);
      if (target) { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }
    }
  }

  function refreshOpenWindows() {
    Object.keys(wins).forEach(function (id) {
      var w = wins[id];
      w.el.innerHTML = winInnerHtml(id, w.kind);
      w.el.setAttribute("aria-labelledby", w.kind === "tool" ? "win-h-" + id : "win-h-" + w.kind);
    });
  }

  /* ------------------------------------------------------------------- copy */
  var toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2200);
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyConfig(id, btn) {
    var tool = TOOL_BY_ID[id];
    if (!tool) return;
    var text = configFor(tool);
    var done = function (ok) {
      if (ok) {
        showToast(t("toast.copied"));
        var group = wins[id] ? wins[id].el : document;
        $$('[data-copy="' + id + '"]', group).forEach(function (b) {
          var original = t(b.getAttribute("data-copy-label") || "win.copy");
          b.textContent = t("win.copied");
          b.classList.add("is-copied");
          clearTimeout(b._copyTimer);
          b._copyTimer = setTimeout(function () {
            if (!document.body.contains(b)) return;
            b.textContent = original;
            b.classList.remove("is-copied");
          }, 1800);
        });
      } else {
        showToast(t("toast.copyFail"));
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }

  /* ---------------------------------------------------------------- arcade */
  var cabTimer = null;
  function openedCount() {
    return Object.keys(state.opened).filter(function (k) { return state.opened[k]; }).length;
  }
  function updateArcade(flashCoin) {
    var n = openedCount();
    var lvl = Math.min(10, state.coins + 1);
    els.cabLvl.textContent = "LVL " + lvl;
    els.cabCount.textContent = (state.coins < 10 ? "0" : "") + state.coins;
    clearTimeout(cabTimer);
    els.cabMsg.classList.remove("is-flash", "is-clear");
    if (n >= 10) {
      els.cabMsg.textContent = t("arcade.clear");
      els.cabMsg.classList.add("is-clear");
    } else if (flashCoin) {
      els.cabMsg.textContent = t("arcade.coin");
      els.cabMsg.classList.add("is-flash");
      cabTimer = setTimeout(function () {
        if (openedCount() < 10) {
          els.cabMsg.textContent = t("arcade.ready");
          els.cabMsg.classList.remove("is-flash");
        }
      }, 1500);
    } else {
      els.cabMsg.textContent = t("arcade.ready");
    }
  }

  function arcadeRun() {
    var next = null;
    for (var i = 0; i < TOOLS.length; i++) {
      if (!state.opened[TOOLS[i].id]) { next = TOOLS[i]; break; }
    }
    if (!next) next = TOOLS[Math.floor(Math.random() * TOOLS.length)];
    els.cabMsg.textContent = t("arcade.running");
    els.cabMsg.classList.add("is-flash");
    openWindow(next.id, "tool");
  }

  /* ----------------------------------------------------------------- clock */
  function updateClock() {
    var d = new Date();
    var h = d.getHours();
    var m = d.getMinutes();
    var mm = (m < 10 ? "0" : "") + m;
    var ampm = h >= 12 ? "PM" : "AM";
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    if (state.lang === "ko") {
      els.clock.textContent = (ampm === "PM" ? "오후 " : "오전 ") + h12 + ":" + mm;
    } else {
      els.clock.textContent = h12 + ":" + mm + " " + ampm;
    }
  }

  function renderPackSlot() {
    var slot = $("#pack-slot");
    if (!slot) return;
    var pack = META.digitalPack || {};
    if (pack.checkout_url) {
      slot.innerHTML = '<a class="btn btn-yellow btn-sm pack-link" href="' + esc(pack.checkout_url) + '" target="_blank" rel="noopener">' + esc(t("pack.buy")) + "</a>";
    } else {
      slot.textContent = t("pack.soon");
    }
  }

  function renderReviewPackSlot() {
    var slot = $("#rcp-slot");
    if (!slot) return;
    var pack = META.reviewCollectorPack || {};
    var url = pack.checkout_url;
    if (typeof url === "string" && url.indexOf("https://") === 0) {
      slot.innerHTML = "";
      var a = document.createElement("a");
      a.className = "btn btn-yellow btn-sm pack-link";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("rcp.buy");
      slot.appendChild(a);
    } else {
      slot.textContent = t("rcp.soon");
    }
  }

  /* -------------------------------------------------------------- language */
  function applyLang(lang) {
    state.lang = lang === "ko" ? "ko" : "en";
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute("data-lang", state.lang);
    document.title = t("doc.title");
    if (els.metaDesc) els.metaDesc.setAttribute("content", t("doc.desc"));
    $$("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    $$("[data-lang-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === state.lang ? "true" : "false");
    });
    renderPackSlot();
    renderReviewPackSlot();
    var langGroup = $(".lang-toggle");
    if (langGroup) langGroup.setAttribute("aria-label", t("lang.aria"));
    var nav = $(".mb-menu");
    if (nav) nav.setAttribute("aria-label", t("bar.menuAria"));
    var arcade = $(".hero-arcade");
    if (arcade) arcade.setAttribute("aria-label", t("arcade.label"));
    renderIconGrid();
    renderDropdown();
    refreshOpenWindows();
    updateArcade(false);
    updateClock();
    safeSet(STORE_LANG, state.lang);
  }

  /* ------------------------------------------------------------------ menu */
  function openMenu() {
    renderDropdown();
    els.dropdown.hidden = false;
    els.menuTools.setAttribute("aria-expanded", "true");
  }
  function closeMenu(refocus) {
    if (els.dropdown.hidden) return;
    els.dropdown.hidden = true;
    els.menuTools.setAttribute("aria-expanded", "false");
    if (refocus) els.menuTools.focus();
  }

  /* ----------------------------------------------------------------- drag */
  var drag = null;
  function onPointerDown(e) {
    var winEl = e.target.closest ? e.target.closest(".win") : null;
    if (!winEl) return;
    var id = winEl.getAttribute("data-win");
    focusWindow(id);
    if (isMobile()) return;
    var bar = e.target.closest(".win-bar");
    if (!bar || (e.target.closest && e.target.closest(".win-close"))) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    var rect = winEl.getBoundingClientRect();
    drag = {
      el: winEl, id: id, pointerId: e.pointerId,
      startX: e.clientX, startY: e.clientY,
      ox: rect.left, oy: rect.top, w: rect.width, h: rect.height
    };
    try { bar.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    winEl.classList.add("is-dragging");
    e.preventDefault();
  }
  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var nx = drag.ox + (e.clientX - drag.startX);
    var ny = drag.oy + (e.clientY - drag.startY);
    nx = Math.max(-(drag.w - 130), Math.min(nx, vw - 130));
    ny = Math.max(0, Math.min(ny, vh - 40));
    drag.el.style.left = nx + "px";
    drag.el.style.top = ny + "px";
  }
  function onPointerUp(e) {
    if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;
    drag.el.classList.remove("is-dragging");
    drag = null;
  }

  /* ----------------------------------------------------------------- init */
  var lastMobile = null;
  function bind() {
    // menu bar
    els.menuTools.addEventListener("click", function (e) {
      e.stopPropagation();
      if (els.dropdown.hidden) openMenu(); else closeMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (!els.dropdown.hidden && !e.target.closest("#tools-dropdown") && !e.target.closest("#menu-tools")) closeMenu(false);
    });
    els.dropdown.addEventListener("click", function (e) {
      var item = e.target.closest("[data-tool]");
      if (!item) return;
      closeMenu(false);
      openWindow(item.getAttribute("data-tool"), "tool");
    });

    // static about actions (menu bar About, brand button)
    $$('[data-action="about"]').forEach(function (btn) {
      if (btn.closest("#icon-grid")) return; // delegated below
      btn.addEventListener("click", function () { openWindow("about", "about"); });
    });

    // language toggle
    $$("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-btn");
        if (lang !== state.lang) applyLang(lang);
      });
    });

    // icon grid (delegated)
    els.grid.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      if (btn.hasAttribute("data-tool")) openWindow(btn.getAttribute("data-tool"), "tool");
      else if (btn.getAttribute("data-action") === "about") openWindow("about", "about");
      else if (btn.getAttribute("data-action") === "trash") openWindow("trash", "trash");
    });

    // arcade run
    els.cabRun.addEventListener("click", arcadeRun);

    // window layer (delegated: close, copy, drag)
    els.layer.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyConfig(copyBtn.getAttribute("data-copy"), copyBtn);
        return;
      }
      var closeBtn = e.target.closest(".win-close");
      if (closeBtn) {
        var winEl = closeBtn.closest(".win");
        if (winEl) closeWindow(winEl.getAttribute("data-win"));
        return;
      }
      var dataClose = e.target.closest("[data-close]");
      if (dataClose) {
        var winEl2 = dataClose.closest(".win");
        if (winEl2) closeWindow(winEl2.getAttribute("data-win"));
      }
    });
    els.layer.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    // backdrop (mobile)
    els.backdrop.addEventListener("click", function () {
      if (state.activeId) closeWindow(state.activeId);
      else {
        var ids = Object.keys(wins);
        if (ids.length) closeWindow(ids[ids.length - 1]);
      }
    });

    // keyboard
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!els.dropdown.hidden) { closeMenu(true); return; }
        if (state.activeId) { closeWindow(state.activeId); return; }
        var ids = Object.keys(wins);
        if (ids.length) closeWindow(ids[ids.length - 1]);
      }
    });

    // layout switch closes windows so positioning never goes stale
    window.addEventListener("resize", function () {
      lastMobile = isMobile();
      updateClock();
    });
  }

  function init() {
    cacheEls();
    loadState();
    hydrateSprites(document);
    renderCharRow();
    bind();
    lastMobile = isMobile();
    applyLang(state.lang);
    updateClock();
    setInterval(updateClock, 15000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
