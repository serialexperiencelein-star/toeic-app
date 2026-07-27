// ===== TOEIC学習アプリ ロジック =====

// ---- ストレージ ----
const STORAGE_KEYS = {
  settings: "toeic_settings",
  vocab: "toeic_vocab_progress",
  grammarStats: "toeic_grammar_stats",
  history: "toeic_history",
  syncUrl: "toeic_sync_url",
  lastModified: "toeic_last_modified"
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
      history
    };
  },

  applyState(remote) {
    this.applyingRemote = true;
    try {
      settings = remote.settings || settings;
      vocabProgress = remote.vocab || {};
      grammarStats = remote.grammarStats || {};
      history = remote.history || [];
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
      localStorage.setItem(STORAGE_KEYS.vocab, JSON.stringify(vocabProgress));
      localStorage.setItem(STORAGE_KEYS.grammarStats, JSON.stringify(grammarStats));
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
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

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
function addHistory(type, correct, total) {
  history.push({ date: todayISO(), type, correct, total, ts: Date.now() });
  saveJSON(STORAGE_KEYS.history, history);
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
const views = ["dashboard", "vocab", "grammar", "reading", "listening"];
function showView(name) {
  views.forEach(v => {
    document.getElementById("view-" + v).classList.toggle("active", v === name);
    document.getElementById("nav-" + v).classList.toggle("active", v === name);
  });
  if (name === "dashboard") renderDashboard();
  if (name === "vocab") vocabState.init();
  if (name === "grammar") grammarState.showMenu();
  if (name === "reading") readingState.showList();
  if (name === "listening") listeningState.showList();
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
    const iso = d.toISOString().slice(0, 10);
    const cell = document.createElement("div");
    cell.className = "streak-cell" + (activeDates.has(iso) ? " active" : "");
    cell.title = iso;
    streakEl.appendChild(cell);
  }

  // study plan
  document.getElementById("plan-text").textContent = generatePlan();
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
  plan += `・リーディング: 週2〜3回、パッセージを1つずつ\n`;
  plan += `・リスニング: 週2〜3回、スクリプトを1つずつ音声で聞く\n\n`;
  if (days <= 14) {
    plan += "試験が近いから、新しい範囲を広げるより「間違えた問題の復習」を最優先にするといいよ。";
  } else if (days <= 45) {
    plan += "中期戦だね。毎日コツコツ続けて、週末に苦手カテゴリーをまとめて復習するのがおすすめ。";
  } else {
    plan += "まだ時間があるから、まずは単語と文法の基礎を固めていこう。";
  }
  return plan;
}

// ===================== 単語 (Leitner SRS) =====================
const INTERVALS_DAYS = [0, 1, 3, 7, 16, 35];

const vocabState = {
  queue: [],
  current: null,
  flipped: false,
  sessionGood: 0,
  sessionTotal: 0,

  init() {
    const now = Date.now();
    const due = VOCAB.filter(w => {
      const p = vocabProgress[w.id];
      return p && new Date(p.next).getTime() <= now;
    });
    const unseen = VOCAB.filter(w => !vocabProgress[w.id]);
    this.queue = due.concat(unseen.slice(0, Math.max(0, 20 - due.length)));
    this.sessionGood = 0;
    this.sessionTotal = 0;
    this.next();
  },

  next() {
    this.flipped = false;
    if (this.queue.length === 0) {
      this.renderEmpty();
      if (this.sessionTotal > 0) {
        addHistory("vocab", this.sessionGood, this.sessionTotal);
      }
      return;
    }
    this.current = this.queue.shift();
    this.render();
  },

  rate(rating) {
    const w = this.current;
    let p = vocabProgress[w.id] || { box: 0 };
    if (rating === "again") {
      p.box = 0;
      p.next = new Date(Date.now() + 10 * 60 * 1000).toISOString();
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
          <div class="progress-text">残り ${remaining} 枚</div>
          <div class="flashcard" id="flip-card">
            <div class="word">${w.word}</div>
            <div class="pos">${w.pos}</div>
            <div class="hint">クリックして意味を表示</div>
          </div>
        </div>
      `;
      document.getElementById("flip-card").addEventListener("click", () => this.flip());
    } else {
      el.innerHTML = `
        <div class="flashcard-wrap">
          <div class="progress-text">残り ${remaining} 枚</div>
          <div class="flashcard" id="flip-card">
            <div class="word">${w.word}</div>
            <div class="meaning">${w.meaning}</div>
            <div class="example">${w.example}</div>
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
    }
  },

  renderEmpty() {
    const el = document.getElementById("vocab-content");
    const msg = this.sessionTotal > 0
      ? `このセッションはおしまい!${this.sessionTotal}枚復習して、${this.sessionGood}枚を「普通」以上で回答したよ。`
      : "今復習すべき単語はないよ。また後で来てね。";
    el.innerHTML = `<div class="empty-msg">${msg}<br><br><button class="btn" id="vocab-restart">もう一度読み込む</button></div>`;
    document.getElementById("vocab-restart").addEventListener("click", () => this.init());
  }
};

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
    },

    select(i) {
      if (this.answered) return;
      this.answered = true;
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
          <button class="btn secondary" id="gq-all">全24問</button>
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
    const questions = passage.questions.map(q => ({ ...q, choices: q.choices }));
    document.getElementById("reading-quiz-card").style.display = "block";
    this.runner = createQuizRunner("reading-quiz-area", {
      questions,
      renderExtra: () => `<div class="quiz-passage">${passage.text}</div>`,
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

    const questions = script.questions.map(q => ({ ...q, choices: q.choices }));
    this.runner = createQuizRunner("lq-quiz-inner", {
      questions,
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
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.95;
    status.textContent = "再生中...";
    utter.onend = () => { status.textContent = "再生終了"; };
    utter.onerror = () => { status.textContent = "再生エラー。「スクリプトを表示」で確認してね。"; };
    window.speechSynthesis.speak(utter);
  }
};
