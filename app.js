// Public metadata only from https://github.com/devninjadev (snapshot: 2026-12-25)
// ZERO unlicensed source code copied; ZERO API keys or secrets stored in frontend JS.
const REPOS = [
  {
    name: "NinjaAssist",
    description: "금융 투자 도우미",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "Codex · Claude Code · Antigravity 플러그인",
    promptHint: "“엔비디아 최근 실적과 밸류에이션을 공시 기준으로 비교 분석해줘”",
    stars: 1,
    forks: 1,
    sizeKb: 473,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-12-03T13:43:16Z",
    pushedAt: "2026-12-24T07:59:42Z",
    url: "https://github.com/devninjadev/NinjaAssist"
  },
  {
    name: "NinjaStudy",
    description: "Notion research and scrap curation plugin for ChatGPT and Codex; original text preservation and GPT visual transcription",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT · Codex + Notion / Google Drive 연동 필요",
    promptHint: "“자료실 DB에 논문 PDF를 정리하고 상태별 표와 인용 링크를 연결해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 478,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-10-06T16:11:22Z",
    pushedAt: "2026-12-24T07:59:49Z",
    url: "https://github.com/devninjadev/NinjaStudy"
  },
  {
    name: "ninja-telegram-portable",
    description: "Portable Telegram group tools with configurable Notion archiving",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "전용 Telegram Bot 토큰 + Notion DB 비밀 환경변수 필요",
    promptHint: "“telegram-probe --identity로 봇 ID를 확인하고 --demo로 그룹 조회를 시험해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 31,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-12-20T14:42:10Z",
    pushedAt: "2026-12-20T14:42:15Z",
    url: "https://github.com/devninjadev/ninja-telegram-portable"
  },
  {
    name: "FinancialReport",
    description: "아시아·유럽·미국 시장을 한 화면에서 보는 정적 글로벌 시황 대시보드 (React 19 + Vite)",
    language: "TypeScript",
    license: "NONE",
    tier: "A",
    liveUrl: "https://devninjadev.github.io/FinancialReport/",
    stars: 0,
    forks: 0,
    sizeKb: 1236,
    fork: false,
    hasPages: true,
    topics: [],
    createdAt: "2026-12-10T10:25:44Z",
    pushedAt: "2026-12-19T16:18:15Z",
    url: "https://github.com/devninjadev/FinancialReport"
  },
  {
    name: "AfterSchoolSecretClass",
    description: "ChatGPT Work/Codex용 최하영 투자 페르소나 플러그인 — 2.0부터 스킬에서 플러그인으로 전환, @하영 호출 및 선택적 World Memory·시장·포트폴리오 연동",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT Work · Codex 플러그인 (내장 NinjaAssist)",
    promptHint: "“@하영 오늘 반도체 업종 주요 뉴스를 원문으로 확인하고 시장 영향을 짚어줘”",
    stars: 0,
    forks: 0,
    sizeKb: 29148,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-17T15:43:34Z",
    pushedAt: "2026-12-09T14:48:05Z",
    url: "https://github.com/devninjadev/AfterSchoolSecretClass"
  },
  {
    name: "TheEasygoingSageoftheEconomicResearchClub",
    description: "ChatGPT Work/Codex용 명희 투자 페르소나 플러그인 (내장 NinjaAssist 0.18.18)",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT Work · Codex 플러그인 (내장 NinjaAssist)",
    promptHint: "“@명희 최근 5년 공시에서 영업현금흐름과 설비투자 추이를 비교해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 24776,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-17T17:28:12Z",
    pushedAt: "2026-12-09T14:48:05Z",
    url: "https://github.com/devninjadev/TheEasygoingSageoftheEconomicResearchClub"
  },
  {
    name: "BinancePluginForHermesAgent",
    description: "바이낸스 현물 공개 REST API (data-api.binance.vision) 조회용 Hermes Python 플러그인",
    language: "Python",
    license: "NONE",
    tier: "B",
    stars: 0,
    forks: 0,
    sizeKb: 28,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-12-08T17:27:40Z",
    pushedAt: "2026-12-08T18:18:48Z",
    url: "https://github.com/devninjadev/BinancePluginForHermesAgent"
  },
  {
    name: "MechanicalPortfolio",
    description: "기계식 주식 포트폴리오 종목 선정·순위 점검·월간 리밸런싱·원장 성과 재현 에이전트 스킬",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT Work · Codex 로컬 원장 실행 환경 필요",
    promptHint: "“제외 종목을 뺀 뒤 요인별 순위·가중 점수를 계산해 일일 보고서를 생성해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 188,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-10-01T10:03:24Z",
    pushedAt: "2026-12-02T12:08:15Z",
    url: "https://github.com/devninjadev/MechanicalPortfolio"
  },
  {
    name: "deer-flow-codex-plugin",
    description: "ByteDance DeerFlow의 비공식 포크. 논문 검토, 문헌 조사, 데이터 시각화 등 DeerFlow의 공개 스킬을 OpenAI Codex에서 사용하는 플러그인입니다.",
    language: "Python",
    license: "BSD-3-Clause",
    tier: "D",
    hostNote: "OpenAI Codex 플러그인 (공개 스킬 23개 번들)",
    promptHint: "“DeerFlow 사용자 매뉴얼을 열어줘”",
    stars: 0,
    forks: 0,
    sizeKb: 107473,
    fork: true,
    hasPages: false,
    topics: [],
    createdAt: "2026-11-19T10:49:40Z",
    pushedAt: "2026-11-19T11:14:24Z",
    url: "https://github.com/devninjadev/deer-flow-codex-plugin"
  },
  {
    name: "WorldMemoryLite",
    description: "SQL-free, Notion-native World Memory skill for ChatGPT Workspace Agents",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT · Codex + Notion 커넥터 인증 필요",
    promptHint: "“이번 주 주요 거시·기업 이벤트를 Notion World Memory 원장에 누적해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 402,
    fork: false,
    hasPages: false,
    topics: ["chatgpt", "mcp", "notion", "workspace-agent", "world-memory"],
    createdAt: "2026-08-14T18:17:02Z",
    pushedAt: "2026-10-01T06:35:29Z",
    url: "https://github.com/devninjadev/WorldMemoryLite"
  },
  {
    name: "market-news-radar",
    description: "XML/RSS 뉴스 흐름과 ETF·VIX 변동성 신호를 함께 해석하는 ChatGPT/Codex 스킬",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT · Codex (curl 기반 외부 피드 수집)",
    promptHint: "“FinancialJuice·First Squawk 최신 뉴스와 VIX 신호를 함께 요약해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 60,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-14T17:53:18Z",
    pushedAt: "2026-10-01T05:56:05Z",
    url: "https://github.com/devninjadev/market-news-radar"
  },
  {
    name: "PortfolioAnalysisSkillChatGPT",
    description: "evidence-first-portfolio-advisor 0.9.4 (Yahoo Finance + Alpaca 읽기 전용 폴백)",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT 스킬 + Alpaca 커넥터 인증 필요",
    promptHint: "“현재 포트폴리오의 섹터 편중과 MDD·샤프 지수를 벤치마크와 비교해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 414,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-10T14:24:38Z",
    pushedAt: "2026-09-26T06:00:55Z",
    url: "https://github.com/devninjadev/PortfolioAnalysisSkillChatGPT"
  },
  {
    name: "TradingViewComputerUse",
    description: "TradingView 웹브라우저에서 차트·뉴스·재무·경제지표를 조사하고 페이퍼 트레이딩을 돕는 한국어 Codex 스킬",
    language: "JavaScript",
    license: "NONE",
    tier: "D",
    hostNote: "Codex 브라우저 제어(DOM·화면 캡처) 환경 필요",
    promptHint: "“TradingView에서 RSI·MACD 지표와 이번 주 경제 캘린더를 확인해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 68,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-09-06T09:16:05Z",
    pushedAt: "2026-09-06T14:52:21Z",
    url: "https://github.com/devninjadev/TradingViewComputerUse"
  },
  {
    name: "PortfolioAnalysisSkillClaude",
    description: "evidence-first-portfolio-advisor Claude Code 포트 (Wolfram MCP 기반)",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "Claude Code + Wolfram MCP 도구 필요",
    promptHint: "“Wolfram 시세를 이용해 주식 60/채권 40 포트폴리오 백테스트를 해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 69,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-15T14:00:01Z",
    pushedAt: "2026-08-17T05:29:11Z",
    url: "https://github.com/devninjadev/PortfolioAnalysisSkillClaude"
  },
  {
    name: "InfographicReportSkill",
    description: "외부 런타임 의존성이 없는 단일 HTML 인포그래픽 보고서를 제작하는 ChatGPT/Codex 스킬",
    language: "HTML",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT · Codex 스킬 (내부 HTML 예제 미리보기 가능)",
    promptHint: "“조사 브리프를 승인받은 뒤 단일 HTML 인포그래픽 보고서로 작성해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 35,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-15T07:58:47Z",
    pushedAt: "2026-08-15T08:04:40Z",
    url: "https://github.com/devninjadev/InfographicReportSkill"
  },
  {
    name: "WorldMemorySkillChatGPT",
    description: "시간별 피드 모니터링과 6시간 주기 Notion v2 원장 통합용 ChatGPT 스킬",
    language: "Python",
    license: "NONE",
    tier: "D",
    hostNote: "ChatGPT + Notion 플러그인 필수",
    promptHint: "“Notion World Memory Hub를 초기화하고 피드 감시 루틴을 점검해줘”",
    stars: 0,
    forks: 0,
    sizeKb: 757,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-08-10T11:48:35Z",
    pushedAt: "2026-08-12T17:06:35Z",
    url: "https://github.com/devninjadev/WorldMemorySkillChatGPT"
  },
  {
    name: "FinanceAgentGUI",
    description: "Local browser-based operations console for finance automation",
    language: "JavaScript",
    license: "BSD-3-Clause",
    tier: "C",
    hostRec: "Hugging Face Spaces (Docker) · Cloud Run · Render",
    envKeys: ["ANTIGRAVITY_CLI_PATH (선택)", "ANTIGRAVITY_CLI_MODEL (선택)", "TOSSINVEST_CLIENT_ID (선택)", "TOSSINVEST_CLIENT_SECRET (선택)", "TOSSINVEST_BASE_URL (선택)"],
    stars: 7,
    forks: 2,
    sizeKb: 5154,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-06-21T18:23:05Z",
    pushedAt: "2026-07-29T19:23:43Z",
    url: "https://github.com/devninjadev/FinanceAgentGUI"
  },
  {
    name: "iTrix",
    description: "정적 멀티페이지 웹사이트 (itrix.co.kr)",
    language: "HTML",
    license: "NONE",
    tier: "A",
    liveUrl: "https://itrix.co.kr/",
    stars: 0,
    forks: 0,
    sizeKb: 90144,
    fork: false,
    hasPages: true,
    topics: [],
    createdAt: "2026-02-26T13:17:56Z",
    pushedAt: "2026-07-02T07:28:23Z",
    url: "https://github.com/devninjadev/iTrix"
  },
  {
    name: "FinancialTransactionAssistantAgent",
    description: "yfinance·pandas·matplotlib·plotly·playwright 기반 금융 거래 보조 에이전트",
    language: "Python",
    license: "BSD-3-Clause",
    tier: "C",
    hostRec: "Cloud Run · Render (FastAPI / Streamlit 래퍼 권장)",
    envKeys: ["별도 필수 API 키 미확인 (외부 브로커 연동 시 서버 시크릿으로 분리)"],
    stars: 0,
    forks: 0,
    sizeKb: 37378,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-02-25T20:30:38Z",
    pushedAt: "2026-05-20T06:13:14Z",
    url: "https://github.com/devninjadev/FinancialTransactionAssistantAgent"
  },
  {
    name: "blank-app",
    description: "Streamlit 기본 스타터 템플릿 (My new app)",
    language: "Python",
    license: "Apache-2.0",
    tier: "C",
    hostRec: "Streamlit Community Cloud",
    envKeys: ["없음 (빈 템플릿)"],
    stars: 0,
    forks: 0,
    sizeKb: 7,
    fork: false,
    hasPages: false,
    topics: [],
    createdAt: "2026-04-12T18:22:36Z",
    pushedAt: "2026-04-12T18:22:38Z",
    url: "https://github.com/devninjadev/blank-app"
  }
];

const LANG_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  TypeScript: "#3178c6"
};

const TIER_LABELS = {
  A: "A그룹 정적웹",
  B: "B그룹 API위젯",
  C: "C그룹 백엔드",
  D: "D그룹 스킬"
};

const state = {
  tab: "catalog",
  search: "",
  license: "all",
  tier: "all",
  language: "all",
  sort: "pushed_desc",
  view: "card"
};

let binanceTimer = null;
let binanceLoadedOnce = false;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  try {
    const parsed = new URL(String(url || ""), location.href);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
  } catch (_) {}
  return "#";
}

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(d);
}

function formatSize(kb) {
  if (kb >= 1024) {
    return `${(kb / 1024).toFixed(1)} MB`;
  }
  return `${kb.toLocaleString("ko-KR")} KB`;
}

function formatNum(val, digits = 2) {
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("ko-KR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function getLicenseBadge(license) {
  if (license === "BSD-3-Clause") {
    return '<span class="badge badge-bsd">BSD-3-Clause</span>';
  }
  if (license === "Apache-2.0") {
    return '<span class="badge badge-apache">Apache-2.0</span>';
  }
  return '<span class="badge badge-none">라이선스 미지정</span>';
}

function getTierBadge(tier) {
  const cls = `badge-tier-${tier.toLowerCase()}`;
  return `<span class="badge ${cls}">${TIER_LABELS[tier] || tier}</span>`;
}

function getLanguageCounts() {
  const counts = {};
  for (const repo of REPOS) {
    counts[repo.language] = (counts[repo.language] || 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

function renderSummaryStats() {
  const total = REPOS.length;
  const bsd = REPOS.filter((r) => r.license === "BSD-3-Clause").length;
  const apache = REPOS.filter((r) => r.license === "Apache-2.0").length;
  const none = REPOS.filter((r) => r.license === "NONE").length;
  const webReady = REPOS.filter((r) => r.tier === "A" || r.tier === "B").length;
  const stars = REPOS.reduce((sum, r) => sum + r.stars, 0);
  const forks = REPOS.reduce((sum, r) => sum + r.forks, 0);

  document.getElementById("statTotal").textContent = String(total);
  document.getElementById("statBsd").textContent = String(bsd);
  document.getElementById("statApache").textContent = String(apache);
  document.getElementById("statNone").textContent = String(none);
  document.getElementById("statWebReady").textContent = String(webReady);
  document.getElementById("statEngagement").textContent = `${stars} / ${forks}`;
}

function renderLanguageBreakdown() {
  const langBar = document.getElementById("langBar");
  const langChips = document.getElementById("langChips");
  const clearBtn = document.getElementById("clearLangBtn");
  const entries = getLanguageCounts();
  const total = REPOS.length;

  langBar.innerHTML = entries
    .map(([lang, count]) => {
      const pct = ((count / total) * 100).toFixed(1);
      const color = LANG_COLORS[lang] || "#64748b";
      return `<div class="lang-segment" data-lang="${escapeHtml(lang)}" title="${escapeHtml(lang)}: ${count}개 (${pct}%)" style="width:${pct}%;background:${color}"></div>`;
    })
    .join("");

  const allChip = `<button type="button" class="lang-chip ${state.language === "all" ? "active" : ""}" data-lang="all">전체 (${total})</button>`;
  const chips = entries
    .map(([lang, count]) => {
      const color = LANG_COLORS[lang] || "#64748b";
      const active = state.language === lang ? "active" : "";
      return `<button type="button" class="lang-chip ${active}" data-lang="${escapeHtml(lang)}">
        <span class="lang-dot" style="background:${color}" aria-hidden="true"></span>
        <span>${escapeHtml(lang)}</span>
        <span>${count}</span>
      </button>`;
    })
    .join("");

  langChips.innerHTML = allChip + chips;
  clearBtn.hidden = state.language === "all";

  langBar.querySelectorAll(".lang-segment").forEach((el) => {
    el.addEventListener("click", () => {
      const lang = el.dataset.lang;
      state.language = state.language === lang ? "all" : lang;
      renderCatalog();
    });
  });

  langChips.querySelectorAll(".lang-chip").forEach((el) => {
    el.addEventListener("click", () => {
      state.language = el.dataset.lang;
      renderCatalog();
    });
  });
}

function getFilteredRepos() {
  const q = state.search.trim().toLowerCase();

  const filtered = REPOS.filter((repo) => {
    if (state.license !== "all" && repo.license !== state.license) {
      return false;
    }
    if (state.tier !== "all" && repo.tier !== state.tier) {
      return false;
    }
    if (state.language !== "all" && repo.language !== state.language) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      repo.name,
      repo.description,
      repo.language,
      TIER_LABELS[repo.tier],
      repo.hostNote || "",
      repo.license === "NONE" ? "라이선스 미지정" : repo.license,
      repo.topics.join(" ")
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });

  return filtered.sort((a, b) => {
    switch (state.sort) {
      case "name_asc":
        return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
      case "stars_desc":
        return b.stars - a.stars || b.forks - a.forks || a.name.localeCompare(b.name);
      case "size_desc":
        return b.sizeKb - a.sizeKb;
      case "created_desc":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "pushed_desc":
      default:
        return new Date(b.pushedAt) - new Date(a.pushedAt);
    }
  });
}

function renderCards(repos) {
  return `<div class="repo-grid">
    ${repos
      .map((repo) => {
        const color = LANG_COLORS[repo.language] || "#64748b";
        const descHtml = repo.description
          ? `<p class="repo-desc">${escapeHtml(repo.description)}</p>`
          : `<p class="repo-desc empty">등록된 설명 없음</p>`;
        const topicsHtml = repo.topics.length
          ? `<div class="topic-list">${repo.topics.map((t) => `<span class="topic-tag">#${escapeHtml(t)}</span>`).join("")}</div>`
          : "";
        const forkBadge = repo.fork ? '<span class="badge badge-fork">Fork</span>' : "";
        const pagesBadge = repo.hasPages ? '<span class="badge badge-pages">Pages</span>' : "";

        let extraAction = `<a class="card-link" href="${escapeHtml(safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer">GitHub →</a>`;
        if (repo.tier === "A" && repo.liveUrl) {
          extraAction = `<div style="display:flex;gap:0.65rem">
            <button type="button" class="btn-link js-open-tab" data-open-tab="live-embed">라이브 탭</button>
            <a class="card-link" href="${escapeHtml(safeUrl(repo.liveUrl))}" target="_blank" rel="noopener noreferrer">새 창 ↗</a>
          </div>`;
        } else if (repo.tier === "B") {
          extraAction = `<button type="button" class="btn-link js-open-tab" data-open-tab="binance">실시간 위젯 열기 →</button>`;
        }

        let noteHtml = "";
        if (repo.tier === "C") {
          noteHtml = `<div class="meta-note"><strong>추천 호스팅:</strong> ${escapeHtml(repo.hostRec)}</div>`;
        } else if (repo.tier === "D" && repo.hostNote) {
          noteHtml = `<div class="meta-note"><strong>외부 호스트/토큰 필요:</strong> ${escapeHtml(repo.hostNote)}</div>`;
        }

        return `<article class="repo-card">
          <div class="card-top">
            <h3 class="repo-title">
              <a href="${escapeHtml(safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
            </h3>
            <div class="badge-group">
              ${getTierBadge(repo.tier)}
              ${getLicenseBadge(repo.license)}
              ${forkBadge}
              ${pagesBadge}
            </div>
          </div>
          ${descHtml}
          ${noteHtml}
          ${topicsHtml}
          <div class="card-meta">
            <span class="meta-item"><span class="lang-dot" style="background:${color}" aria-hidden="true"></span>${escapeHtml(repo.language)}</span>
            <span class="meta-item" title="스타">★ ${repo.stars}</span>
            <span class="meta-item" title="포크">⑂ ${repo.forks}</span>
            <span class="meta-item" title="용량">${formatSize(repo.sizeKb)}</span>
          </div>
          <div class="card-footer">
            <span>최근 푸시: ${formatDate(repo.pushedAt)}</span>
            ${extraAction}
          </div>
        </article>`;
      })
      .join("")}
  </div>`;
}

function renderTable(repos) {
  return `<div class="table-wrap">
    <table class="repo-table">
      <thead>
        <tr>
          <th>저장소</th>
          <th>그룹</th>
          <th>언어</th>
          <th>라이선스</th>
          <th>스타 / 포크</th>
          <th>용량</th>
          <th>최근 푸시</th>
          <th>링크</th>
        </tr>
      </thead>
      <tbody>
        ${repos
          .map((repo) => {
            const color = LANG_COLORS[repo.language] || "#64748b";
            const flags = [
              repo.fork ? '<span class="badge badge-fork">Fork</span>' : "",
              repo.hasPages ? '<span class="badge badge-pages">Pages</span>' : ""
            ]
              .filter(Boolean)
              .join(" ");

            return `<tr>
              <td>
                <strong><a href="${escapeHtml(safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a></strong>
                ${flags ? `<span style="margin-left:0.3rem">${flags}</span>` : ""}
                <div class="table-desc">${repo.description ? escapeHtml(repo.description) : "등록된 설명 없음"}</div>
              </td>
              <td>${getTierBadge(repo.tier)}</td>
              <td>
                <span class="meta-item">
                  <span class="lang-dot" style="background:${color}" aria-hidden="true"></span>
                  ${escapeHtml(repo.language)}
                </span>
              </td>
              <td>${getLicenseBadge(repo.license)}</td>
              <td>★ ${repo.stars} / ⑂ ${repo.forks}</td>
              <td>${formatSize(repo.sizeKb)}</td>
              <td>${formatDate(repo.pushedAt)}</td>
              <td><a href="${escapeHtml(safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer">열기 →</a></td>
            </tr>`;
          })
          .join("")}
      </tbody>
    </table>
  </div>`;
}

function renderRepos() {
  const container = document.getElementById("repoContainer");
  const countEl = document.getElementById("resultsCount");
  const resetBtn = document.getElementById("resetAllBtn");
  const filtered = getFilteredRepos();

  const hasFilter =
    state.search.trim() !== "" ||
    state.license !== "all" ||
    state.tier !== "all" ||
    state.language !== "all";
  resetBtn.hidden = !hasFilter;
  countEl.textContent = `총 ${REPOS.length}개 중 ${filtered.length}개 저장소 표시 중`;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">조건에 맞는 저장소가 없습니다. 검색어나 필터를 조정해 보세요.</div>`;
    return;
  }

  container.innerHTML = state.view === "card" ? renderCards(filtered) : renderTable(filtered);
  container.querySelectorAll(".js-open-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.openTab));
  });
}

function renderCatalog() {
  document.querySelectorAll("#licenseFilters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.license === state.license);
  });
  document.querySelectorAll("#tierFilters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tier === state.tier);
  });

  const cardBtn = document.getElementById("viewCardBtn");
  const tableBtn = document.getElementById("viewTableBtn");
  cardBtn.classList.toggle("active", state.view === "card");
  cardBtn.setAttribute("aria-pressed", String(state.view === "card"));
  tableBtn.classList.toggle("active", state.view === "table");
  tableBtn.setAttribute("aria-pressed", String(state.view === "table"));

  renderLanguageBreakdown();
  renderRepos();
}

function renderGuides() {
  const groupC = REPOS.filter((r) => r.tier === "C");
  const groupD = REPOS.filter((r) => r.tier === "D");

  document.getElementById("groupCGuides").innerHTML = groupC
    .map(
      (r) => `<article class="guide-card">
        <div class="card-top">
          <h3 class="repo-title"><a href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)}</a></h3>
          <div class="badge-group">${getTierBadge("C")}${getLicenseBadge(r.license)}</div>
        </div>
        <p class="repo-desc">${escapeHtml(r.description)}</p>
        <div class="meta-note"><strong>추천 호스팅:</strong> ${escapeHtml(r.hostRec)}</div>
        <ul class="guide-list">
          ${r.envKeys.map((k) => `<li><code>${escapeHtml(k)}</code></li>`).join("")}
        </ul>
        <div class="card-footer">
          <span>언어: ${escapeHtml(r.language)} · ${formatSize(r.sizeKb)}</span>
          <a class="card-link" href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
        </div>
      </article>`
    )
    .join("");

  document.getElementById("groupDGuides").innerHTML = groupD
    .map(
      (r) => `<article class="guide-card">
        <div class="card-top">
          <h3 class="repo-title"><a href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)}</a></h3>
          <div class="badge-group">${getTierBadge("D")}${getLicenseBadge(r.license)}${r.fork ? '<span class="badge badge-fork">Fork</span>' : ""}</div>
        </div>
        <p class="repo-desc">${escapeHtml(r.description)}</p>
        <div class="meta-note"><strong>필요 환경:</strong> ${escapeHtml(r.hostNote)}</div>
        <div class="meta-note"><strong>예시 프롬프트:</strong> ${escapeHtml(r.promptHint)}</div>
        <div class="card-footer">
          <span>최근 푸시: ${formatDate(r.pushedAt)}</span>
          <a class="card-link" href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">사용법 보기 →</a>
        </div>
      </article>`
    )
    .join("");
}

function switchTab(tabName) {
  state.tab = tabName;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.hidden = panel.id !== `tab-${tabName}`;
  });
  if (tabName === "binance" && !binanceLoadedOnce) {
    loadBinanceData();
  }
}

async function fetchJson(url) {
  const res = await fetch(url, { mode: "cors" });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${res.statusText || "요청 실패"})`);
  }
  return res.json();
}

async function loadBinanceData() {
  const symbol = document.getElementById("binanceSymbol").value;
  const statusEl = document.getElementById("binanceStatus");
  const errorEl = document.getElementById("binanceError");

  statusEl.textContent = "시세 조회 중...";
  errorEl.hidden = true;

  const base = "https://data-api.binance.vision/api/v3";
  try {
    const [ticker, depth, trades] = await Promise.all([
      fetchJson(`${base}/ticker/24hr?symbol=${encodeURIComponent(symbol)}`),
      fetchJson(`${base}/depth?symbol=${encodeURIComponent(symbol)}&limit=8`),
      fetchJson(`${base}/trades?symbol=${encodeURIComponent(symbol)}&limit=10`)
    ]);

    binanceLoadedOnce = true;

    const priceDigits = Number(ticker.lastPrice) < 10 ? 4 : 2;
    const changePct = Number(ticker.priceChangePercent);
    const changeEl = document.getElementById("bnChange");

    document.getElementById("bnPrice").textContent = `$${formatNum(ticker.lastPrice, priceDigits)}`;
    document.getElementById("bnSymbolSub").textContent = symbol;
    changeEl.textContent = `${changePct >= 0 ? "+" : ""}${formatNum(changePct, 2)}%`;
    changeEl.classList.toggle("price-up", changePct >= 0);
    changeEl.classList.toggle("price-down", changePct < 0);
    document.getElementById("bnChangeAbs").textContent = `${changePct >= 0 ? "+" : ""}${formatNum(ticker.priceChange, priceDigits)} USDT`;
    document.getElementById("bnHighLow").textContent = `$${formatNum(ticker.highPrice, priceDigits)} / $${formatNum(ticker.lowPrice, priceDigits)}`;
    document.getElementById("bnQuoteVol").textContent = `$${Math.round(Number(ticker.quoteVolume)).toLocaleString("ko-KR")}`;
    document.getElementById("bnBaseVol").textContent = `${formatNum(ticker.volume, 2)} ${symbol.replace("USDT", "")}`;

    const asks = (depth.asks || []).slice(0, 8).reverse();
    document.getElementById("bnAsksBody").innerHTML = asks
      .map(
        ([p, q]) => `<tr><td class="price-down">${escapeHtml(formatNum(p, priceDigits))}</td><td>${escapeHtml(formatNum(q, 4))}</td></tr>`
      )
      .join("");

    const bids = (depth.bids || []).slice(0, 8);
    document.getElementById("bnBidsBody").innerHTML = bids
      .map(
        ([p, q]) => `<tr><td class="price-up">${escapeHtml(formatNum(p, priceDigits))}</td><td>${escapeHtml(formatNum(q, 4))}</td></tr>`
      )
      .join("");

    document.getElementById("bnTradesBody").innerHTML = (trades || [])
      .slice()
      .reverse()
      .map((t) => {
        const time = new Date(t.time).toLocaleTimeString("ko-KR", { hour12: false });
        const side = t.isBuyerMaker ? "매도" : "매수";
        const cls = t.isBuyerMaker ? "price-down" : "price-up";
        return `<tr><td>${escapeHtml(time)}</td><td class="${cls}">${escapeHtml(formatNum(t.price, priceDigits))}</td><td>${escapeHtml(formatNum(t.qty, 4))}</td><td class="${cls}">${escapeHtml(side)}</td></tr>`;
      })
      .join("");

    const now = new Date().toLocaleTimeString("ko-KR", { hour12: false });
    statusEl.textContent = `마지막 갱신: ${now} (공개 REST GET)`;
  } catch (err) {
    statusEl.textContent = "연결 실패";
    errorEl.hidden = false;
    errorEl.textContent = `Binance 공개 API 조회에 실패했습니다 (${err.message}). 네트워크·방화벽·CORS 환경에 따라 브라우저 직접 호출이 제한될 수 있습니다.`;
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
  document.getElementById("themeLabel").textContent = theme === "dark" ? "라이트 모드" : "다크 모드";
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem("devninja-dashboard-theme"); } catch (_) {}
  const preferred =
    saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(preferred);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    try { localStorage.setItem("devninja-dashboard-theme", next); } catch (_) {}
    applyTheme(next);
  });
}

function initEvents() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderRepos();
  });

  document.querySelectorAll("#licenseFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.license = btn.dataset.license;
      renderCatalog();
    });
  });

  document.querySelectorAll("#tierFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tier = btn.dataset.tier;
      renderCatalog();
    });
  });

  document.getElementById("clearLangBtn").addEventListener("click", () => {
    state.language = "all";
    renderCatalog();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderRepos();
  });

  document.getElementById("viewCardBtn").addEventListener("click", () => {
    state.view = "card";
    renderCatalog();
  });

  document.getElementById("viewTableBtn").addEventListener("click", () => {
    state.view = "table";
    renderCatalog();
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    state.search = "";
    state.license = "all";
    state.tier = "all";
    state.language = "all";
    searchInput.value = "";
    renderCatalog();
  });

  document.getElementById("toggleItrixFrameBtn").addEventListener("click", () => {
    const shell = document.getElementById("itrixFrameShell");
    const frame = document.getElementById("itrixFrame");
    const btn = document.getElementById("toggleItrixFrameBtn");
    const willShow = shell.hidden;
    shell.hidden = !willShow;
    if (willShow && !frame.src) {
      frame.src = frame.dataset.src;
    }
    btn.textContent = willShow ? "iframe 숨기기" : "iframe 시도 보기";
  });

  document.getElementById("binanceSymbol").addEventListener("change", loadBinanceData);
  document.getElementById("binanceRefreshBtn").addEventListener("click", loadBinanceData);
  document.getElementById("binanceAutoRefresh").addEventListener("change", (e) => {
    if (binanceTimer) {
      clearInterval(binanceTimer);
      binanceTimer = null;
    }
    if (e.target.checked) {
      loadBinanceData();
      binanceTimer = setInterval(loadBinanceData, 10000);
    }
  });
}

renderSummaryStats();
renderGuides();
initTheme();
initEvents();
renderCatalog();
