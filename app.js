// ===== TOEIC学習アプリ ロジック =====

// ---- ストレージ ----
const STORAGE_KEYS = {
  settings: "toeic_settings",
  vocab: "toeic_vocab_progress",
  grammarStats: "toeic_grammar_stats",
  history: "toeic_history",
  syncUrl: "toeic_sync_url",
  lastModified: "toeic_last_modified",
  wrongQs: "toeic_wrong_questions"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  if (!sync.applyingRemote) sync.markDirty();
}

let settings = loadJSON(STORAGE_KEYS.settings, { targetScore: 730, examDate: "" });
let vocabProgress = loadJSON(STORAGE_KEYS.vocab, {}); // { id: {box, next} }
let grammarStats = loadJSON(STORAGE_KEYS.grammarStats, {}); // { category: {correct,total} }
let history = loadJSON(STORAGE_KEYS.history, []); // [{date, type, correct, total}]
// 間違えた問題の記録: { "grammar:12": {section, qid, misses, lastMiss}, ... }
let wrongQs = loadJSON(STORAGE_KEYS.wrongQs, {});

// 出題結果を記録する。正解したら復習リストから外す
function recordAnswer(section, qid, isCorrect) {
  const key = section + ":" + qid;
  if (isCorrect) {
    if (wrongQs[key]) {
      delete wrongQs[key];
      saveJSON(STORAGE_KEYS.wrongQs, wrongQs);
    }
    return;
  }
  const rec = wrongQs[key] || { section, qid, misses: 0 };
  rec.misses++;
  rec.lastMiss = Date.now();
  wrongQs[key] = rec;
  saveJSON(STORAGE_KEYS.wrongQs, wrongQs);
}

// 復習対象の問題を実データとして取り出す
function getWrongQuestions(section) {
  const out = [];
  Object.values(wrongQs).forEach(rec => {
    if (section && rec.section !== section) return;
    if (rec.section === "grammar") {
      const q = GRAMMAR_QUESTIONS.find(x => x.id === rec.qid);
      if (q) out.push({ ...q, _section: "grammar", _misses: rec.misses });
    } else if (rec.section === "reading" || rec.section === "listening") {
      const src = rec.section === "reading" ? READING_PASSAGES : LISTENING_SCRIPTS;
      const [pid, qi] = String(rec.qid).split("-").map(Number);
      const parent = src.find(p => p.id === pid);
      const q = parent && parent.questions[qi];
      if (q) out.push({ ...q, sentence: q.q, _section: rec.section, _parent: parent, _misses: rec.misses });
    }
  });
  return out.sort((a, b) => b._misses - a._misses);
}

// ---- クラウド同期 (Google Apps Script) ----
const sync = {
  url: localStorage.getItem(STORAGE_KEYS.syncUrl) || "",
  lastModified: parseInt(localStorage.getItem(STORAGE_KEYS.lastModified) || "0", 10),
  applyingRemote: false,
  pushTimer: null,
  status: "",

  setStatus(msg) {
    this.status = msg;
    const el = document.getElementById("sync-status");
    if (el) el.textContent = msg;
  },

  setUrl(url) {
    this.url = url.trim();
    localStorage.setItem(STORAGE_KEYS.syncUrl, this.url);
  },

  markDirty() {
    this.lastModified = Date.now();
    localStorage.setItem(STORAGE_KEYS.lastModified, String(this.lastModified));
    if (!this.url) return;
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.push(), 3000);
  },

  collectState() {
    return {
      ts: this.lastModified,
      settings,
      vocab: vocabProgress,
      grammarStats,
      history,
      wrongQs
    };
  },

  applyState(remote) {
    this.applyingRemote = true;
    try {
      settings = remote.settings || settings;
      vocabProgress = remote.vocab || {};
      grammarStats = remote.grammarStats || {};
      history = remote.history || [];
      wrongQs = remote.wrongQs || {};
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
      localStorage.setItem(STORAGE_KEYS.vocab, JSON.stringify(vocabProgress));
      localStorage.setItem(STORAGE_KEYS.grammarStats, JSON.stringify(grammarStats));
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
      localStorage.setItem(STORAGE_KEYS.wrongQs, JSON.stringify(wrongQs));
      this.lastModified = remote.ts || Date.now();
      localStorage.setItem(STORAGE_KEYS.lastModified, String(this.lastModified));
    } finally {
      this.applyingRemote = false;
    }
  },

  async push() {
    if (!this.url) return;
    this.setStatus("保存中...");
    try {
      const res = await fetch(this.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(this.collectState())
      });
      const data = await res.json();
      if (data && data.ts && data.ts > this.lastModified) {
        // リモートの方が新しかった場合は取り込む
        this.applyState(data);
        renderDashboard();
      }
      this.setStatus("同期済み (" + new Date().toLocaleTimeString("ja-JP") + ")");
    } catch (e) {
      this.setStatus("同期エラー: 通信できなかったよ。URLとネット接続を確認してね。");
    }
  },

  async pull() {
    if (!this.url) return;
    this.setStatus("読み込み中...");
    try {
      const res = await fetch(this.url);
      const remote = await res.json();
      if (remote && remote.ts && remote.ts > this.lastModified) {
        this.applyState(remote);
        document.getElementById("input-target-score").value = settings.targetScore;
        document.getElementById("input-exam-date").value = settings.examDate;
        renderDashboard();
        this.setStatus("同期済み: 他の端末の進捗を取り込んだよ (" + new Date().toLocaleTimeString("ja-JP") + ")");
      } else if (remote && this.lastModified > (remote.ts || 0)) {
        await this.push();
      } else {
        this.setStatus("同期済み (" + new Date().toLocaleTimeString("ja-JP") + ")");
      }
    } catch (e) {
      this.setStatus("同期エラー: 通信できなかったよ。URLとネット接続を確認してね。");
    }
  }
};

// 日付を YYYY-MM-DD にする (toISOStringはUTC変換で日付がずれるため使わない)
function localISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function todayISO() {
  return localISO(new Date());
}
function addHistory(type, correct, total) {
  history.push({ date: todayISO(), type, correct, total, ts: Date.now() });
  saveJSON(STORAGE_KEYS.history, history);
}

// 指定タイプの学習を最後にやってから何日経ったか (未実施ならnull)
function daysSinceLast(type) {
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].type === type) {
      return Math.floor((new Date(todayISO()) - new Date(history[i].date)) / 86400000);
    }
  }
  return null;
}

// ---- 表示テーマ (ライト/ダーク) ----
const THEME_KEY = "toeic_theme";

function effectiveTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀ ライト表示" : "🌙 ダーク表示";
}

applyTheme(effectiveTheme());

// ---- ルーティング / ナビ ----
const views = ["dashboard", "vocab", "grammar", "reading", "listening", "mock", "review"];
function showView(name) {
  mockState.stopTimer(); // 画面を離れたら模試タイマーを止める
  views.forEach(v => {
    document.getElementById("view-" + v).classList.toggle("active", v === name);
    document.getElementById("nav-" + v).classList.toggle("active", v === name);
  });
  if (name === "dashboard") renderDashboard();
  if (name === "vocab") vocabState.init();
  if (name === "grammar") grammarState.showMenu();
  if (name === "reading") readingState.showList();
  if (name === "listening") listeningState.showList();
  if (name === "mock") mockState.showMenu();
  if (name === "review") reviewState.showMenu();
}

document.addEventListener("DOMContentLoaded", () => {
  views.forEach(v => {
    document.getElementById("nav-" + v).addEventListener("click", () => showView(v));
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = effectiveTheme() === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // 単語学習の設定
  document.getElementById("vocab-level").addEventListener("change", (e) => {
    localStorage.setItem("toeic_vocab_level", e.target.value);
    vocabState.init();
  });
  document.getElementById("vocab-new-limit").addEventListener("change", (e) => {
    localStorage.setItem("toeic_vocab_new_limit", e.target.value);
    vocabState.init();
  });
  document.getElementById("vocab-mode").addEventListener("change", (e) => {
    localStorage.setItem("toeic_vocab_mode", e.target.value);
    vocabState.init();
  });
  document.getElementById("vocab-reload").addEventListener("click", () => vocabState.init());
  document.getElementById("settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const score = parseInt(document.getElementById("input-target-score").value, 10) || 730;
    const date = document.getElementById("input-exam-date").value;
    settings = { targetScore: score, examDate: date };
    saveJSON(STORAGE_KEYS.settings, settings);
    renderDashboard();
  });
  document.getElementById("input-target-score").value = settings.targetScore;
  document.getElementById("input-exam-date").value = settings.examDate;

  // 同期設定
  document.getElementById("input-sync-url").value = sync.url;
  document.getElementById("sync-form").addEventListener("submit", (e) => {
    e.preventDefault();
    sync.setUrl(document.getElementById("input-sync-url").value);
    if (sync.url) {
      sync.pull();
    } else {
      sync.setStatus("同期はオフだよ(URL未設定)");
    }
  });
  document.getElementById("sync-now").addEventListener("click", () => {
    if (sync.url) sync.pull();
    else sync.setStatus("先に同期URLを設定してね");
  });

  // アプリ外トレーニングの記録
  const extButtons = {
    "ext-listening": "official-listening",
    "ext-reading": "official-reading",
    "ext-mock": "official-mock"
  };
  Object.keys(extButtons).forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
      addHistory(extButtons[id], 0, 0);
      renderDashboard();
    });
  });
  if (sync.url) {
    sync.pull();
  } else {
    sync.setStatus("同期はオフだよ(URL未設定)");
  }

  showView("dashboard");
});

// ---- ダッシュボード ----
function renderDashboard() {
  // D-day
  const ddayEl = document.getElementById("dday-value");
  if (settings.examDate) {
    const diff = Math.ceil((new Date(settings.examDate) - new Date(todayISO())) / 86400000);
    ddayEl.textContent = diff >= 0 ? `あと${diff}日` : "試験日を過ぎています";
  } else {
    ddayEl.textContent = "未設定";
  }
  document.getElementById("target-score-value").textContent = settings.targetScore + " PT";

  // vocab mastered
  const total = VOCAB.length;
  const mastered = Object.values(vocabProgress).filter(p => p.box >= 5).length;
  document.getElementById("vocab-mastered").textContent = `${mastered} / ${total}`;

  // grammar accuracy overall
  let gCorrect = 0, gTotal = 0;
  Object.values(grammarStats).forEach(s => { gCorrect += s.correct; gTotal += s.total; });
  document.getElementById("grammar-accuracy").textContent = gTotal > 0 ? Math.round((gCorrect / gTotal) * 100) + "%" : "―";

  // total sessions
  document.getElementById("session-count").textContent = history.length;

  // latest mock result
  const mocks = history.filter(h => h.type === "mock");
  const mockEl = document.getElementById("mock-latest");
  if (mockEl) {
    if (mocks.length > 0) {
      const last = mocks[mocks.length - 1];
      mockEl.textContent = last.correct + " / " + last.total;
    } else {
      mockEl.textContent = "―";
    }
  }

  // category bars
  const barsEl = document.getElementById("category-bars");
  barsEl.innerHTML = "";
  Object.keys(GRAMMAR_CATEGORIES).forEach(cat => {
    const s = grammarStats[cat] || { correct: 0, total: 0 };
    const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <div class="bar-label">${GRAMMAR_CATEGORIES[cat]}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="bar-pct">${s.total > 0 ? pct + "%" : "―"}</div>
    `;
    barsEl.appendChild(row);
  });

  // streak grid (last 30 days)
  const streakEl = document.getElementById("streak-grid");
  streakEl.innerHTML = "";
  const activeDates = new Set(history.map(h => h.date));
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = localISO(d);
    const cell = document.createElement("div");
    cell.className = "streak-cell" + (activeDates.has(iso) ? " active" : "");
    cell.title = iso;
    streakEl.appendChild(cell);
  }

  // 今日のミッション と 今週の達成率
  renderTodayMissions();
  renderWeeklyProgress();

  // 外部トレーニングの記録状況
  const extEl = document.getElementById("ext-status");
  if (extEl) {
    const fmt = (type, label) => {
      const d = daysSinceLast(type);
      if (d === null) return `${label}: 記録なし`;
      return `${label}: ${d === 0 ? "今日" : d + "日前"}`;
    };
    extEl.textContent = [
      fmt("official-listening", "公式リスニング"),
      fmt("official-reading", "公式リーディング"),
      fmt("official-mock", "本番模試")
    ].join(" / ");
  }

  // study plan
  document.getElementById("plan-text").textContent = generatePlan();
}

// ---- 週の学習目標 ----
// 「毎日やる」ものと「週に何回」で追うものに分ける。
// 週の区切りは月曜はじまり (日曜が最終日)。
const WEEKLY_GOALS = [
  { type: "reading", label: "リーディング", perWeek: 3, nav: "reading", unit: "回" },
  { type: "listening", label: "アプリのリスニング", perWeek: 3, nav: "listening", unit: "回" },
  { type: "official-listening", label: "公式リスニング", perWeek: 3, nav: null, unit: "回" },
  { type: "mock", label: "模試モード", perWeek: 1, nav: "mock", unit: "回" }
];

// 今週(月曜はじまり)の開始日を返す
function weekStartISO(baseISO) {
  const d = new Date((baseISO || todayISO()) + "T00:00:00");
  const dow = d.getDay(); // 0=日
  const back = dow === 0 ? 6 : dow - 1; // 月曜まで戻す日数
  d.setDate(d.getDate() - back);
  return localISO(d);
}

// 今週そのタイプを何回やったか
function countThisWeek(type) {
  const start = weekStartISO();
  return history.filter(h => h.type === type && h.date >= start).length;
}

// 週の残り日数 (今日を含む)
function daysLeftInWeek() {
  const dow = new Date(todayISO() + "T00:00:00").getDay();
  return dow === 0 ? 1 : 8 - dow;
}

// ---- 今日のミッション ----
// 毎日の基本メニュー + 週の目標のうちまだ足りていないもの
function renderTodayMissions() {
  const listEl = document.getElementById("mission-list");
  const noteEl = document.getElementById("mission-note");
  if (!listEl) return;

  const today = todayISO();
  const doneToday = (type) => history.some(h => h.date === today && h.type === type);
  const examSoon = settings.examDate &&
    Math.ceil((new Date(settings.examDate) - new Date(today)) / 86400000) <= 14;

  // 毎日の基本メニュー
  const missions = [
    { label: "単語カードを1セッション (20枚目安)", type: "vocab", nav: "vocab", daily: true },
    { label: "文法・語彙を10問", type: "grammar", nav: "grammar", daily: true }
  ];

  // 復習リストが溜まっていたら最優先ミッションにする
  const wrongCount = Object.keys(wrongQs).length;
  if (wrongCount >= 5) {
    missions.push({ label: `間違えた問題を復習 (${wrongCount}問たまってる)`, type: "review", nav: "review", daily: true });
  }

  // 週の目標のうち、まだ達成していないものを今日の候補として出す
  const left = daysLeftInWeek();
  WEEKLY_GOALS.forEach(g => {
    const done = countThisWeek(g.type);
    const remain = g.perWeek - done;
    if (remain <= 0) return;
    // 残り日数に対して余裕がないものは「今日やるべき」と強調する
    const urgent = remain >= left;
    missions.push({
      label: `${g.label} (今週 ${done}/${g.perWeek}${urgent ? " ・今日中に!" : ""})`,
      type: g.type,
      nav: g.nav,
      weekly: true,
      urgent
    });
  });

  // 本番模試は2週間に1回のペースで案内する
  if (settings.targetScore >= 700) {
    const dMock = daysSinceLast("official-mock");
    if (dMock === null || dMock >= 14) {
      missions.push({ label: "公式問題集で本番模試 (2時間通し)", type: "official-mock", nav: null, urgent: true });
    }
  }

  listEl.innerHTML = "";
  let doneCount = 0;
  missions.forEach(m => {
    const done = doneToday(m.type);
    if (done) doneCount++;
    const li = document.createElement("li");
    li.className = "mission-item" + (done ? " done" : "") + (!done && m.urgent ? " urgent" : "");
    li.innerHTML = `<span class="mission-check">${done ? "✓" : "○"}</span><span>${m.label}</span>`;
    if (!done && m.nav) {
      li.classList.add("clickable");
      li.addEventListener("click", () => showView(m.nav));
    }
    listEl.appendChild(li);
  });

  const remaining = missions.length - doneCount;
  if (remaining === 0) {
    noteEl.textContent = "今日の分は全部おしまい!おつかれさま。";
  } else if (examSoon) {
    noteEl.textContent = `残り ${remaining} 個。試験直前期だから、新しいことより「間違えた問題の復習」を優先してね。`;
  } else {
    noteEl.textContent = `残り ${remaining} 個。週の目標は日曜までに達成すればOKだから、今日できなくても大丈夫。項目をタップするとその画面に飛べるよ。`;
  }
}

// ---- 今週の達成率 ----
function renderWeeklyProgress() {
  const el = document.getElementById("weekly-list");
  const noteEl = document.getElementById("weekly-note");
  if (!el) return;

  const left = daysLeftInWeek();
  el.innerHTML = "";
  let achieved = 0;
  WEEKLY_GOALS.forEach(g => {
    const done = countThisWeek(g.type);
    const pct = Math.min(100, Math.round((done / g.perWeek) * 100));
    if (done >= g.perWeek) achieved++;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <div class="bar-label">${g.label}</div>
      <div class="bar-track"><div class="bar-fill${done >= g.perWeek ? " complete" : ""}" style="width:${pct}%"></div></div>
      <div class="bar-pct">${done}/${g.perWeek}</div>
    `;
    el.appendChild(row);
  });

  const start = weekStartISO();
  const label = start.slice(5).replace("-", "/");
  if (achieved === WEEKLY_GOALS.length) {
    noteEl.textContent = `${label}の週: 目標をすべて達成!すごいっ。`;
  } else {
    noteEl.textContent = `${label}からの週 ・ 日曜まであと${left}日。1日サボっても週内で取り返せばOKだよ。`;
  }
}

function generatePlan() {
  const total = VOCAB.length;
  const mastered = Object.values(vocabProgress).filter(p => p.box >= 5).length;
  const remainingWords = total - mastered;

  if (!settings.examDate) {
    return "試験日を設定すると、残り日数に応じた学習プランをここに表示するよ。\nまずは上のフォームから目標スコアと試験日を入力してね。";
  }
  const days = Math.max(1, Math.ceil((new Date(settings.examDate) - new Date(todayISO())) / 86400000));

  const wordsPerDay = Math.max(3, Math.ceil(remainingWords / Math.max(1, days)));
  let plan = `試験まで残り${days}日。目標スコア${settings.targetScore}点に向けたおすすめプランだよ。\n\n`;
  plan += `・単語: 1日${wordsPerDay}語を目安に復習/新規学習(残り${remainingWords}語)\n`;
  plan += `・文法/語彙(Part5): 1日5〜10問を目安に解く\n`;
  WEEKLY_GOALS.forEach(g => {
    plan += `・${g.label}: 週${g.perWeek}${g.unit}\n`;
  });
  plan += `\n`;
  if (days <= 14) {
    plan += "試験が近いから、新しい範囲を広げるより「間違えた問題の復習」を最優先にするといいよ。\n";
  } else if (days <= 45) {
    plan += "中期戦だね。毎日コツコツ続けて、週末に苦手カテゴリーをまとめて復習するのがおすすめ。\n";
  } else {
    plan += "まだ時間があるから、まずは単語と文法の基礎を固めていこう。\n";
  }

  // ---- アプリ外トレーニングへの誘導 ----
  const nudges = [];
  const dListen = daysSinceLast("official-listening");
  const dMock = daysSinceLast("official-mock");
  const highTarget = settings.targetScore >= 700;

  if (highTarget) {
    if (dMock === null) {
      nudges.push("⚠ 2時間通しの本番模試の記録がまだないよ。公式問題集を時間を計って1回分解くのを予定に入れよう。本番の集中力配分はこれでしか身につかないんだ。");
    } else if (dMock >= 14 && days > 7) {
      nudges.push(`⚠ 最後の本番模試から${dMock}日経ってるよ。2週間に1回ペースを守るなら、そろそろ次の1回を。`);
    }
    if (dListen === null) {
      nudges.push("⚠ 公式問題集のリスニング練習の記録がまだないよ。本番は4カ国の発音で出題されるから、アプリの読み上げ音声だけだと不十分。公式音声を週3回聞こう。");
    } else if (dListen >= 4) {
      nudges.push(`⚠ 公式リスニングから${dListen}日空いてるよ。耳は空くとすぐ鈍るから、今日1パートだけでも聞こう。`);
    }
    // 週の目標に対して残り日数が足りていないものを警告する
    const left = daysLeftInWeek();
    WEEKLY_GOALS.forEach(g => {
      const remain = g.perWeek - countThisWeek(g.type);
      if (remain > 0 && remain >= left) {
        nudges.push(`⚠ ${g.label}が今週あと${remain}${g.unit}、残り${left}日。今日から毎日やらないと週の目標に届かないよ。`);
      }
    });
  }
  if (nudges.length > 0) {
    plan += "\n【アプリ外でやるべきこと】\n" + nudges.join("\n");
  } else if (highTarget) {
    plan += "\nアプリ外のトレーニングもいいペースで回せてるよ。この調子!";
  }
  return plan;
}

// ===================== 単語 (Leitner SRS) =====================
const INTERVALS_DAYS = [0, 1, 3, 7, 16, 35];

// 英語テキストを読み上げる (単語カード用)
function speakEnglish(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

const vocabState = {
  queue: [],
  current: null,
  flipped: false,
  sessionGood: 0,
  sessionTotal: 0,

  init() {
    const now = Date.now();
    const modeSel = document.getElementById("vocab-mode");
    const levelSel = document.getElementById("vocab-level");
    const limitSel = document.getElementById("vocab-new-limit");
    if (modeSel) modeSel.value = localStorage.getItem("toeic_vocab_mode") || "card";
    if (levelSel) levelSel.value = localStorage.getItem("toeic_vocab_level") || "all";
    if (limitSel) limitSel.value = localStorage.getItem("toeic_vocab_new_limit") || "20";
    this.mode = modeSel ? modeSel.value : "card";
    const level = levelSel ? levelSel.value : "all";
    const newLimit = limitSel ? parseInt(limitSel.value, 10) : 20;

    this.weakMode = level === "weak";
    if (this.weakMode) {
      // 苦手モード: 一度でも学習していて、まだ習得(box5)に届いていない単語だけを期日に関係なく集める
      const weak = VOCAB.filter(w => {
        const p = vocabProgress[w.id];
        return p && p.box < 5;
      });
      weak.sort((a, b) => (vocabProgress[a.id].box - vocabProgress[b.id].box)); // 苦手な順
      this.queue = weak;
    } else {
      const pool = level === "all" ? VOCAB : VOCAB.filter(w => w.level === parseInt(level, 10));
      const due = pool.filter(w => {
        const p = vocabProgress[w.id];
        return p && new Date(p.next).getTime() <= now;
      });
      const unseen = pool.filter(w => !vocabProgress[w.id]);
      this.queue = due.concat(unseen.slice(0, Math.max(0, newLimit - due.length)));
    }
    this.retryQueue = [];
    this.sessionGood = 0;
    this.sessionTotal = 0;
    this.next();
  },

  next() {
    this.flipped = false;
    // 本編を終えたら「もう一度」にした単語を最後にまとめて出し直す
    if (this.queue.length === 0 && this.retryQueue.length > 0) {
      this.queue = this.retryQueue;
      this.retryQueue = [];
      this.inRetry = true;
    }
    if (this.queue.length === 0) {
      this.renderEmpty();
      if (this.sessionTotal > 0) {
        addHistory("vocab", this.sessionGood, this.sessionTotal);
      }
      return;
    }
    this.current = this.queue.shift();
    this.answered = false;
    if (this.mode === "quiz") this.renderQuiz();
    else this.render();
  },

  // 意味 → 英単語の4択を作る (誤答は同レベル優先で選ぶ)
  buildChoices(w) {
    const sameLevel = VOCAB.filter(x => x.id !== w.id && x.level === w.level);
    const others = VOCAB.filter(x => x.id !== w.id && x.level !== w.level);
    const pool = sameLevel.length >= 3 ? sameLevel : sameLevel.concat(others);
    const picked = [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    for (const cand of shuffled) {
      if (picked.length >= 3) break;
      if (picked.some(x => x.word === cand.word)) continue;
      picked.push(cand);
    }
    return [w, ...picked].sort(() => Math.random() - 0.5);
  },

  renderQuiz() {
    const el = document.getElementById("vocab-content");
    const w = this.current;
    const remaining = this.queue.length + 1;
    const choices = this.buildChoices(w);
    this.quizChoices = choices;
    let html = `
      <div class="flashcard-wrap">
        <div class="progress-text">残り ${remaining} 枚${this.inRetry ? " ・ 🔁 覚えきれなかった単語の復習中" : ""}</div>
        <div class="vocab-quiz-prompt">
          <div class="vocab-quiz-meaning">${w.meaning}</div>
          <div class="pos">${w.pos}</div>
        </div>
        <div class="choice-list vocab-quiz-choices">`;
    choices.forEach((c, i) => {
      html += `<button class="choice-btn" data-idx="${i}">${c.word}</button>`;
    });
    html += `</div>
        <div class="explanation-box" id="vocab-quiz-explanation"></div>
      </div>`;
    el.innerHTML = html;
    el.querySelectorAll(".choice-btn").forEach(btn => {
      btn.addEventListener("click", () => this.selectQuiz(parseInt(btn.dataset.idx, 10)));
    });
  },

  selectQuiz(i) {
    if (this.answered) return;
    this.answered = true;
    const w = this.current;
    const picked = this.quizChoices[i];
    const isCorrect = picked.id === w.id;
    const el = document.getElementById("vocab-content");
    el.querySelectorAll(".choice-btn").forEach((btn, bi) => {
      btn.disabled = true;
      if (this.quizChoices[bi].id === w.id) btn.classList.add("correct");
      else if (bi === i) btn.classList.add("incorrect");
    });
    const exp = document.getElementById("vocab-quiz-explanation");
    exp.innerHTML = `<strong>${w.word}</strong> (${w.pos}) ${w.meaning}<br>${w.example}<br><span class="example-ja">${w.exampleJa}</span>`;
    exp.classList.add("show");
    speakEnglish(w.word);
    // 正解なら「普通」、不正解なら「もう一度」と同じ扱いで記録する
    setTimeout(() => this.rate(isCorrect ? "good" : "again"), isCorrect ? 900 : 2600);
  },

  rate(rating) {
    const w = this.current;
    let p = vocabProgress[w.id] || { box: 0 };
    if (rating === "again") {
      p.box = 0;
      p.next = new Date(Date.now() + 10 * 60 * 1000).toISOString();
      if (!this.retryQueue.some(x => x.id === w.id)) this.retryQueue.push(w);
    } else if (rating === "good") {
      p.box = Math.min(5, p.box + 1);
      p.next = new Date(Date.now() + INTERVALS_DAYS[p.box] * 86400000).toISOString();
      this.sessionGood++;
    } else if (rating === "easy") {
      p.box = Math.min(5, p.box + 2);
      p.next = new Date(Date.now() + Math.round(INTERVALS_DAYS[p.box] * 1.3) * 86400000).toISOString();
      this.sessionGood++;
    }
    vocabProgress[w.id] = p;
    saveJSON(STORAGE_KEYS.vocab, vocabProgress);
    this.sessionTotal++;
    this.next();
  },

  flip() {
    this.flipped = !this.flipped;
    this.render();
  },

  render() {
    const el = document.getElementById("vocab-content");
    const w = this.current;
    const remaining = this.queue.length + 1;
    if (!this.flipped) {
      el.innerHTML = `
        <div class="flashcard-wrap">
          <div class="progress-text">残り ${remaining} 枚${this.inRetry ? " ・ 🔁 覚えきれなかった単語の復習中" : ""}</div>
          <div class="flashcard" id="flip-card">
            <div class="word">${w.word} <button class="speak-btn" id="speak-word" type="button" aria-label="発音を聞く">🔊</button></div>
            <div class="pos">${w.pos}</div>
            <div class="hint">クリックして意味を表示</div>
          </div>
        </div>
      `;
      document.getElementById("flip-card").addEventListener("click", () => this.flip());
      document.getElementById("speak-word").addEventListener("click", (e) => {
        e.stopPropagation(); // カードがめくれないようにする
        speakEnglish(w.word);
      });
    } else {
      el.innerHTML = `
        <div class="flashcard-wrap">
          <div class="progress-text">残り ${remaining} 枚${this.inRetry ? " ・ 🔁 覚えきれなかった単語の復習中" : ""}</div>
          <div class="flashcard" id="flip-card">
            <div class="word">${w.word} <button class="speak-btn" id="speak-word" type="button" aria-label="発音を聞く">🔊</button></div>
            <div class="meaning">${w.meaning}</div>
            <div class="example">${w.example} <button class="speak-btn small" id="speak-example" type="button" aria-label="例文を聞く">🔊</button></div>
            <div class="example-ja">${w.exampleJa}</div>
          </div>
          <div class="rate-buttons">
            <button class="rate-again" id="rate-again">もう一度</button>
            <button class="rate-good" id="rate-good">普通</button>
            <button class="rate-easy" id="rate-easy">簡単</button>
          </div>
        </div>
      `;
      document.getElementById("rate-again").addEventListener("click", () => this.rate("again"));
      document.getElementById("rate-good").addEventListener("click", () => this.rate("good"));
      document.getElementById("rate-easy").addEventListener("click", () => this.rate("easy"));
      document.getElementById("speak-word").addEventListener("click", (e) => {
        e.stopPropagation();
        speakEnglish(w.word);
      });
      document.getElementById("speak-example").addEventListener("click", (e) => {
        e.stopPropagation();
        speakEnglish(w.example);
      });
      speakEnglish(w.word); // めくった瞬間に発音を自動再生
    }
  },

  renderEmpty() {
    const el = document.getElementById("vocab-content");
    this.inRetry = false;
    let msg;
    if (this.sessionTotal > 0) {
      msg = `このセッションはおしまい!${this.sessionTotal}枚復習して、${this.sessionGood}枚を「普通」以上で回答したよ。`;
    } else if (this.weakMode) {
      msg = "苦手な単語はいま1つもないよ。まずは「すべて」やレベル別で新しい単語を学習してね。";
    } else {
      msg = "今復習すべき単語はないよ。「苦手のみ」に切り替えると、覚えきれてない単語をまとめて復習できるよ。";
    }
    el.innerHTML = `<div class="empty-msg">${msg}<br><br><button class="btn" id="vocab-restart">もう一度読み込む</button></div>`;
    document.getElementById("vocab-restart").addEventListener("click", () => this.init());
  }
};

// ===================== AIに質問する =====================
// 問題の内容から質問文を組み立て、コピーしてAIサービスを開く
const AI_SERVICES = [
  { id: "chatgpt", label: "ChatGPT", url: "https://chatgpt.com/" },
  { id: "claude", label: "Claude", url: "https://claude.ai/new" },
  { id: "gemini", label: "Gemini", url: "https://gemini.google.com/app" }
];

function buildAIPrompt(q, pickedIdx, passage) {
  const letters = ["A", "B", "C", "D"];
  let p = "TOEICの問題でわからないところがあります。日本語で詳しく解説してください。\n\n";
  if (passage) p += "【本文】\n" + passage + "\n\n";
  p += "【問題】\n" + (q.sentence || q.q) + "\n\n【選択肢】\n";
  q.choices.forEach((c, i) => { p += `(${letters[i]}) ${c}\n`; });
  p += `\n【正解】(${letters[q.answer]}) ${q.choices[q.answer]}\n`;
  if (pickedIdx !== null && pickedIdx !== undefined && pickedIdx !== q.answer) {
    p += `【私が選んだ答え】(${letters[pickedIdx]}) ${q.choices[pickedIdx]}\n`;
  }
  p += "\n知りたいこと:\n";
  p += "1. なぜこの正解になるのか、文中のどこが手がかりかを含めて説明してください。\n";
  if (pickedIdx !== null && pickedIdx !== undefined && pickedIdx !== q.answer) {
    p += "2. 私が選んだ答えがなぜ間違いなのか教えてください。\n";
  } else {
    p += "2. 他の選択肢がなぜ間違いなのか教えてください。\n";
  }
  p += "3. 本番で同じような問題に出会ったときの見分け方のコツを教えてください。";
  return p;
}

// 解説の下に表示するAI質問UIのHTML
function aiAskHtml(idSuffix) {
  return `
    <div class="ai-ask" id="ai-ask-${idSuffix}">
      <button type="button" class="ai-ask-toggle" data-suffix="${idSuffix}">🤖 AIに詳しく聞く</button>
      <div class="ai-ask-panel" id="ai-ask-panel-${idSuffix}" hidden>
        <p class="ai-ask-note">質問文をコピーしてからAIを開いて、貼り付け(Ctrl+V)で送信してね。</p>
        <div class="ai-ask-buttons">
          <button type="button" class="btn secondary ai-copy" data-suffix="${idSuffix}">質問文をコピー</button>
          ${AI_SERVICES.map(s => `<a class="btn secondary ai-open" href="${s.url}" target="_blank" rel="noopener">${s.label}を開く</a>`).join("")}
        </div>
        <textarea class="ai-ask-text" id="ai-ask-text-${idSuffix}" readonly rows="6"></textarea>
      </div>
    </div>`;
}

// AI質問UIのイベントを配線する
function wireAIAsk(rootEl, idSuffix, getPrompt) {
  const toggle = rootEl.querySelector(`.ai-ask-toggle[data-suffix="${idSuffix}"]`);
  if (!toggle) return;
  const panel = rootEl.querySelector(`#ai-ask-panel-${idSuffix}`);
  const textarea = rootEl.querySelector(`#ai-ask-text-${idSuffix}`);
  toggle.addEventListener("click", () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    if (opening) {
      textarea.value = getPrompt();
      toggle.textContent = "🤖 閉じる";
    } else {
      toggle.textContent = "🤖 AIに詳しく聞く";
    }
  });
  const copyBtn = rootEl.querySelector(`.ai-copy[data-suffix="${idSuffix}"]`);
  copyBtn.addEventListener("click", async () => {
    const text = textarea.value || getPrompt();
    textarea.value = text;
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (e) {
      textarea.select();
      try { copied = document.execCommand("copy"); } catch (e2) { copied = false; }
    }
    copyBtn.textContent = copied ? "コピーしたよ!" : "下の文をコピーしてね";
    setTimeout(() => { copyBtn.textContent = "質問文をコピー"; }, 2200);
  });
}

// ===================== 汎用クイズエンジン (文法/リーディング/リスニング共通) =====================
function createQuizRunner(containerId, options) {
  // options: { questions, onFinish(correct,total), passageHtml (optional, per-question or fixed) }
  return {
    questions: options.questions,
    idx: 0,
    correct: 0,
    answered: false,

    start() {
      this.idx = 0;
      this.correct = 0;
      this.render();
    },

    render() {
      const el = document.getElementById(containerId);
      if (this.idx >= this.questions.length) {
        el.innerHTML = `
          <div class="result-summary">
            <div class="score">${this.correct} / ${this.questions.length}</div>
            <div class="progress-text">正解しました</div>
          </div>
        `;
        if (options.onFinish) options.onFinish(this.correct, this.questions.length);
        return;
      }
      const q = this.questions[this.idx];
      this.answered = false;
      let html = "";
      if (options.renderExtra) html += options.renderExtra(q);
      html += `<div class="quiz-question">${q.sentence || q.q}</div>`;
      html += `<div class="choice-list">`;
      q.choices.forEach((c, i) => {
        html += `<button class="choice-btn" data-idx="${i}">${c}</button>`;
      });
      html += `</div>`;
      html += `<div class="explanation-box" id="qr-explanation">${q.explanation || ""}</div>`;
      html += `<div id="qr-ai-slot" hidden>${aiAskHtml(containerId)}</div>`;
      html += `<div class="quiz-footer">
        <div class="progress-text">問題 ${this.idx + 1} / ${this.questions.length}</div>
        <button class="btn secondary" id="qr-next" style="display:none">次へ</button>
      </div>`;
      el.innerHTML = html;

      el.querySelectorAll(".choice-btn").forEach(btn => {
        btn.addEventListener("click", () => this.select(parseInt(btn.dataset.idx, 10)));
      });
      const nextBtn = el.querySelector("#qr-next");
      nextBtn.addEventListener("click", () => { this.idx++; this.render(); });
      wireAIAsk(el, containerId, () => buildAIPrompt(q, this.picked, options.getPassage ? options.getPassage(q) : null));
    },

    select(i) {
      if (this.answered) return;
      this.answered = true;
      this.picked = i;
      const q = this.questions[this.idx];
      const isCorrect = i === q.answer;
      if (isCorrect) this.correct++;
      const el = document.getElementById(containerId);
      el.querySelectorAll(".choice-btn").forEach((btn, bi) => {
        btn.disabled = true;
        if (bi === q.answer) btn.classList.add("correct");
        else if (bi === i) btn.classList.add("incorrect");
      });
      el.querySelector("#qr-explanation").classList.add("show");
      el.querySelector("#qr-ai-slot").hidden = false;
      el.querySelector("#qr-next").style.display = "inline-block";
      if (options.onAnswer) options.onAnswer(q, isCorrect);
    }
  };
}

// ===================== 文法 (Part5) =====================
const grammarState = {
  runner: null,

  showMenu() {
    const el = document.getElementById("view-grammar");
    el.innerHTML = `
      <div class="card">
        <h2>文法・語彙問題 (Part 5形式)</h2>
        <p class="progress-text">出題数を選んで開始してね。</p>
        <div class="form-row">
          <button class="btn" id="gq-10">10問セット</button>
          <button class="btn secondary" id="gq-all">全${GRAMMAR_QUESTIONS.length}問</button>
        </div>
      </div>
      <div class="card" id="grammar-quiz-card" style="display:none">
        <div id="grammar-quiz-area"></div>
      </div>
    `;
    document.getElementById("gq-10").addEventListener("click", () => this.start(10));
    document.getElementById("gq-all").addEventListener("click", () => this.start(GRAMMAR_QUESTIONS.length));
  },

  start(count) {
    const shuffled = [...GRAMMAR_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, count);
    document.getElementById("grammar-quiz-card").style.display = "block";
    this.runner = createQuizRunner("grammar-quiz-area", {
      questions: shuffled,
      onAnswer: (q, isCorrect) => {
        const s = grammarStats[q.category] || { correct: 0, total: 0 };
        s.total++;
        if (isCorrect) s.correct++;
        grammarStats[q.category] = s;
        saveJSON(STORAGE_KEYS.grammarStats, grammarStats);
        recordAnswer("grammar", q.id, isCorrect);
      },
      onFinish: (correct, total) => {
        addHistory("grammar", correct, total);
      }
    });
    this.runner.start();
  }
};

// ===================== リーディング =====================
const readingState = {
  runner: null,

  showList() {
    const el = document.getElementById("view-reading");
    let html = `<div class="card"><h2>リーディング</h2><div class="passage-list">`;
    READING_PASSAGES.forEach(p => {
      html += `<div class="list-item" data-id="${p.id}">
        <div class="title">${p.title}</div>
        <div class="meta">設問 ${p.questions.length}問</div>
      </div>`;
    });
    html += `</div></div><div class="card" id="reading-quiz-card" style="display:none"><div id="reading-quiz-area"></div></div>`;
    el.innerHTML = html;
    el.querySelectorAll(".list-item").forEach(item => {
      item.addEventListener("click", () => this.start(parseInt(item.dataset.id, 10)));
    });
  },

  start(id) {
    const passage = READING_PASSAGES.find(p => p.id === id);
    const questions = passage.questions.map((q, i) => ({ ...q, _qid: id + "-" + i }));
    document.getElementById("reading-quiz-card").style.display = "block";
    this.runner = createQuizRunner("reading-quiz-area", {
      questions,
      renderExtra: () => `<div class="quiz-passage">${passage.text}</div>`,
      getPassage: () => passage.text,
      onAnswer: (q, isCorrect) => recordAnswer("reading", q._qid, isCorrect),
      onFinish: (correct, total) => addHistory("reading", correct, total)
    });
    this.runner.start();
  }
};

// ===================== リスニング (speechSynthesis) =====================
const listeningState = {
  runner: null,
  currentScript: null,

  showList() {
    const el = document.getElementById("view-listening");
    let html = `<div class="card"><h2>リスニング</h2><p class="progress-text">ブラウザの音声読み上げ機能を使って英語スクリプトを再生するよ。</p><div class="listen-list">`;
    LISTENING_SCRIPTS.forEach(s => {
      html += `<div class="list-item" data-id="${s.id}">
        <div class="title">${s.title}</div>
        <div class="meta">設問 ${s.questions.length}問</div>
      </div>`;
    });
    html += `</div></div><div class="card" id="listening-quiz-card" style="display:none"><div id="listening-quiz-area"></div></div>`;
    el.innerHTML = html;
    el.querySelectorAll(".list-item").forEach(item => {
      item.addEventListener("click", () => this.start(parseInt(item.dataset.id, 10)));
    });
  },

  start(id) {
    const script = LISTENING_SCRIPTS.find(s => s.id === id);
    this.currentScript = script;
    document.getElementById("listening-quiz-card").style.display = "block";
    const area = document.getElementById("listening-quiz-area");
    area.innerHTML = `
      <div class="speak-controls">
        <button class="btn" id="lq-play">▶ 音声を再生</button>
        <button class="btn secondary" id="lq-toggle-script">スクリプトを表示</button>
        <span class="status" id="lq-status"></span>
      </div>
      <div class="quiz-passage" id="lq-script" style="display:none">${script.script}</div>
      <div id="lq-quiz-inner"></div>
    `;
    document.getElementById("lq-play").addEventListener("click", () => this.play(script.script));
    document.getElementById("lq-toggle-script").addEventListener("click", () => {
      const s = document.getElementById("lq-script");
      s.style.display = s.style.display === "none" ? "block" : "none";
    });

    const questions = script.questions.map((q, i) => ({ ...q, _qid: id + "-" + i }));
    this.runner = createQuizRunner("lq-quiz-inner", {
      questions,
      getPassage: () => script.script,
      onAnswer: (q, isCorrect) => recordAnswer("listening", q._qid, isCorrect),
      onFinish: (correct, total) => addHistory("listening", correct, total)
    });
    this.runner.start();
  },

  play(text) {
    const status = document.getElementById("lq-status");
    if (!("speechSynthesis" in window)) {
      status.textContent = "このブラウザは音声読み上げに対応していないよ。「スクリプトを表示」で確認してね。";
      return;
    }
    window.speechSynthesis.cancel();

    // 会話スクリプト (M:/W: 行) は話者ごとにピッチを変えて交互に読み上げる
    const lines = text.split("\n").filter(l => l.trim() !== "");
    const isDialogue = lines.some(l => /^[MW]:\s/.test(l.trim()));
    const parts = isDialogue
      ? lines.map(l => {
          const m = l.trim().match(/^([MW]):\s*(.*)$/);
          return m ? { speaker: m[1], text: m[2] } : { speaker: null, text: l.trim() };
        })
      : [{ speaker: null, text }];

    status.textContent = "再生中...";
    let i = 0;
    const speakNext = () => {
      if (i >= parts.length) { status.textContent = "再生終了"; return; }
      const part = parts[i++];
      const utter = new SpeechSynthesisUtterance(part.text);
      utter.lang = "en-US";
      utter.rate = 0.95;
      if (part.speaker === "M") utter.pitch = 0.7;
      if (part.speaker === "W") utter.pitch = 1.25;
      utter.onend = speakNext;
      utter.onerror = () => { status.textContent = "再生エラー。「スクリプトを表示」で確認してね。"; };
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  }
};

// ===================== 復習モード (間違えた問題だけ) =====================
const SECTION_LABELS = { grammar: "文法・語彙", reading: "リーディング", listening: "リスニング" };

const reviewState = {
  runner: null,

  showMenu() {
    const el = document.getElementById("view-review");
    const counts = {
      grammar: getWrongQuestions("grammar").length,
      reading: getWrongQuestions("reading").length,
      listening: getWrongQuestions("listening").length
    };
    const total = counts.grammar + counts.reading + counts.listening;

    let html = `
      <div class="card">
        <h2>間違えた問題の復習</h2>`;
    if (total === 0) {
      html += `<p class="empty-msg">復習リストは空だよ。問題を間違えると自動でここに溜まって、正解できたらリストから消えるんだ。</p>`;
    } else {
      html += `
        <p class="progress-text">まだ正解できていない問題が <strong>${total}問</strong>。正解するとリストから自動で消えるよ。</p>
        <ul class="mission-list" style="margin-top:14px">
          <li class="mission-item"><span class="mission-check">${counts.grammar}</span><span>文法・語彙</span></li>
          <li class="mission-item"><span class="mission-check">${counts.reading}</span><span>リーディング</span></li>
          <li class="mission-item"><span class="mission-check">${counts.listening}</span><span>リスニング</span></li>
        </ul>
        <div class="form-row" style="margin-top:16px">
          <button class="btn" id="rv-all">全部まとめて復習 (${total}問)</button>`;
      Object.keys(counts).forEach(sec => {
        if (counts[sec] > 0) {
          html += `<button class="btn secondary" id="rv-${sec}">${SECTION_LABELS[sec]}だけ (${counts[sec]})</button>`;
        }
      });
      html += `</div>`;
    }
    html += `</div>
      <div class="card" id="review-quiz-card" style="display:none">
        <div id="review-quiz-area"></div>
      </div>`;
    el.innerHTML = html;

    if (total > 0) {
      document.getElementById("rv-all").addEventListener("click", () => this.start(null));
      Object.keys(counts).forEach(sec => {
        const btn = document.getElementById("rv-" + sec);
        if (btn) btn.addEventListener("click", () => this.start(sec));
      });
    }
  },

  start(section) {
    const questions = getWrongQuestions(section).sort(() => Math.random() - 0.5);
    if (questions.length === 0) { this.showMenu(); return; }
    document.getElementById("review-quiz-card").style.display = "block";
    this.runner = createQuizRunner("review-quiz-area", {
      questions,
      renderExtra: (q) => {
        let extra = `<div class="review-tag-row"><span class="tag">${SECTION_LABELS[q._section]}</span><span class="tag">${q._misses}回ミス</span></div>`;
        if (q._parent) {
          const body = q._section === "listening" ? q._parent.script : q._parent.text;
          extra += `<div class="quiz-passage">${body}</div>`;
        }
        return extra;
      },
      getPassage: (q) => q._parent ? (q._section === "listening" ? q._parent.script : q._parent.text) : null,
      onAnswer: (q, isCorrect) => {
        const qid = q._section === "grammar" ? q.id : q._qid;
        recordAnswer(q._section, qid, isCorrect);
        if (q._section === "grammar" && q.category) {
          const s = grammarStats[q.category] || { correct: 0, total: 0 };
          s.total++;
          if (isCorrect) s.correct++;
          grammarStats[q.category] = s;
          saveJSON(STORAGE_KEYS.grammarStats, grammarStats);
        }
      },
      onFinish: (correct, total) => {
        addHistory("review", correct, total);
        const area = document.getElementById("review-quiz-area");
        const left = getWrongQuestions(null).length;
        area.innerHTML += `
          <p class="progress-text" style="text-align:center; margin-top:12px">
            ${left === 0 ? "復習リストを全部クリアしたよ!おつかれさま。" : `残りの復習リストは ${left}問。`}
          </p>
          <div class="quiz-footer"><span></span><button class="btn" id="rv-back">復習メニューに戻る</button></div>`;
        document.getElementById("rv-back").addEventListener("click", () => this.showMenu());
      }
    });
    this.runner.start();
  }
};

// ===================== 模試モード (Part5 タイムアタック) =====================
const mockState = {
  qs: [],
  idx: 0,
  correct: 0,
  wrongList: [],
  timer: null,
  deadline: 0,
  running: false,

  showMenu() {
    this.stopTimer();
    this.running = false;
    const el = document.getElementById("view-mock");
    el.innerHTML = `
      <div class="card">
        <h2>模試モード (Part 5 タイムアタック)</h2>
        <p class="progress-text">本番と同じ緊張感で解くモード。解説は最後にまとめて表示されるよ。途中で他の画面に移ると中断されるから注意してね。</p>
        <div class="form-row">
          <button class="btn" id="mock-30">本番セット (30問・10分)</button>
          <button class="btn secondary" id="mock-15">ハーフ (15問・5分)</button>
        </div>
      </div>
      <div class="card" id="mock-quiz-card" style="display:none">
        <div id="mock-quiz-area"></div>
      </div>
    `;
    document.getElementById("mock-30").addEventListener("click", () => this.start(30, 600));
    document.getElementById("mock-15").addEventListener("click", () => this.start(15, 300));
  },

  start(count, seconds) {
    this.qs = [...GRAMMAR_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, count);
    this.idx = 0;
    this.correct = 0;
    this.wrongList = [];
    this.running = true;
    this.deadline = Date.now() + seconds * 1000;
    document.getElementById("mock-quiz-card").style.display = "block";
    this.stopTimer();
    this.timer = setInterval(() => this.tick(), 250);
    this.renderQ();
  },

  tick() {
    const remain = this.deadline - Date.now();
    if (remain <= 0) {
      this.finish(true);
      return;
    }
    const el = document.getElementById("mock-timer");
    if (el) {
      const s = Math.ceil(remain / 1000);
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      el.textContent = mm + ":" + ss;
      el.classList.toggle("mock-timer-warn", s <= 60);
    }
  },

  stopTimer() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  },

  renderQ() {
    if (this.idx >= this.qs.length) {
      this.finish(false);
      return;
    }
    const q = this.qs[this.idx];
    const el = document.getElementById("mock-quiz-area");
    let html = `
      <div class="mock-head">
        <span class="progress-text">問題 ${this.idx + 1} / ${this.qs.length}</span>
        <span class="mock-timer" id="mock-timer">--:--</span>
      </div>
      <div class="quiz-question">${q.sentence}</div>
      <div class="choice-list">`;
    q.choices.forEach((c, i) => {
      html += `<button class="choice-btn" data-idx="${i}">${c}</button>`;
    });
    html += `</div>`;
    el.innerHTML = html;
    el.querySelectorAll(".choice-btn").forEach(btn => {
      btn.addEventListener("click", () => this.select(parseInt(btn.dataset.idx, 10)));
    });
    this.tick();
  },

  select(i) {
    if (!this.running) return;
    const q = this.qs[this.idx];
    const isCorrect = i === q.answer;
    if (isCorrect) this.correct++;
    else this.wrongList.push({ q, picked: i });
    // カテゴリー別成績にも反映する
    const s = grammarStats[q.category] || { correct: 0, total: 0 };
    s.total++;
    if (isCorrect) s.correct++;
    grammarStats[q.category] = s;
    saveJSON(STORAGE_KEYS.grammarStats, grammarStats);
    recordAnswer("grammar", q.id, isCorrect);
    this.idx++;
    this.renderQ();
  },

  finish(timedOut) {
    this.stopTimer();
    if (!this.running) return;
    this.running = false;
    const answered = this.idx;
    const total = this.qs.length;
    // 時間切れで未回答だった問題も復習リストに載せる (成績には数えない)
    this.qs.slice(this.idx).forEach(q => this.wrongList.push({ q, picked: null }));
    addHistory("mock", this.correct, total);

    const pct = total > 0 ? Math.round((this.correct / total) * 100) : 0;
    const el = document.getElementById("mock-quiz-area");
    let html = `
      <div class="result-summary">
        <div class="score">${this.correct} / ${total}</div>
        <div class="progress-text">${timedOut ? "時間切れ!" : "完走!"} 正答率 ${pct}%(回答 ${answered}問)</div>
      </div>`;

    if (this.wrongList.length > 0) {
      html += `<h3 class="mock-review-title">間違えた問題の復習 (${this.wrongList.length}問)</h3>`;
      this.wrongList.forEach(({ q, picked }, i) => {
        html += `
          <div class="mock-review-item">
            <div class="quiz-question">${q.sentence}<span class="tag">${GRAMMAR_CATEGORIES[q.category] || q.category}</span></div>
            <p class="mock-review-answer">
              <span class="mock-wrong">あなたの回答: ${picked === null ? "(未回答)" : q.choices[picked]}</span><br>
              <span class="mock-right">正解: ${q.choices[q.answer]}</span>
            </p>
            <div class="explanation-box show">${q.explanation}</div>
            ${aiAskHtml("mock" + i)}
          </div>`;
      });
    } else if (answered > 0) {
      html += `<p class="progress-text" style="text-align:center">全問正解!すごいっ!</p>`;
    }

    html += `<div class="quiz-footer"><span></span><button class="btn" id="mock-retry">メニューに戻る</button></div>`;
    el.innerHTML = html;
    this.wrongList.forEach(({ q, picked }, i) => {
      wireAIAsk(el, "mock" + i, () => buildAIPrompt(q, picked, null));
    });
    document.getElementById("mock-retry").addEventListener("click", () => this.showMenu());
  }
};

