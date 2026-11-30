import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { BASE_QUESTIONS, SUBJECTS, TOPICS } from "../src/data/curriculumIndex";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

function safeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\/script/gi, "<\\/script");
}

function readChartJsBundle(): string {
  const candidates = [
    path.join(ROOT, "node_modules", "chart.js", "dist", "chart.umd.min.js"),
    path.join(ROOT, "node_modules", "chart.js", "dist", "chart.umd.js"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, "utf-8").replace(/<\/script/gi, "<\\/script");
    }
  }
  throw new Error("Could not locate chart.js UMD bundle in node_modules/chart.js/dist/");
}

function buildOfflineHtml(): string {
  const chartJsCode = readChartJsBundle();

  // Strictly NO sample student accounts, NO teacher accounts, and NO owner accounts
  // are bundled in the downloadable offline executable.
  const payload = {
    subjects: SUBJECTS,
    topics: TOPICS,
    questions: BASE_QUESTIONS,
  };

  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Quizora by Team PrompterX — Local Offline Executable</title>
<style>
  :root {
    --bg: #f5f7fb;
    --surface: rgba(255, 255, 255, 0.86);
    --surface-sub: rgba(241, 245, 249, 0.85);
    --fg: #0f172a;
    --muted: #475569;
    --border: rgba(15, 23, 42, 0.10);
    --border-strong: rgba(15, 23, 42, 0.20);
    --primary: #0d9488;
    --accent: #4f46e5;
    --success: #10b981;
    --warn: #f59e0b;
    --danger: #f43f5e;
    --shadow: 0 14px 36px -14px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.04);
    --glow1: rgba(20, 184, 166, 0.16);
    --glow2: rgba(99, 102, 241, 0.14);
  }
  html.dark {
    --bg: #080d1a;
    --surface: rgba(17, 25, 45, 0.78);
    --surface-sub: rgba(23, 33, 58, 0.72);
    --fg: #f3f6fc;
    --muted: #9aa8c4;
    --border: rgba(148, 163, 184, 0.16);
    --border-strong: rgba(148, 163, 184, 0.30);
    --primary: #14b8a6;
    --accent: #6366f1;
    --shadow: 0 20px 44px -18px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    --glow1: rgba(20, 184, 166, 0.17);
    --glow2: rgba(99, 102, 241, 0.19);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Plus Jakarta Sans", "Segoe UI", system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--fg);
    min-height: 100vh;
    overflow-x: hidden;
    line-height: 1.5;
  }
  h1, h2, h3, .display { font-family: "Space Grotesk", "Segoe UI", system-ui, sans-serif; letter-spacing: -0.02em; margin: 0; }
  code, pre, .mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; }
  .aurora { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
  .aurora::before, .aurora::after {
    content: ""; position: absolute; border-radius: 9999px; filter: blur(90px); opacity: 0.9;
  }
  .aurora::before {
    width: 55vw; height: 55vw; max-width: 720px; max-height: 720px; top: -18%; left: -10%;
    background: radial-gradient(circle, var(--glow1) 0%, transparent 70%);
    animation: driftA 20s ease-in-out infinite alternate;
  }
  .aurora::after {
    width: 52vw; height: 52vw; max-width: 680px; max-height: 680px; bottom: -20%; right: -8%;
    background: radial-gradient(circle, var(--glow2) 0%, transparent 72%);
    animation: driftB 24s ease-in-out infinite alternate;
  }
  @keyframes driftA { from { transform: translate(0,0) scale(1); } to { transform: translate(6%,8%) scale(1.08); } }
  @keyframes driftB { from { transform: translate(0,0) scale(1); } to { transform: translate(-7%,-6%) scale(1.1); } }
  @keyframes fadeSlide { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  .reveal { animation: fadeSlide 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .wrap { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; padding: 0 18px; }
  .navbar {
    position: sticky; top: 0; z-index: 19; border-bottom: 1px solid var(--border);
    background: var(--surface); backdrop-filter: blur(18px);
  }
  .nav-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; min-height: 64px; padding: 8px 0; }
  .brand { display: flex; align-items: center; gap: 10px; cursor: pointer; background: none; border: none; color: inherit; text-align: left; }
  .brand-logo {
    width: 38px; height: 38px; border-radius: 12px;
    background: linear-gradient(135deg, #14b8a6, #38bdf8, #6366f1);
    color: #fff; font-weight: 800; display: grid; place-items: center; font-size: 18px;
    box-shadow: 0 8px 20px -8px rgba(20, 184, 166, 0.6);
  }
  .nav-tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 12px; background: var(--surface-sub); border: 1px solid var(--border); }
  .card {
    background: var(--surface); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    border: 1px solid var(--border); border-radius: 18px; box-shadow: var(--shadow);
    padding: 20px; transition: transform 240ms cubic-bezier(0.22,1,0.36,1), box-shadow 240ms ease, border-color 200ms ease;
  }
  .card-hover:hover { transform: translateY(-2px); border-color: var(--border-strong); }
  .btn {
    border: 1px solid var(--border); background: var(--surface-sub); color: var(--fg);
    padding: 8px 14px; border-radius: 11px; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: all 180ms ease; display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
  }
  .btn:hover:not(:disabled) { border-color: var(--border-strong); transform: translateY(-1px); }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-brand {
    background: linear-gradient(135deg, #0d9488 0%, #4f46e5 100%);
    color: #fff; border: none; box-shadow: 0 10px 24px -10px rgba(79,70,229,0.55);
  }
  .btn-brand:hover:not(:disabled) { filter: brightness(1.07); }
  .btn-sm { padding: 5px 10px; font-size: 12px; border-radius: 9px; }
  .btn-active { background: var(--primary); color: #fff; border-color: transparent; }
  .btn-owner { background: var(--accent); color: #fff; border-color: transparent; }
  .btn-danger { background: rgba(244,63,94,0.12); color: var(--danger); border-color: rgba(244,63,94,0.3); }
  .grid { display: grid; gap: 16px; }
  .g2 { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
  .g3 { grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
  .g4 { grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
  .g5 { grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); }
  .gradient-text {
    background: linear-gradient(125deg, #14b8a6 0%, #38bdf8 50%, #818cf8 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  input[type="text"], input[type="password"], select, textarea {
    width: 100%; padding: 10px 12px; border-radius: 11px; border: 1px solid var(--border-strong);
    background: var(--bg); color: var(--fg); font: inherit; font-size: 14px; outline: none;
  }
  input[type="text"]:focus, input[type="password"]:focus, select:focus, textarea:focus {
    border-color: var(--primary); box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.2);
  }
  input[type="range"] { width: 100%; accent-color: var(--primary); height: 8px; cursor: pointer; }
  .muted { color: var(--muted); }
  .tabular { font-variant-numeric: tabular-nums; }
  .badge {
    display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px;
    border-radius: 9px; font-size: 12px; font-weight: 700; border: 1px solid transparent;
  }
  .b-ok { background: rgba(16,185,129,0.13); color: #10b981; border-color: rgba(16,185,129,0.3); }
  .b-warn { background: rgba(245,158,11,0.13); color: #f59e0b; border-color: rgba(245,158,11,0.3); }
  .b-bad { background: rgba(244,63,94,0.13); color: #f43f5e; border-color: rgba(244,63,94,0.3); }
  .b-info { background: rgba(99,102,241,0.13); color: #818cf8; border-color: rgba(99,102,241,0.3); }
  .bar-track { height: 10px; border-radius: 999px; background: var(--surface-sub); overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 999px; transition: width 500ms ease; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); padding: 10px 8px; border-bottom: 1px solid var(--border); }
  td { padding: 11px 8px; border-bottom: 1px solid var(--border); }
  tr.row-click { cursor: pointer; }
  tr.row-click:hover { background: var(--surface-sub); }
  pre.code { background: #090e1a; color: #99f6e4; padding: 12px; border-radius: 12px; overflow-x: auto; font-size: 12.5px; border: 1px solid rgba(148,163,184,0.2); }
  .opt-btn {
    width: 100%; text-align: left; padding: 14px 16px; border-radius: 13px; border: 1px solid var(--border);
    background: var(--surface-sub); color: var(--fg); cursor: pointer; display: flex; align-items: flex-start; gap: 12px;
    font: inherit; font-size: 14px; transition: all 160ms ease;
  }
  .opt-btn:hover { border-color: var(--primary); }
  .opt-btn.selected { border-color: var(--primary); background: rgba(20, 184, 166, 0.14); }
  .opt-key {
    width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; flex-shrink: 0;
    font-weight: 700; font-size: 12px; background: var(--surface); border: 1px solid var(--border);
  }
  .opt-btn.selected .opt-key { background: var(--primary); color: #fff; border-color: transparent; }
  .toast {
    position: fixed; bottom: 18px; right: 18px; z-index: 99; padding: 10px 16px; border-radius: 12px;
    background: #0f172a; color: #fff; font-size: 13px; font-weight: 600; box-shadow: 0 12px 30px rgba(0,0,0,0.4);
  }
  main { position: relative; z-index: 2; padding: 26px 0 48px; }
  footer { position: relative; z-index: 2; border-top: 1px solid var(--border); padding: 18px 0; font-size: 12px; color: var(--muted); }
  @media (prefers-reduced-motion: reduce) {
    .aurora::before, .aurora::after, .reveal { animation: none !important; }
    .card, .btn { transition: none !important; }
  }
</style>
</head>
<body>
<div class="aurora" aria-hidden="true"></div>
<header id="navbar" class="navbar"></header>
<main class="wrap" id="app"></main>
<footer>
  <div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
    <div><strong>Quizora</strong> by <strong style="color:var(--primary)">Team PrompterX</strong> • Standalone 100% Offline Local Browser Executable (10 B.Tech Subjects • 400 Shuffled MCQs)</div>
    <div>Zero Internet Required • Private Personal Accounts Only</div>
  </div>
</footer>
<div id="toast-root"></div>

<script>${chartJsCode}</script>
<script>
(function() {
  "use strict";
  const PAYLOAD = ${safeJsonForScript(payload)};
  const STORAGE_KEY = "quizora_offline_personal_v4";
  const THEME_KEY = "quizora_offline_theme_v4";

  const SUBJECT_MAP = Object.fromEntries(PAYLOAD.subjects.map(s => [s.id, s]));
  const TOPIC_MAP = Object.fromEntries(PAYLOAD.topics.map(t => [t.id, t]));

  // Pure-JS SHA-256 (works cleanly under file:// offline!)
  function sha256Hex(input) {
    const bytes = new TextEncoder().encode(input);
    const K = new Uint32Array([
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ]);
    let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(7, w[i-15]) ^ rotr(18, w[i-15]) ^ (w[i-15] >>> 3);
        const s1 = rotr(17, w[i-2]) ^ rotr(19, w[i-2]) ^ (w[i-2] >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
      }
      let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(6,e)^rotr(11,e)^rotr(25,e);
        const ch = (e&f)^(~e&g);
        const t1 = (h+S1+ch+K[i]+w[i])>>>0;
        const S0 = rotr(2,a)^rotr(13,a)^rotr(22,a);
        const maj = (a&b)^(a&c)^(b&c);
        const t2 = (S0+maj)>>>0;
        h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
      }
      h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;
      h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
    }
    return [h0,h1,h2,h3,h4,h5,h6,h7].map(n => n.toString(16).padStart(8,"0")).join("");
  }
  function hashPass(pw, salt) { return sha256Hex("quizora_local_v4::" + salt + "::" + pw); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return Math.floor(s/60) + ":" + String(s%60).padStart(2,"0");
  }
  function calcCalibration(scorePct, conf) {
    const expected = conf * 20;
    const gap = Math.round(expected - scorePct);
    let verdict = "Well-Calibrated";
    if (gap >= 20) verdict = "Overconfident";
    else if (gap >= 10) verdict = "Slightly Overconfident";
    else if (gap <= -20) verdict = "Underconfident";
    else if (gap <= -10) verdict = "Slightly Underconfident";
    return { expected, gap, verdict };
  }
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:999;";
    c.width = window.innerWidth; c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const cols = ["#14B8A6","#6366F1","#38BDF8","#10B981","#F59E0B","#EC4899"];
    const pts = Array.from({length:80}, () => {
      const ang = Math.random()*Math.PI*2, spd = 4+Math.random()*8;
      return { x: c.width/2+(Math.random()-0.5)*200, y: c.height*0.32, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd-5, sz: 5+Math.random()*6, rot: Math.random()*360, vr: (Math.random()-0.5)*12, col: cols[Math.floor(Math.random()*cols.length)], a: 1 };
    });
    let f = 0;
    (function step(){
      f++; ctx.clearRect(0,0,c.width,c.height);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy; p.vy+=0.22; p.rot+=p.vr;
        if (f>70) p.a = Math.max(0, 1-(f-70)/40);
        ctx.save(); ctx.globalAlpha=p.a; ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
        ctx.fillStyle=p.col; ctx.fillRect(-p.sz/2,-p.sz/3,p.sz,p.sz*0.6); ctx.restore();
      });
      if (f<110) requestAnimationFrame(step); else c.remove();
    })();
  }

  // Personal-only persistent state (zero pre-seeded sample/teacher/owner accounts)
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          accounts: Array.isArray(p.accounts) ? p.accounts : [],
          attempts: Array.isArray(p.attempts) ? p.attempts : [],
          activeAccountId: p.activeAccountId || null
        };
      }
    } catch {}
    return { accounts: [], attempts: [], activeAccountId: null };
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  let state = loadState();
  let theme = "dark";
  try { theme = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; } catch {}
  document.documentElement.classList.toggle("dark", theme === "dark");

  let view = "auth";
  let authTab = state.accounts.length > 0 ? "signin" : "register";
  let authError = "";
  let chartTab = "subject";
  let activeChart = null;
  let studio = { mode: "topic", subjectId: PAYLOAD.subjects[0].id, topicId: PAYLOAD.topics[0].id, count: 10 };
  let activeQuiz = null;
  let inspectedAttempt = null;
  let reviewFilter = "all";
  let resFilter = { subject: "all", q: "" };

  const activeAccount = () => state.accounts.find(a => a.id === state.activeAccountId) || null;
  if (activeAccount()) view = "dashboard";

  function toast(msg) {
    const root = document.getElementById("toast-root");
    root.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { root.innerHTML = ""; }, 3000);
  }

  function topicStatsFor(attempts) {
    const map = {};
    PAYLOAD.topics.forEach(t => map[t.id] = { sum: 0, conf: 0, cnt: 0 });
    attempts.forEach(a => {
      if (map[a.topicId]) {
        map[a.topicId].sum += a.scorePercent; map[a.topicId].conf += a.expectedPercent; map[a.topicId].cnt++;
      } else if (a.responses && a.responses.length) {
        const per = {};
        a.responses.forEach(r => {
          per[r.topicId] = per[r.topicId] || { ok: 0, tot: 0 };
          per[r.topicId].tot++; if (r.isCorrect) per[r.topicId].ok++;
        });
        Object.entries(per).forEach(([tid, c]) => {
          if (!map[tid]) return;
          map[tid].sum += Math.round((c.ok / c.tot) * 100);
          map[tid].conf += a.expectedPercent;
          map[tid].cnt++;
        });
      }
    });
    return PAYLOAD.topics.map(t => {
      const b = map[t.id];
      const avg = b.cnt ? Math.round(b.sum / b.cnt) : 0;
      const conf = b.cnt ? Math.round(b.conf / b.cnt) : 0;
      return { topic: t, subject: SUBJECT_MAP[t.subjectId], cnt: b.cnt, avg, conf, gap: b.cnt ? conf - avg : 0 };
    });
  }

  function subjectStatsFor(attempts) {
    const tStats = topicStatsFor(attempts);
    return PAYLOAD.subjects.map(s => {
      const m = tStats.filter(t => t.topic.subjectId === s.id && t.cnt > 0);
      return {
        subject: s,
        cnt: m.reduce((a,b) => a + b.cnt, 0),
        avg: m.length ? Math.round(m.reduce((a,b) => a + b.avg, 0) / m.length) : 0,
        conf: m.length ? Math.round(m.reduce((a,b) => a + b.conf, 0) / m.length) : 0
      };
    });
  }

  function renderChart(canvasId, attempts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return;
    if (activeChart) { activeChart.destroy(); activeChart = null; }
    const isDark = theme === "dark";
    const tc = isDark ? "#CBD5E1" : "#334155";
    const gc = isDark ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.08)";
    const sStats = subjectStatsFor(attempts);
    const tStats = topicStatsFor(attempts);
    let cfg;
    if (chartTab === "subject") {
      cfg = {
        type: "bar",
        data: {
          labels: sStats.map(s => s.subject.name.replace("Engineering ","")),
          datasets: [{ label: "Avg Score (%)", data: sStats.map(s => s.avg), backgroundColor: sStats.map(s => s.subject.accentColor + "CC"), borderRadius: 8 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: tc } } }, scales: { y: { beginAtZero: true, max: 100, ticks: { color: tc }, grid: { color: gc } }, x: { ticks: { color: tc }, grid: { display: false } } } }
      };
    } else if (chartTab === "topic") {
      cfg = {
        type: "bar",
        data: {
          labels: tStats.map(t => t.topic.shortName),
          datasets: [{ label: "Topic Mastery (%)", data: tStats.map(t => t.avg), backgroundColor: tStats.map(t => t.cnt===0 ? "rgba(148,163,184,0.3)" : t.avg>=75 ? "#10b981" : t.avg>=50 ? "#f59e0b" : "#f43f5e"), borderRadius: 6 }]
        },
        options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: tc } } }, scales: { x: { beginAtZero: true, max: 100, ticks: { color: tc }, grid: { color: gc } }, y: { ticks: { color: tc, font: { size: 11 } }, grid: { display: false } } } }
      };
    } else if (chartTab === "radar") {
      cfg = {
        type: "radar",
        data: {
          labels: sStats.map(s => s.subject.name.replace("Engineering ","")),
          datasets: [
            { label: "Actual (%)", data: sStats.map(s => s.avg), backgroundColor: "rgba(20,184,166,0.22)", borderColor: "#14b8a6", borderWidth: 2 },
            { label: "Confidence (%)", data: sStats.map(s => s.conf), backgroundColor: "rgba(99,102,241,0.16)", borderColor: "#6366f1", borderDash: [5,5], borderWidth: 2 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: tc } } }, scales: { r: { min: 0, max: 100, ticks: { color: tc, backdropColor: "transparent" }, grid: { color: gc }, angleLines: { color: gc }, pointLabels: { color: tc } } } }
      };
    } else if (chartTab === "calibration") {
      cfg = {
        type: "bar",
        data: {
          labels: sStats.map(s => s.subject.name.replace("Engineering ","")),
          datasets: [
            { label: "Actual (%)", data: sStats.map(s => s.avg), backgroundColor: "#14b8a6", borderRadius: 6 },
            { label: "Expected Confidence (%)", data: sStats.map(s => s.conf), backgroundColor: "#6366f1", borderRadius: 6 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: tc } } }, scales: { y: { beginAtZero: true, max: 100, ticks: { color: tc }, grid: { color: gc } }, x: { ticks: { color: tc }, grid: { display: false } } } }
      };
    } else if (chartTab === "doughnut") {
      const strong = tStats.filter(t => t.cnt>0 && t.avg>=75).length;
      const mid = tStats.filter(t => t.cnt>0 && t.avg>=50 && t.avg<75).length;
      const weak = tStats.filter(t => t.cnt>0 && t.avg<50).length;
      const unseen = tStats.filter(t => t.cnt===0).length;
      cfg = {
        type: "doughnut",
        data: {
          labels: ["Strong >=75% ("+strong+")","Developing ("+mid+")","Needs Focus ("+weak+")","Unseen ("+unseen+")"],
          datasets: [{ data: [strong, mid, weak, unseen], backgroundColor: ["#10b981","#f59e0b","#f43f5e", isDark?"#334155":"#cbd5e1"] }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: "60%", plugins: { legend: { position: "bottom", labels: { color: tc } } } }
      };
    } else {
      const ch = attempts.slice().sort((a,b) => new Date(a.timestamp)-new Date(b.timestamp)).slice(-14);
      cfg = {
        type: "line",
        data: {
          labels: ch.map((a,i) => "#" + (i+1) + " " + a.quizTitle.slice(0,11)),
          datasets: [
            { label: "Actual (%)", data: ch.map(a => a.scorePercent), borderColor: "#14b8a6", backgroundColor: "rgba(20,184,166,0.16)", fill: true, tension: 0.35 },
            { label: "Confidence (%)", data: ch.map(a => a.expectedPercent), borderColor: "#6366f1", borderDash: [6,4], tension: 0.35 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: tc } } }, scales: { y: { beginAtZero: true, max: 100, ticks: { color: tc }, grid: { color: gc } }, x: { ticks: { color: tc }, grid: { display: false } } } }
      };
    }
    activeChart = new Chart(canvas, cfg);
  }

  function renderNavbar() {
    const acc = activeAccount();
    const tabs = acc ? [["dashboard","Dashboard"],["studio","Take Quiz"],["resources","Resource Gallery"]] : [];
    document.getElementById("navbar").innerHTML =
      '<div class="wrap nav-inner">' +
      '<button class="brand" id="nav-home"><div class="brand-logo">Q</div><div><div class="display" style="font-weight:800;font-size:18px;">Quizora</div><div style="font-size:11px;" class="muted">by Team PrompterX • Offline Edition</div></div></button>' +
      (tabs.length ? '<div class="nav-tabs">' + tabs.map(([id,lbl]) => '<button class="btn btn-sm '+(view===id?'btn-active':'')+'" data-nav="'+id+'">'+esc(lbl)+'</button>').join("") + '</div>' : '<span class="badge b-ok">100% Offline Local Executable</span>') +
      '<div style="display:flex;align-items:center;gap:8px;">' +
      '<button class="btn btn-sm" id="btn-theme">'+(theme==="dark"?"Light Mode":"Dark Mode")+'</button>' +
      (acc ? '<span class="badge b-info">@'+esc(acc.userId)+'</span><button class="btn btn-sm btn-danger" id="btn-logout">Sign Out</button>' : '') +
      '</div></div>';

    document.getElementById("nav-home").onclick = () => {
      stopQuizTimer();
      view = acc ? "dashboard" : "auth";
      render();
    };
    document.getElementById("btn-theme").onclick = () => {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", theme === "dark");
      try { localStorage.setItem(THEME_KEY, theme); } catch {}
      render();
    };
    if (acc) {
      document.getElementById("btn-logout").onclick = () => {
        stopQuizTimer();
        state.activeAccountId = null; saveState(); authTab = "signin"; view = "auth"; render();
      };
    }
    document.querySelectorAll("[data-nav]").forEach(el => {
      el.onclick = () => { stopQuizTimer(); view = el.getAttribute("data-nav"); render(); };
    });
  }

  function stopQuizTimer() {
    if (activeQuiz && activeQuiz.timerId) { clearInterval(activeQuiz.timerId); activeQuiz.timerId = null; }
  }

  function chartSwitcherHtml(canvasId) {
    const tabs = [["subject","By Subject (10)"],["topic","By Topic (20)"],["radar","Skill Radar"],["calibration","Confidence vs Score"],["doughnut","Mastery Split"],["trend","Score Trend"]];
    return '<div class="card reveal" style="margin-top:16px;">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">' +
      '<div><h3 style="font-size:18px;">Interactive Performance Studio</h3><div class="muted" style="font-size:12px;">6 offline Chart.js views across all 10 B.Tech subjects</div></div>' +
      '<div class="nav-tabs">' + tabs.map(([id,l]) => '<button class="btn btn-sm '+(chartTab===id?'btn-active':'')+'" data-ctab="'+id+'">'+l+'</button>').join("") + '</div>' +
      '</div>' +
      '<div style="height:'+(chartTab==="topic"?"450px":"320px")+';width:100%;"><canvas id="'+canvasId+'"></canvas></div></div>';
  }

  function bindChartSwitcher(canvasId, attempts) {
    renderChart(canvasId, attempts);
    document.querySelectorAll("[data-ctab]").forEach(el => {
      el.onclick = () => { chartTab = el.getAttribute("data-ctab"); render(); };
    });
  }

  function renderAuth() {
    const html = '<div class="grid g2 reveal" style="align-items:center;gap:28px;margin-top:14px;">' +
      '<div style="display:flex;flex-direction:column;gap:16px;">' +
      '<span class="badge b-ok" style="width:fit-content;">Standalone Local Browser Executable • Zero Internet Required</span>' +
      '<h1 style="font-size:clamp(30px,4.5vw,46px);line-height:1.1;">Master all 10 B.Tech subjects with <span class="gradient-text">Quizora</span></h1>' +
      '<p class="muted" style="font-size:15px;">Built by <strong>Team PrompterX</strong>. Runs directly in your browser on any laptop with <strong>'+PAYLOAD.questions.length+' shuffled MCQs</strong>, selectable <strong>5–20 question quizzes</strong>, Blind Reality Check confidence calibration, expanded offline revision cheat-sheets, 6 interactive charts, and private personal accounts stored locally on your device.</p>' +
      '<div class="grid g4">' +
      '<div class="card"><div class="display tabular" style="font-size:24px;font-weight:800;">10</div><div style="font-size:12px;color:var(--primary);font-weight:700;">Subjects</div></div>' +
      '<div class="card"><div class="display tabular" style="font-size:24px;font-weight:800;">'+PAYLOAD.questions.length+'</div><div style="font-size:12px;color:var(--primary);font-weight:700;">Shuffled MCQs</div></div>' +
      '<div class="card"><div class="display tabular" style="font-size:24px;font-weight:800;">5–20</div><div style="font-size:12px;color:var(--primary);font-weight:700;">Custom Length</div></div>' +
      '<div class="card"><div class="display tabular" style="font-size:24px;font-weight:800;">'+state.accounts.length+'</div><div style="font-size:12px;color:var(--primary);font-weight:700;">Local Accounts</div></div>' +
      '</div></div>' +

      '<div class="card">' +
      '<div class="nav-tabs" style="display:grid;grid-template-columns:1fr 1fr;margin-bottom:18px;">' +
      '<button class="btn '+(authTab==="signin"?"btn-active":"")+'" style="justify-content:center;" id="tab-signin">Sign In</button>' +
      '<button class="btn '+(authTab==="register"?"btn-owner":"")+'" style="justify-content:center;" id="tab-register">Create Personal Account</button>' +
      '</div>' +
      (authError ? '<div class="badge b-bad" style="width:100%;margin-bottom:14px;padding:10px;">'+esc(authError)+'</div>' : '') +
      (authTab === "signin"
        ? '<form id="form-signin" style="display:flex;flex-direction:column;gap:12px;">' +
          '<div><label style="font-size:12px;font-weight:700;">User ID</label><input type="text" id="si-id" placeholder="Enter your personal User ID" autocomplete="username" /></div>' +
          '<div><label style="font-size:12px;font-weight:700;">Password</label><input type="password" id="si-pw" placeholder="Enter your password" autocomplete="current-password" /></div>' +
          '<button type="submit" class="btn btn-brand" style="justify-content:center;padding:11px;">Sign In to Quizora</button>' +
          '<div style="border-top:1px solid var(--border);padding-top:12px;font-size:12px;text-align:center;" class="muted">First time on this laptop? Switch to <strong>Create Personal Account</strong> above.</div>' +
          '</form>'
        : '<form id="form-register" style="display:flex;flex-direction:column;gap:12px;">' +
          '<div style="padding:10px 12px;border-radius:11px;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.25);font-size:12px;">Create your own private local student account with salted SHA-256 password hashing. Your progress stays strictly on your device.</div>' +
          '<div><label style="font-size:12px;font-weight:700;">Full Name</label><input type="text" id="rg-name" placeholder="e.g., Aryan Rai" /></div>' +
          '<div><label style="font-size:12px;font-weight:700;">Choose User ID</label><input type="text" id="rg-id" placeholder="e.g., aryan_cse" /></div>' +
          '<div><label style="font-size:12px;font-weight:700;">Create Password (min 4 chars)</label><input type="password" id="rg-pw" placeholder="Choose a password" /></div>' +
          '<button type="submit" class="btn btn-brand" style="justify-content:center;padding:11px;">Create Account & Start Studying</button>' +
          '</form>'
      ) +
      '</div></div>';
    document.getElementById("app").innerHTML = html;
    document.getElementById("tab-signin").onclick = () => { authTab = "signin"; authError = ""; render(); };
    document.getElementById("tab-register").onclick = () => { authTab = "register"; authError = ""; render(); };
    if (authTab === "signin") {
      document.getElementById("form-signin").onsubmit = (e) => {
        e.preventDefault();
        const uid = document.getElementById("si-id").value.trim().toLowerCase();
        const pw = document.getElementById("si-pw").value;
        if (!uid || !pw) { authError = "Enter both your User ID and Password."; render(); return; }
        const found = state.accounts.find(a => a.userId.toLowerCase() === uid);
        if (!found) { authError = 'No local account found for "' + uid + '". Create a personal account first!'; render(); return; }
        if (hashPass(pw, found.salt) !== found.passwordHash) { authError = "Incorrect password."; render(); return; }
        authError = "";
        state.activeAccountId = found.id;
        saveState();
        view = "dashboard";
        toast("Welcome back, " + found.displayName + "!");
        render();
      };
    } else {
      document.getElementById("form-register").onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById("rg-name").value.trim();
        const uid = document.getElementById("rg-id").value.trim().toLowerCase().replace(/[^a-z0-9_.-]/g,"");
        const pw = document.getElementById("rg-pw").value;
        if (name.length < 2) { authError = "Name must be at least 2 characters."; render(); return; }
        if (uid.length < 3) { authError = "User ID must be at least 3 letters/numbers."; render(); return; }
        if (pw.length < 4) { authError = "Password must be at least 4 characters."; render(); return; }
        if (state.accounts.some(a => a.userId.toLowerCase() === uid)) { authError = "User ID already exists on this browser."; render(); return; }
        const salt = "loc_" + Math.random().toString(36).slice(2, 10);
        const acc = { id: "usr_" + Date.now(), userId: uid, displayName: name, passwordHash: hashPass(pw, salt), salt, role: "student", createdAt: new Date().toISOString() };
        state.accounts.push(acc);
        state.activeAccountId = acc.id;
        saveState();
        authError = "";
        toast("Personal account @" + uid + " created!");
        view = "dashboard";
        render();
      };
    }
  }

  function renderDashboard() {
    const acc = activeAccount();
    const myAttempts = state.attempts.filter(a => a.userId === acc.id);
    const avg = myAttempts.length ? Math.round(myAttempts.reduce((s,a)=>s+a.scorePercent,0)/myAttempts.length) : 0;
    const avgConf = myAttempts.length ? Math.round(myAttempts.reduce((s,a)=>s+a.expectedPercent,0)/myAttempts.length) : 0;
    const gap = myAttempts.length ? avgConf - avg : 0;
    const tStats = topicStatsFor(myAttempts);
    const practiced = tStats.filter(t => t.cnt > 0).length;
    const weakest = tStats.filter(t => t.cnt > 0).sort((a,b) => a.avg - b.avg)[0] || tStats[0];
    const recent = myAttempts.slice().sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 12);

    document.getElementById("app").innerHTML =
      '<div class="reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">' +
      '<div><div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;">Personal Study Dashboard • @'+esc(acc.userId)+'</div><h1 style="font-size:28px;">Welcome, '+esc(acc.displayName)+'</h1></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button class="btn btn-sm" id="btn-export-my">Export My Progress</button>' +
      '<button class="btn btn-brand" id="go-studio">Start New Quiz (5–20 Qs)</button>' +
      '</div></div>' +
      '<div class="grid g4">' +
      '<div class="card card-hover"><div class="muted" style="font-size:12px;font-weight:700;">Average Mastery</div><div class="display tabular" style="font-size:32px;font-weight:800;margin-top:6px;">'+avg+'%</div><div class="muted" style="font-size:12px;">'+myAttempts.length+' attempts</div></div>' +
      '<div class="card card-hover"><div class="muted" style="font-size:12px;font-weight:700;">Reality Gap</div><div class="display tabular" style="font-size:32px;font-weight:800;margin-top:6px;">'+(gap>0?'+':'')+gap+'%</div><div class="muted" style="font-size:12px;">'+(myAttempts.length===0?'Take a quiz first':gap>=12?'Overconfident':gap<=-12?'Underconfident':'Well-Calibrated')+'</div></div>' +
      '<div class="card card-hover"><div class="muted" style="font-size:12px;font-weight:700;">Topics Covered</div><div class="display tabular" style="font-size:32px;font-weight:800;margin-top:6px;">'+practiced+'/20</div><div class="muted" style="font-size:12px;">10 B.Tech subjects</div></div>' +
      '<div class="card card-hover"><div class="muted" style="font-size:12px;font-weight:700;">Avg Confidence</div><div class="display tabular" style="font-size:32px;font-weight:800;margin-top:6px;">'+avgConf+'%</div><div class="muted" style="font-size:12px;">Blind pre-reveal rating</div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:16px;border-left:4px solid var(--primary);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
      '<div><div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;">Recommended Next Up</div><h3 style="font-size:18px;margin-top:2px;">'+esc(weakest.subject.name)+': '+esc(weakest.topic.name)+'</h3><div class="muted" style="font-size:13px;">'+(myAttempts.length===0?'Start your first 5–20 question quiz to calibrate your confidence and unlock charts!':'Current mastery: '+weakest.avg+'% • Practice a shuffled set to strengthen these concepts.')+'</div></div>' +
      '<button class="btn btn-brand" id="btn-next-up">Practice This Topic</button>' +
      '</div>' +
      chartSwitcherHtml("dash-chart") +
      '<div class="card" style="margin-top:16px;overflow-x:auto;">' +
      '<h3 style="font-size:18px;margin-bottom:6px;">My Quiz Attempts (Click to Review)</h3>' +
      (recent.length === 0 ? '<p class="muted">No attempts yet — click <strong>Start New Quiz</strong> above to take your first shuffled assessment!</p>' :
        '<table><thead><tr><th>Quiz</th><th>Score</th><th>Confidence</th><th>Verdict</th><th>Time</th></tr></thead><tbody>' +
        recent.map(a => '<tr class="row-click" data-att="'+esc(a.id)+'"><td><strong>'+esc(a.quizTitle)+'</strong><div class="muted" style="font-size:11px;">'+a.questionCount+' Qs</div></td><td class="mono tabular"><strong>'+a.scorePercent+'%</strong> ('+a.correctCount+'/'+a.questionCount+')</td><td class="mono tabular">'+a.confidenceRating+'/5 ('+a.expectedPercent+'%)</td><td><span class="badge '+(a.calibrationVerdict==="Well-Calibrated"?"b-ok":a.calibrationVerdict.includes("Overconfident")?"b-bad":"b-warn")+'">'+esc(a.calibrationVerdict)+'</span></td><td class="mono">'+formatTime(a.durationSeconds)+'</td></tr>').join("") +
        '</tbody></table>') +
      '</div>';

    document.getElementById("go-studio").onclick = () => { view = "studio"; render(); };
    document.getElementById("btn-next-up").onclick = () => {
      studio.mode = "topic"; studio.subjectId = weakest.topic.subjectId; studio.topicId = weakest.topic.id;
      view = "studio"; render();
    };
    document.getElementById("btn-export-my").onclick = () => {
      const exportObj = { userId: acc.userId, displayName: acc.displayName, exportedAt: new Date().toISOString(), attempts: myAttempts };
      const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: "application/json" });
      const u = URL.createObjectURL(blob); const a = document.createElement("a");
      a.href = u; a.download = "quizora_" + acc.userId + "_progress.json"; a.click(); URL.revokeObjectURL(u);
      toast("Exported your personal progress JSON!");
    };
    document.querySelectorAll("[data-att]").forEach(el => {
      el.onclick = () => {
        inspectedAttempt = myAttempts.find(a => a.id === el.getAttribute("data-att"));
        reviewFilter = "all"; view = "review"; render();
      };
    });
    bindChartSwitcher("dash-chart", myAttempts);
  }

  function renderStudio() {
    const qs = PAYLOAD.questions;
    const topicsForSubj = PAYLOAD.topics.filter(t => t.subjectId === studio.subjectId);
    if (!topicsForSubj.some(t => t.id === studio.topicId)) studio.topicId = topicsForSubj[0].id;
    const pool = studio.mode === "grand_mix" ? qs : studio.mode === "subject_mix" ? qs.filter(q => q.subjectId === studio.subjectId) : qs.filter(q => q.topicId === studio.topicId);
    const effCount = Math.min(studio.count, Math.max(5, pool.length));

    document.getElementById("app").innerHTML =
      '<div class="reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:18px;">' +
      '<div><div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;">Shuffled Assessment Engine ('+qs.length+' MCQs)</div><h1 style="font-size:28px;">Configure Quiz (5 to 20 Questions)</h1></div>' +
      '<div class="nav-tabs">' +
      [["topic","Single Topic"],["subject_mix","Subject Mix"],["grand_mix","Grand 10-Subject Mix"]].map(([m,l]) => '<button class="btn btn-sm '+(studio.mode===m?"btn-active":"")+'" data-mode="'+m+'">'+l+'</button>').join("") +
      '</div></div>' +
      (studio.mode !== "grand_mix"
        ? '<div class="grid g5" style="margin-bottom:18px;">' + PAYLOAD.subjects.map(s => {
            const cnt = qs.filter(q => q.subjectId === s.id).length;
            const sel = studio.subjectId === s.id;
            return '<div class="card card-hover" data-subj="'+s.id+'" style="cursor:pointer;border-top:3px solid '+s.accentColor+';'+(sel?'outline:2px solid var(--primary);':'')+'">' +
              '<div style="display:flex;justify-content:space-between;font-size:11px;" class="muted"><span class="mono">'+esc(s.code)+'</span><span>'+cnt+' Qs</span></div>' +
              '<div class="display" style="font-weight:700;font-size:15px;margin-top:6px;">'+esc(s.name)+'</div>' +
              '<div class="muted" style="font-size:11.5px;margin-top:4px;">'+esc(s.description.slice(0,65))+'...</div></div>';
          }).join("") + '</div>'
        : '<div class="card" style="margin-bottom:18px;border-left:4px solid var(--accent);"><h3 style="font-size:18px;">Grand 10-Subject Mix</h3><p class="muted" style="margin:4px 0 0;font-size:13px;">Draws freshly shuffled questions from all '+qs.length+' MCQs across Web Dev, Design Thinking, CS, Maths, Physics, Chemistry, Biology, Python, C, and SQL.</p></div>') +
      '<div class="grid g2">' +
      (studio.mode === "topic"
        ? '<div class="card"><h3 style="font-size:15px;margin-bottom:12px;">Choose Topic</h3><div class="grid g2">' +
          topicsForSubj.map(t => '<button class="opt-btn '+(studio.topicId===t.id?'selected':'')+'" data-topic="'+t.id+'"><div><strong>'+esc(t.name)+'</strong><div class="muted" style="font-size:12px;margin-top:4px;">'+esc(t.concepts.slice(0,3).join(" • "))+'</div></div></button>').join("") +
          '</div></div>'
        : '') +
      '<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
      '<div><div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="font-size:15px;">Select Question Count (Min 5 – Max 20)</h3><span class="display tabular" style="font-size:26px;font-weight:800;color:var(--primary);" id="q-count-lbl">'+effCount+' Qs</span></div>' +
      '<input type="range" min="5" max="20" value="'+studio.count+'" id="q-slider" style="margin:14px 0;" />' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      [5,10,15,20].map(n => '<button class="btn btn-sm '+(studio.count===n?'btn-active':'')+'" data-preset="'+n+'">'+n+' Qs</button>').join("") +
      '</div></div>' +
      '<button class="btn btn-brand" id="btn-launch-quiz" style="justify-content:center;padding:12px;font-size:14px;">Launch Shuffled '+effCount+'-Question Quiz</button>' +
      '</div></div>';

    document.querySelectorAll("[data-mode]").forEach(el => el.onclick = () => { studio.mode = el.getAttribute("data-mode"); render(); });
    document.querySelectorAll("[data-subj]").forEach(el => el.onclick = () => { studio.subjectId = el.getAttribute("data-subj"); render(); });
    document.querySelectorAll("[data-topic]").forEach(el => el.onclick = () => { studio.topicId = el.getAttribute("data-topic"); render(); });
    document.querySelectorAll("[data-preset]").forEach(el => el.onclick = () => { studio.count = Number(el.getAttribute("data-preset")); render(); });
    document.getElementById("q-slider").oninput = (e) => {
      studio.count = Number(e.target.value);
      document.getElementById("q-count-lbl").textContent = studio.count + " Qs";
      document.getElementById("btn-launch-quiz").textContent = "Launch Shuffled " + studio.count + "-Question Quiz";
    };
    document.getElementById("btn-launch-quiz").onclick = () => launchQuiz();
  }

  function launchQuiz() {
    const qs = PAYLOAD.questions;
    let pool = qs, title = "Grand 10-Subject Mix";
    if (studio.mode === "topic") {
      pool = qs.filter(q => q.topicId === studio.topicId);
      title = TOPIC_MAP[studio.topicId].name;
    } else if (studio.mode === "subject_mix") {
      pool = qs.filter(q => q.subjectId === studio.subjectId);
      title = SUBJECT_MAP[studio.subjectId].name + " — Full Subject Mix";
    }
    const picked = shuffle(pool).slice(0, Math.min(studio.count, pool.length)).map(q => {
      const mixed = shuffle(q.options.map((text, idx) => ({ text, idx })));
      return Object.assign({}, q, {
        options: mixed.map(m => m.text),
        correctIndex: mixed.findIndex(m => m.idx === q.correctIndex)
      });
    });
    stopQuizTimer();
    activeQuiz = {
      title,
      config: Object.assign({}, studio),
      questions: picked,
      index: 0,
      answers: picked.map(() => -1),
      step: "questions",
      confidence: 3,
      startMs: Date.now(),
      timerId: setInterval(() => {
        const el = document.getElementById("arena-timer");
        if (el && activeQuiz && activeQuiz.step === "questions") {
          el.textContent = formatTime((Date.now() - activeQuiz.startMs) / 1000);
        }
      }, 1000)
    };
    view = "arena";
    render();
  }

  function renderArena() {
    if (!activeQuiz) { view = "studio"; render(); return; }
    const qz = activeQuiz;
    if (qz.step === "confidence") {
      const opts = [[1,"1 — Mostly Guessing","20%"],[2,"2 — Shaky / Unsure","40%"],[3,"3 — Half Confident","60%"],[4,"4 — Pretty Solid","80%"],[5,"5 — Nailed It!","100%"]];
      document.getElementById("app").innerHTML =
        '<div class="card reveal" style="max-width:620px;margin:20px auto;text-align:center;">' +
        '<span class="badge b-info">Step 2 • Blind Reality Check</span>' +
        '<h1 style="font-size:28px;margin-top:10px;">Your Marks Are Locked!</h1>' +
        '<p class="muted" style="font-size:14px;">Rate your honest confidence on <strong>'+esc(qz.title)+'</strong> before unlocking your score.</p>' +
        '<div style="display:flex;flex-direction:column;gap:10px;margin:20px 0;">' +
        opts.map(([lvl,lbl,pct]) => '<button class="opt-btn '+(qz.confidence===lvl?'selected':'')+'" data-conf="'+lvl+'" style="justify-content:space-between;"><strong>'+lbl+'</strong><span class="mono" style="color:var(--primary);font-weight:700;">~'+pct+'</span></button>').join("") +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;gap:10px;">' +
        '<button class="btn" id="conf-back">Back to Questions</button>' +
        '<button class="btn btn-brand" id="conf-unlock">Unlock Score & Study Plan</button>' +
        '</div></div>';
      document.querySelectorAll("[data-conf]").forEach(el => el.onclick = () => { qz.confidence = Number(el.getAttribute("data-conf")); render(); });
      document.getElementById("conf-back").onclick = () => { qz.step = "questions"; render(); };
      document.getElementById("conf-unlock").onclick = () => finishQuiz();
      return;
    }

    const q = qz.questions[qz.index];
    const answered = qz.answers.filter(a => a >= 0).length;
    const pct = Math.round((answered / qz.questions.length) * 100);
    const allDone = answered === qz.questions.length;

    document.getElementById("app").innerHTML =
      '<div class="card" style="margin-bottom:14px;">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
      '<div><div style="font-size:12px;font-weight:700;color:var(--primary);">Question '+(qz.index+1)+' of '+qz.questions.length+'</div><h2 style="font-size:18px;">'+esc(qz.title)+'</h2></div>' +
      '<div style="display:flex;align-items:center;gap:10px;"><span class="badge b-info mono" id="arena-timer">'+formatTime((Date.now()-qz.startMs)/1000)+'</span><button class="btn btn-sm btn-danger" id="btn-exit-quiz">Exit</button></div>' +
      '</div>' +
      '<div class="bar-track" style="margin-top:12px;"><div class="bar-fill" style="width:'+pct+'%;background:linear-gradient(90deg,#14b8a6,#6366f1);"></div></div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">' +
      qz.questions.map((_,i) => '<button class="btn btn-sm '+(i===qz.index?'btn-owner':qz.answers[i]>=0?'btn-active':'')+'" data-jump="'+i+'">'+(i+1)+'</button>').join("") +
      '</div>' +
      '<div class="card reveal">' +
      '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px;"><strong style="color:var(--accent);">Concept: '+esc(q.concept)+'</strong><span class="mono muted">'+esc(q.difficulty)+'</span></div>' +
      '<h2 style="font-size:20px;margin-bottom:14px;">'+esc(q.question)+'</h2>' +
      (q.codeSnippet ? '<pre class="code"><code>'+esc(q.codeSnippet)+'</code></pre>' : '') +
      '<div style="display:flex;flex-direction:column;gap:10px;margin:14px 0;">' +
      q.options.map((o,i) => '<button class="opt-btn '+(qz.answers[qz.index]===i?'selected':'')+'" data-opt="'+i+'"><span class="opt-key">'+["A","B","C","D"][i]+'</span><span>'+esc(o)+'</span></button>').join("") +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">' +
      '<button class="btn" id="q-prev" '+(qz.index===0?'disabled':'')+'>Previous</button>' +
      (qz.index < qz.questions.length - 1
        ? '<button class="btn btn-brand" id="q-next">Next Question</button>'
        : '<button class="btn btn-brand" id="q-submit" '+(!allDone?'disabled':'')+'>'+(allDone?'Submit & Rate Confidence':'Answer '+(qz.questions.length-answered)+' More')+'</button>') +
      '</div></div>';

    document.getElementById("btn-exit-quiz").onclick = () => { stopQuizTimer(); activeQuiz = null; view = "studio"; render(); };
    document.querySelectorAll("[data-jump]").forEach(el => el.onclick = () => { qz.index = Number(el.getAttribute("data-jump")); render(); });
    document.querySelectorAll("[data-opt]").forEach(el => el.onclick = () => { qz.answers[qz.index] = Number(el.getAttribute("data-opt")); render(); });
    document.getElementById("q-prev").onclick = () => { if (qz.index > 0) { qz.index--; render(); } };
    const nxt = document.getElementById("q-next");
    if (nxt) nxt.onclick = () => { qz.index++; render(); };
    const sub = document.getElementById("q-submit");
    if (sub) sub.onclick = () => { qz.step = "confidence"; render(); };
  }

  function finishQuiz() {
    stopQuizTimer();
    const acc = activeAccount();
    const qz = activeQuiz;
    const durationSeconds = Math.max(1, Math.round((Date.now() - qz.startMs) / 1000));
    const responses = qz.questions.map((q, idx) => {
      const ch = qz.answers[idx];
      return { questionId: q.id, topicId: q.topicId, subjectId: q.subjectId, questionText: q.question, codeSnippet: q.codeSnippet, concept: q.concept, options: q.options, chosenIndex: ch, correctIndex: q.correctIndex, isCorrect: ch === q.correctIndex, explanation: q.explanation };
    });
    const correctCount = responses.filter(r => r.isCorrect).length;
    const scorePercent = Math.round((correctCount / responses.length) * 100);
    const cal = calcCalibration(scorePercent, qz.confidence);
    const attempt = {
      id: "att_" + Date.now(),
      userId: acc.id,
      subjectId: qz.config.mode === "grand_mix" ? "grand_mix" : qz.config.subjectId,
      topicId: qz.config.mode === "topic" ? qz.config.topicId : qz.config.mode,
      quizTitle: qz.title,
      questionCount: responses.length,
      correctCount, scorePercent,
      confidenceRating: qz.confidence,
      expectedPercent: cal.expected,
      calibrationGap: cal.gap,
      calibrationVerdict: cal.verdict,
      durationSeconds,
      timestamp: new Date().toISOString(),
      responses
    };
    state.attempts.push(attempt);
    saveState();
    inspectedAttempt = attempt;
    reviewFilter = "all";
    view = "review";
    if (scorePercent >= 75) launchConfetti();
    render();
  }

  function renderReview() {
    const a = inspectedAttempt;
    if (!a) { view = "dashboard"; render(); return; }
    const misses = a.responses.filter(r => !r.isCorrect);
    const recTopicIds = Array.from(new Set((misses.length ? misses : a.responses).map(r => r.topicId))).slice(0, 3);
    const filtered = a.responses.filter(r => reviewFilter==="missed" ? !r.isCorrect : reviewFilter==="correct" ? r.isCorrect : true);
    const badgeCls = a.calibrationVerdict === "Well-Calibrated" ? "b-ok" : a.calibrationVerdict.includes("Overconfident") ? "b-bad" : "b-warn";

    document.getElementById("app").innerHTML =
      '<div class="card reveal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;margin-bottom:20px;">' +
      '<div><div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;">Reality Check Result • '+esc(a.quizTitle)+'</div>' +
      '<div style="display:flex;align-items:baseline;gap:14px;margin:6px 0;"><span class="display tabular" style="font-size:48px;font-weight:800;">'+a.scorePercent+'%</span><span class="muted"><strong>'+a.correctCount+'/'+a.questionCount+'</strong> correct • '+formatTime(a.durationSeconds)+'</span></div>' +
      '<span class="badge '+badgeCls+'">Verdict: '+esc(a.calibrationVerdict)+'</span></div>' +
      '<div style="min-width:270px;flex:1;max-width:380px;display:flex;flex-direction:column;gap:10px;">' +
      '<div><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>Actual Score</span><span class="mono">'+a.scorePercent+'%</span></div><div class="bar-track" style="margin-top:4px;"><div class="bar-fill" style="width:'+a.scorePercent+'%;background:#10b981;"></div></div></div>' +
      '<div><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>Blind Confidence ('+a.confidenceRating+'/5)</span><span class="mono">'+a.expectedPercent+'%</span></div><div class="bar-track" style="margin-top:4px;"><div class="bar-fill" style="width:'+a.expectedPercent+'%;background:#6366f1;"></div></div></div>' +
      '<div style="display:flex;gap:8px;margin-top:6px;"><button class="btn btn-brand" style="flex:1;justify-content:center;" id="rev-retake">Retake Shuffled</button><button class="btn" style="flex:1;justify-content:center;" id="rev-dash">Dashboard</button></div>' +
      '</div></div>' +

      '<h2 style="font-size:20px;margin-bottom:12px;">What to Study Next — Offline Cheat-Sheets, Books & Videos</h2>' +
      recTopicIds.map(tid => {
        const t = TOPIC_MAP[tid]; const s = SUBJECT_MAP[t.subjectId];
        return '<div class="card" style="margin-bottom:16px;">' +
          '<div style="font-size:12px;font-weight:700;color:'+s.accentColor+';">'+esc(s.name)+'</div>' +
          '<h3 style="font-size:18px;margin-bottom:12px;">'+esc(t.name)+'</h3>' +
          '<div class="grid g3" style="margin-bottom:12px;font-size:12.5px;">' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>Recommended Books</strong>' + t.resources.books.map(b => '<div style="margin-top:8px;"><strong>'+esc(b.title)+'</strong><div class="muted">'+esc(b.author)+' • '+esc(b.chapter)+'</div></div>').join("") + '</div>' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>YouTube Guides</strong>' + t.resources.youtube.map(y => '<div style="margin-top:8px;"><a href="https://www.youtube.com/results?search_query='+encodeURIComponent(y.searchQuery)+'" target="_blank" style="color:var(--primary);font-weight:700;text-decoration:none;">'+esc(y.title)+' ↗</a><div class="muted">'+esc(y.channel)+'</div></div>').join("") + '</div>' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>Free Portals</strong>' + t.resources.links.map(l => '<div style="margin-top:8px;"><a href="'+esc(l.url)+'" target="_blank" style="color:var(--accent);font-weight:700;text-decoration:none;">'+esc(l.title)+' ↗</a><div class="muted">'+esc(l.note)+'</div></div>').join("") + '</div>' +
          '</div>' +
          '<div style="padding:12px;border-radius:12px;background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.25);">' +
          '<div style="font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;margin-bottom:8px;">Offline Cheat-Sheet (Zero Internet Required)</div>' +
          '<div class="grid g3" style="font-size:12.5px;">' + t.resources.offlineCheatSheet.map(c => '<div><strong>'+esc(c.heading)+'</strong><div class="muted" style="margin-top:3px;">'+esc(c.summary)+'</div>'+(c.snippet?'<pre class="code" style="margin-top:6px;padding:8px;font-size:11px;"><code>'+esc(c.snippet)+'</code></pre>':'')+'</div>').join("") + '</div></div></div>';
      }).join("") +

      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:20px 0 12px;">' +
      '<h2 style="font-size:20px;">Question-by-Question Review ('+a.responses.length+')</h2>' +
      '<div class="nav-tabs">' +
      [["all","All ("+a.responses.length+")"],["missed","Missed ("+(a.questionCount-a.correctCount)+")"],["correct","Correct ("+a.correctCount+")"]].map(([id,l]) => '<button class="btn btn-sm '+(reviewFilter===id?'btn-active':'')+'" data-rf="'+id+'">'+l+'</button>').join("") +
      '</div></div>' +
      filtered.map(r => '<div class="card" style="margin-bottom:12px;border-left:4px solid '+(r.isCorrect?'#10b981':'#f43f5e')+';">' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;"><strong style="color:'+(r.isCorrect?'#10b981':'#f43f5e')+';">'+(r.isCorrect?'✓ Correct':'✕ Missed')+' • '+esc(r.concept)+'</strong></div>' +
        '<div style="font-weight:700;margin-bottom:8px;">'+esc(r.questionText)+'</div>' +
        (r.codeSnippet ? '<pre class="code"><code>'+esc(r.codeSnippet)+'</code></pre>' : '') +
        '<div class="grid g2" style="font-size:12.5px;margin:8px 0;">' +
        '<div class="badge '+(r.isCorrect?'b-ok':'b-bad')+'" style="font-weight:500;"><strong>Your Answer:</strong> '+esc(r.options[r.chosenIndex] || "Unanswered")+'</div>' +
        '<div class="badge b-ok" style="font-weight:500;"><strong>Correct:</strong> '+esc(r.options[r.correctIndex])+'</div></div>' +
        '<div class="muted" style="font-size:12.5px;"><strong>Explanation:</strong> '+esc(r.explanation)+'</div></div>').join("");

    document.getElementById("rev-retake").onclick = () => { if (activeQuiz) launchQuiz(); else { view = "studio"; render(); } };
    document.getElementById("rev-dash").onclick = () => { view = "dashboard"; render(); };
    document.querySelectorAll("[data-rf]").forEach(el => el.onclick = () => { reviewFilter = el.getAttribute("data-rf"); render(); });
  }

  function renderResources() {
    const q = resFilter.q.trim().toLowerCase();
    const list = PAYLOAD.topics.filter(t => {
      if (resFilter.subject !== "all" && t.subjectId !== resFilter.subject) return false;
      if (!q) return true;
      return (t.name + " " + SUBJECT_MAP[t.subjectId].name + " " + t.concepts.join(" ") + " " + t.resources.books.map(b=>b.title).join(" ") + " " + t.resources.offlineCheatSheet.map(c=>c.heading+" "+c.summary).join(" ")).toLowerCase().includes(q);
    });
    document.getElementById("app").innerHTML =
      '<div class="reveal" style="margin-bottom:16px;"><div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;">Expanded Offline + Online Library</div><h1 style="font-size:28px;">Resource Gallery & Offline Cheat-Sheets</h1></div>' +
      '<div class="card" style="margin-bottom:18px;display:flex;flex-direction:column;gap:12px;">' +
      '<input type="text" id="res-search" value="'+esc(resFilter.q)+'" placeholder="Search books, authors, formulas, pointers, SQL, Nernst, YouTube..." />' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
      '<button class="btn btn-sm '+(resFilter.subject==="all"?"btn-active":"")+'" data-rsub="all">All 10 Subjects</button>' +
      PAYLOAD.subjects.map(s => '<button class="btn btn-sm '+(resFilter.subject===s.id?"btn-owner":"")+'" data-rsub="'+s.id+'">'+esc(s.name.replace("Engineering ",""))+'</button>').join("") +
      '</div></div>' +
      list.map(t => {
        const s = SUBJECT_MAP[t.subjectId];
        return '<div class="card" style="margin-bottom:16px;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">' +
          '<div><div style="font-size:12px;font-weight:700;color:'+s.accentColor+';">'+esc(s.name)+' ('+esc(s.code)+')</div><h3 style="font-size:18px;">'+esc(t.name)+'</h3></div>' +
          '<button class="btn btn-sm btn-brand" data-qtopic="'+t.id+'">Quiz This Topic</button></div>' +
          '<div class="grid g3" style="margin-bottom:12px;font-size:12.5px;">' +
          t.resources.offlineCheatSheet.map(c => '<div style="padding:12px;border-radius:12px;background:rgba(20,184,166,0.08);border:1px solid rgba(20,184,166,0.22);"><strong>'+esc(c.heading)+'</strong><div class="muted" style="margin-top:4px;">'+esc(c.summary)+'</div>'+(c.snippet?'<pre class="code" style="margin-top:6px;padding:8px;font-size:11px;"><code>'+esc(c.snippet)+'</code></pre>':'')+'</div>').join("") +
          '</div>' +
          '<div class="grid g3" style="font-size:12.5px;">' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>Books</strong>'+t.resources.books.map(b => '<div style="margin-top:6px;">'+esc(b.title)+' <span class="muted">('+esc(b.author)+')</span></div>').join("")+'</div>' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>YouTube</strong>'+t.resources.youtube.map(y => '<div style="margin-top:6px;"><a href="https://www.youtube.com/results?search_query='+encodeURIComponent(y.searchQuery)+'" target="_blank" style="color:var(--primary);text-decoration:none;font-weight:600;">'+esc(y.title)+' ↗</a></div>').join("")+'</div>' +
          '<div style="padding:12px;border-radius:12px;background:var(--surface-sub);"><strong>Portals</strong>'+t.resources.links.map(l => '<div style="margin-top:6px;"><a href="'+esc(l.url)+'" target="_blank" style="color:var(--accent);text-decoration:none;font-weight:600;">'+esc(l.title)+' ↗</a></div>').join("")+'</div>' +
          '</div></div>';
      }).join("");

    document.getElementById("res-search").oninput = (e) => { resFilter.q = e.target.value; render(); };
    document.querySelectorAll("[data-rsub]").forEach(el => el.onclick = () => { resFilter.subject = el.getAttribute("data-rsub"); render(); });
    document.querySelectorAll("[data-qtopic]").forEach(el => el.onclick = () => {
      const tid = el.getAttribute("data-qtopic");
      studio.mode = "topic"; studio.topicId = tid; studio.subjectId = TOPIC_MAP[tid].subjectId;
      view = "studio"; render();
    });
  }

  function render() {
    renderNavbar();
    const acc = activeAccount();
    if (!acc || view === "auth") renderAuth();
    else if (view === "dashboard") renderDashboard();
    else if (view === "studio") renderStudio();
    else if (view === "arena") renderArena();
    else if (view === "review") renderReview();
    else if (view === "resources") renderResources();
    else renderDashboard();
  }

  render();
})();
</script>
</body>
</html>`;
}

function main() {
  const html = buildOfflineHtml();
  const publicDir = path.join(ROOT, "public");
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  const publicOut = path.join(publicDir, "Quizora_Offline_Executable.html");
  const rootOut = path.join(ROOT, "Quizora_Offline_Executable.html");

  fs.writeFileSync(publicOut, html, "utf-8");
  fs.writeFileSync(rootOut, html, "utf-8");

  const kb = Math.round(Buffer.byteLength(html, "utf-8") / 1024);
  console.log(`Generated Private Personal-Only Quizora_Offline_Executable.html (${kb} KB) at:`);
  console.log(`  - ${publicOut}`);
  console.log(`  - ${rootOut}`);
  console.log(`  - Subjects: ${SUBJECTS.length}, Topics: ${TOPICS.length}, MCQs: ${BASE_QUESTIONS.length}`);
  console.log(`  - Sample/Teacher/Owner accounts bundled: 0 (strictly personal accounts only)`);
}

main();
