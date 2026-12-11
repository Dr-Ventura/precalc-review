{
const { esc, M, R, grade } = DRVmath;
const REFLECT = "Reflect here if you feel that you need to choose something different - be explicit as to why and how you will answer or approach the same question. OR you can state need to review, or that your responses match mine you can state 'Matched'.";
const LS = 'drv-precalc-u3-exam';
const blank = () => ({ ans: {}, hist: {}, refl: {}, gr: {}, ev: [], fb: {}, done: 0, started: 0 });
let ST = blank();
try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); if (j) ST = Object.assign(blank(), j); } catch (e) {}
const store = window.DRVSTORE || {};
const teacher = store.role === 'teacher' || new URLSearchParams(location.search).has('teacher');
let preview = false;
const $ = (s, el = document) => el.querySelector(s);
const QS = EXAM.qs; QS.forEach((q, i) => { q.num = i + 1; if (q.type === 'graph') q.parts = [{ l: '', t: 'graph' }]; });
const byId = Object.fromEntries(QS.map(q => [q.id, q]));
const keys = q => q.parts.map((p, i) => q.id + '_' + i);
const keyText = p => p.t === 'text' ? esc(p.k) : p.k === 'undefined' ? 'undefined / DNE' : M(p.show || p.k);
const isT = () => teacher && !preview;

/* ---------- π labels ---------- */
function piLabel(v) {
  if (Math.abs(v) < 1e-9) return '0';
  for (const d of [1, 2, 3, 4, 6, 8, 12]) {
    const n = Math.round(v * d); if (Math.abs(v * d - n) > 1e-6) continue;
    const g = (a, b) => b ? g(b, a % b) : a, k = g(Math.abs(n), d), N = n / k, D = d / k;
    const s = N < 0 ? '−' : '', a = Math.abs(N);
    return s + (a === 1 ? '' : a) + 'π' + (D === 1 ? '' : '/' + D);
  }
  return v.toFixed(2);
}

let saveT;
function persist(now) {
  try { localStorage.setItem(LS, JSON.stringify(ST)); } catch (e) {}
  clearTimeout(saveT); saveT = setTimeout(() => store.save && store.save({ ...ST, ev: ST.ev.slice(-600) }, 'exam'), now ? 0 : 1200);
  if (teacher) { clearTimeout(persist.d); persist.d = setTimeout(() => { if (!document.activeElement || !document.activeElement.closest('#tsum')) summary(); }, 400); }
}
function log(e, q, x, star) { ST.ev.push({ e, q: q || '', x: x || '', s: star ? 1 : 0, ts: Date.now() }); if (ST.ev.length > 600) ST.ev.splice(0, ST.ev.length - 600); persist(); }

/* ---------- grading ---------- */
function gradeGraph(q, gr) {
  const g = q.g, p = (gr && gr.p) || [], a = (gr && gr.a) || [];
  const xs = p.map(([i, y]) => [g.xmin + i * g.xstep, y]), ax = a.map(i => g.xmin + i * g.xstep);
  const near = (u, v) => Math.abs(u - v) < 1e-6;
  const missing = g.pts.filter(([x, y]) => !xs.some(([u, v]) => near(u, x) && Math.abs(v - y) < 0.01));
  const wrong = xs.filter(([x, y]) => g.asy.some(s => near(s, x)) || Math.abs(g.f(x * Math.PI) - y) > 0.26);
  const asyOk = ax.length === g.asy.length && g.asy.every(s => ax.some(u => near(u, s)));
  const ok = !missing.length && !wrong.length && asyOk;
  const msg = ok ? '' : [missing.length ? `${missing.length} key point${missing.length > 1 ? 's' : ''} missing` : '', wrong.length ? `${wrong.length} point${wrong.length > 1 ? 's' : ''} not on the graph` : '', !asyOk ? 'asymptotes not right' : ''].filter(Boolean).join(' · ');
  return [{ st: p.length || a.length ? (ok ? 'ok' : 'no') : 'empty', msg }];
}
function gradeQ(q, vals, rec) {
  if (q.type === 'graph') return gradeGraph(q, ((rec || ST).gr || {})[q.id]);
  const res = q.parts.map((p, i) => grade(p, vals[i]));
  const set = q.unordered === true ? q.parts.map((_, i) => i) : Array.isArray(q.unordered) ? q.unordered : null;
  if (set) {
    const used = new Set();
    set.forEach(i => {
      const j = set.find(j => !used.has(j) && grade(q.parts[j], vals[i]).st === 'ok');
      if (j !== undefined) { used.add(j); res[i] = { st: 'ok' }; } else res[i] = vals[i] && String(vals[i]).trim() ? { st: 'no' } : { st: 'empty' };
    });
  }
  return res;
}
const val = k => { const f = document.getElementById('f_' + k); return f ? f.value : (ST.ans[k] || ''); };
const answered = (q, rec = ST) => q.type === 'graph' ? (((rec.gr || {})[q.id] || {}).p || []).length >= q.g.pts.length : keys(q).every(k => String((rec.ans || {})[k] || '').trim());
const allDone = () => QS.every(q => answered(q));

/* ---------- static graph for "write the equation" ---------- */
function graphSVG(g) {
  const W = 520, H = 240, x0 = -Math.PI / 2, x1 = 2.5 * Math.PI, pad = 34;
  const X = x => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), Y = y => 12 + (g.ymax + 1 - y) / (g.ymax - g.ymin + 2) * (H - 40);
  let s = '';
  for (let k = -1; k <= 5; k++) { const x = X(k * Math.PI / 2); s += `<line x1="${x}" y1="8" x2="${x}" y2="${H - 26}" stroke="var(--line)"/><text x="${x}" y="${H - 8}" text-anchor="middle" class="gt">${piLabel(k / 2)}</text>`; }
  for (let y = g.ymin - 1; y <= g.ymax + 1; y++) s += `<line x1="${pad}" y1="${Y(y)}" x2="${W - pad}" y2="${Y(y)}" stroke="${y === 0 ? 'var(--mu)' : 'var(--line)'}" stroke-width="${y === 0 ? 1.5 : 1}"/><text x="${pad - 8}" y="${Y(y) + 4}" text-anchor="end" class="gt">${y < 0 ? '−' + (-y) : y}</text>`;
  s += `<line x1="${X(0)}" y1="8" x2="${X(0)}" y2="${H - 26}" stroke="var(--mu)" stroke-width="1.5"/>`;
  let d = ''; for (let i = 0; i <= 300; i++) { const x = x0 + (x1 - x0) * i / 300; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(g.f(x)).toFixed(1); }
  s += `<path d="${d}" fill="none" stroke="var(--x)" stroke-width="3"/>`;
  return `<div class="graph scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graph of a sinusoid">${s}</svg></div>`;
}

/* ---------- interactive graphing grid ---------- */
const GW = 560, GH = 340, GL = 46, GR = 16, GT = 14, GB = 34;
const gmode = {};
function gx(g, x) { return GL + (x - g.xmin) / (g.xmax - g.xmin) * (GW - GL - GR); }
function gy(g, y) { return GT + (g.ymax - y) / (g.ymax - g.ymin) * (GH - GT - GB); }
function catmull(P) {
  if (P.length < 2) return '';
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
function drawGraph(q, showKey) {
  const g = q.g, sv = $(`[data-gsvg="${q.id}"]`); if (!sv) return;
  const rec = isT() && store.record ? store.record() : ST;
  const gr = (rec.gr || {})[q.id] || { p: [], a: [] };
  const n = Math.round((g.xmax - g.xmin) / g.xstep);
  let s = '';
  for (let i = 0; i <= n; i++) { const xv = g.xmin + i * g.xstep, X = gx(g, xv); s += `<line x1="${X}" y1="${GT}" x2="${X}" y2="${GH - GB}" stroke="${Math.abs(xv) < 1e-9 ? 'var(--mu)' : 'var(--line)'}" stroke-width="${Math.abs(xv) < 1e-9 ? 1.6 : 1}"/><text x="${X}" y="${GH - 12}" text-anchor="middle" class="gt">${piLabel(xv)}</text>`; }
  for (let y = Math.ceil(g.ymin); y <= g.ymax; y++) { const Y = gy(g, y); s += `<line x1="${GL}" y1="${Y}" x2="${GW - GR}" y2="${Y}" stroke="${y === 0 ? 'var(--mu)' : 'var(--line)'}" stroke-width="${y === 0 ? 1.6 : 1}"/><text x="${GL - 8}" y="${Y + 4}" text-anchor="end" class="gt">${y < 0 ? '−' + (-y) : y}</text>`; }
  if (showKey) {
    let d = '', pen = false;
    for (let i = 0; i <= 600; i++) { const xv = g.xmin + (g.xmax - g.xmin) * i / 600, yv = g.f(xv * Math.PI); if (!isFinite(yv) || yv > g.ymax + 2 || yv < g.ymin - 2) { pen = false; continue; } d += (pen ? 'L' : 'M') + gx(g, xv).toFixed(1) + ' ' + gy(g, Math.max(g.ymin - 1, Math.min(g.ymax + 1, yv))).toFixed(1); pen = true; }
    s += `<path d="${d}" fill="none" stroke="var(--ok)" stroke-width="3" opacity=".55" clip-path="url(#clip_${q.id})"/>`;
    g.asy.forEach(a => s += `<line x1="${gx(g, a)}" y1="${GT}" x2="${gx(g, a)}" y2="${GH - GB}" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="3 5" opacity=".7"/>`);
    g.pts.forEach(([x, y]) => s += `<circle cx="${gx(g, x)}" cy="${gy(g, y)}" r="12" fill="none" stroke="var(--ok)" stroke-width="2.5"/>`);
  }
  gr.a.forEach(i => { const X = gx(g, g.xmin + i * g.xstep); s += `<line x1="${X}" y1="${GT}" x2="${X}" y2="${GH - GB}" stroke="var(--y)" stroke-width="3" stroke-dasharray="9 7"/>`; });
  const asyX = gr.a.map(i => g.xmin + i * g.xstep).sort((u, v) => u - v);
  const pts = gr.p.map(([i, y]) => [g.xmin + i * g.xstep, y]).sort((u, v) => u[0] - v[0]);
  const bounds = [-1e9, ...asyX, 1e9];
  for (let b = 0; b < bounds.length - 1; b++) { const seg = pts.filter(([x]) => x > bounds[b] + 1e-9 && x < bounds[b + 1] - 1e-9).map(([x, y]) => [gx(g, x), gy(g, y)]); s += `<path d="${catmull(seg)}" fill="none" stroke="var(--x)" stroke-width="3"/>`; }
  pts.forEach(([x, y]) => s += `<circle cx="${gx(g, x)}" cy="${gy(g, y)}" r="7" fill="var(--x)" stroke="var(--card)" stroke-width="2"/>`);
  sv.innerHTML = `<defs><clipPath id="clip_${q.id}"><rect x="${GL}" y="${GT}" width="${GW - GL - GR}" height="${GH - GT - GB}"/></clipPath></defs>${s}`;
}
function graphHTML(q) {
  return `<div class="gq"><div class="gtools"><button class="chip on" data-gm="${q.id}:pt">● Point</button><button class="chip" data-gm="${q.id}:asy">┆ Asymptote</button><button class="chip" data-gclear="${q.id}">Clear</button><span class="ghelp">Click a grid point to place a point. Click it again to remove it. Points connect into a curve; asymptotes break the curve.</span></div>
    <div class="gbox"><svg viewBox="0 0 ${GW} ${GH}" data-gsvg="${q.id}" role="img" aria-label="Graphing grid"></svg></div><div class="gfb" data-gfb="${q.id}"></div></div>`;
}
function graphClick(q, ev) {
  if (isT()) return;
  const g = q.g, sv = ev.currentTarget, r = sv.getBoundingClientRect();
  const sx = (ev.clientX - r.left) / r.width * GW, sy = (ev.clientY - r.top) / r.height * GH;
  const xv = g.xmin + (sx - GL) / (GW - GL - GR) * (g.xmax - g.xmin), yv = g.ymax - (sy - GT) / (GH - GT - GB) * (g.ymax - g.ymin);
  const i = Math.round((xv - g.xmin) / g.xstep), n = Math.round((g.xmax - g.xmin) / g.xstep); if (i < 0 || i > n) return;
  const y = Math.max(g.ymin, Math.min(g.ymax, Math.round(yv * 2) / 2));
  const gr = ST.gr[q.id] || (ST.gr[q.id] = { p: [], a: [] });
  const xl = piLabel(g.xmin + i * g.xstep);
  if ((gmode[q.id] || 'pt') === 'asy') {
    const k = gr.a.indexOf(i); if (k >= 0) { gr.a.splice(k, 1); log('graph: removed asymptote', q.id, `x = ${xl}`, true); } else { gr.a.push(i); log('graph: drew asymptote', q.id, `x = ${xl}`); }
  } else {
    const k = gr.p.findIndex(([u]) => u === i);
    if (k >= 0 && Math.abs(gr.p[k][1] - y) < 0.01) { gr.p.splice(k, 1); log('graph: removed point', q.id, `(${xl}, ${y})`, true); }
    else if (k >= 0) { const old = gr.p[k][1]; gr.p[k] = [i, y]; log('graph: moved point', q.id, `(${xl}, ${old}) → (${xl}, ${y})`, true); }
    else { gr.p.push([i, y]); log('graph: placed point', q.id, `(${xl}, ${y})`); }
  }
  persist(true); drawGraph(q, !!ST.done); refresh();
}

/* ---------- page ---------- */
function partHTML(q, p, i) {
  const k = q.id + '_' + i;
  const f = p.t === 'text' ? `<input id="f_${k}" class="txt ans" data-k="${k}" autocomplete="off" spellcheck="false">` : `<span class="slot" data-k="${k}"></span>`;
  return `<div class="part" data-part="${k}"><label for="f_${k}">${R(p.l)}</label><div class="fw">${f}<span class="mark" data-mark="${k}"></span></div></div>`;
}
const stepsHTML = sol => `<ol class="steps wide">${sol.map((st, i) => `<li class="c${i % 4}"><span class="sn">Step ${i + 1}</span><span class="why">${R(st[0])}</span><span class="wm">${M(st[1])}</span></li>`).join('<li class="arr" aria-hidden="true">⬇</li>')}</ol>`;
const tpHTML = tp => tp && tp.length ? `<div class="tnote"><b>Talking points</b>${tp.map(([a, b]) => `<p><b>He may ask:</b> ${esc(a)}<br><b>You can say:</b> ${esc(b)}</p>`).join('')}</div>` : '';
function guideHTML(d) {
  const G0 = EXAM.guides[d]; if (!G0) return '';
  return `<details class="guide" data-guide="${d}"><summary>How to solve Day ${d} problems <span class="lock">Opens after you finish the exam</span></summary>
    <div class="gin"><ol class="how">${G0.how.map(h => `<li>${R(h)}</li>`).join('')}</ol>
    <p class="traps"><b>Watch out for:</b> ${G0.traps.map(t => R(t)).join(' &nbsp;·&nbsp; ')}</p>${tpHTML(G0.tp)}</div></details>`;
}
function qHTML(q, first) {
  return `${first ? `<h3 class="dayh"><span>Day ${q.day}</span>${esc(EXAM.days[q.day])}</h3>${guideHTML(q.day)}` : ''}
  <article class="q" id="${q.id}" data-q="${q.id}">
    <header class="qh"><span class="qn">${q.num}</span><p class="qp">${R(q.p)}</p><span class="stk" data-stk="${q.id}"></span></header>
    ${q.graph ? graphSVG(q.graph) : ''}
    ${q.type === 'graph' ? graphHTML(q) : `<div class="parts">${q.parts.map((p, i) => partHTML(q, p, i)).join('')}</div>`}
    <div class="tacts"><button class="btn" data-tcheck="${q.id}">Check</button><button class="btn" data-tsol="${q.id}">Key & worked solution</button></div>
    ${tpHTML(q.tp)}
    <div class="after" data-after="${q.id}" hidden>
      <div class="solbox">${q.type === 'graph' ? '<p class="final"><b>Answer:</b> the green curve, circled key points and dashed asymptotes on the grid above.</p>' : `<p class="final"><b>Answer:</b> ${q.parts.map(keyText).join(' &nbsp;·&nbsp; ')}</p>`}<h4>Worked solution</h4>${stepsHTML(q.sol)}</div>
      <label class="refl"><span>${esc(REFLECT)}</span><textarea data-refl="${q.id}" rows="3"></textarea></label>
    </div>
    <div class="fbshow" data-fbs="${q.id}" hidden></div>
  </article>`;
}
function render() {
  let lastDay = 0;
  const ng = QS.filter(q => q.type === 'graph').length;
  $('#app').innerHTML = `
  <header class="top"><div class="tw"><div class="brand"><span class="logo" aria-hidden="true">θ</span><span><b>Precalculus Review</b><small>${esc(EXAM.title)}</small></span></div>
    <div class="tools"><a class="btn ghost" href="./">Lessons</a>${teacher ? '<button class="btn" id="pv">Student preview</button>' : ''}</div></div>
    <div class="tw prog"><div class="sbar"><span id="pbar"></span></div><span id="ptxt"></span></div></header>
  <section class="band exhero"><div>
    <h1>${esc(EXAM.title)}</h1>
    <p class="lede">${QS.length} questions from the Unit 3 day sheets (Days 1–6 and 8–11), including ${ng} graphs, like the real test. Take your time and show your thinking on paper.</p>
    <ul class="rules"><li><b>No hints or checks while you work.</b> This tells us what you already know, so we know what to review.</li>
    <li><b>Your answers save as you type.</b> You can come back and change them.</li>
    <li><b>When every question has an answer,</b> your score, the answers, the detailed worked solutions and a "How to solve" guide for each day open, with a box to reflect on each question.</li>
    <li>Type math with the keyboard that pops up: <span class="kbd">a/b</span> fraction, <span class="kbd">√</span> radical, <span class="kbd">π</span> pi. For inverses type <code>arcsin</code> or use sin then the exponent −1. Write <b>DNE</b> or <b>undefined</b> when a value does not exist.</li>
    <li><b>Graphs:</b> click the grid to place key points (click again to remove). Switch to <b>Asymptote</b> to draw dashed vertical lines.</li></ul>
    <div class="score card" id="score" hidden></div>
  </div></section>
  <section class="band exam"><div class="exq">${QS.map(q => { const f = q.day !== lastDay; lastDay = q.day; return qHTML(q, f); }).join('')}</div>
  <div class="card tsum" id="tsum" ${teacher ? '' : 'hidden'}></div></section>
  <footer class="band foot"><p>Dr. Ventura · Precalculus review · Unit 3 practice exam</p></footer>`;
  document.body.classList.toggle('is-teacher', isT());
  QS.forEach(q => { const r = $(`[data-refl="${q.id}"]`); if (ST.refl[q.id]) r.value = ST.refl[q.id]; if (q.type === 'graph') { drawGraph(q, false); $(`[data-gsvg="${q.id}"]`).addEventListener('click', e => graphClick(q, e)); } });
  document.querySelectorAll('input.txt[data-k]').forEach(f => { f.value = ST.ans[f.dataset.k] || ''; wire(f); });
  mount(false); refresh(); paintFb(); guides();
}
function guides() { document.querySelectorAll('.guide').forEach(d => { const open = ST.done || isT(); d.classList.toggle('locked', !open); if (!open) d.open = false; }); }
function mount(useMath) {
  document.querySelectorAll('.slot').forEach(sl => {
    const k = sl.dataset.k; let f;
    if (useMath) { f = document.createElement('math-field'); f.setAttribute('math-virtual-keyboard-policy', 'auto'); f.smartFence = true; }
    else { f = document.createElement('input'); f.className = 'txt'; f.autocomplete = 'off'; f.spellcheck = false; f.placeholder = 'e.g. 2pi/3'; }
    f.id = 'f_' + k; f.dataset.k = k; f.classList.add('ans'); sl.replaceWith(f); f.value = ST.ans[k] || ''; wire(f);
  });
}
const timers = {};
function wire(f) {
  if (f._w) return; f._w = 1;
  f.addEventListener('input', () => { const k = f.dataset.k; ST.ans[k] = f.value; persist(); clearTimeout(timers[k]); timers[k] = setTimeout(() => record(k), 1800); refresh(); });
  f.addEventListener('blur', () => record(f.dataset.k));
  f.addEventListener('paste', () => log('pasted into an answer', f.dataset.k.split('_')[0]));
}
function record(k) {
  clearTimeout(timers[k]);
  const v = String(ST.ans[k] || '').trim(), h = ST.hist[k] || (ST.hist[k] = []);
  if (v === (h[h.length - 1] || '')) return;
  const changed = h.length > 0; h.push(v);
  const q = byId[k.split('_')[0]]; if (!q) return; const i = +k.split('_')[1];
  log(changed ? 'changed answer' : 'answered', q.id, `part ${i + 1}: ${v}`, changed);
  persist(true);
}
function refresh() {
  const n = QS.filter(q => answered(q)).length;
  $('#pbar').style.width = (n / QS.length * 100) + '%'; $('#ptxt').textContent = `${n} of ${QS.length} answered`;
  QS.forEach(q => document.getElementById(q.id).classList.toggle('filled', answered(q)));
  if (!ST.done && allDone()) { Object.keys(ST.ans).forEach(record); ST.done = Date.now(); log('finished: all questions answered'); persist(true); guides(); }
  if (ST.done) reveal();
  if (teacher) summary();
}
function showMarks(q, res) {
  if (q.type === 'graph') { const r = res[0], fb = $(`[data-gfb="${q.id}"]`); fb.className = 'gfb ' + (r.st === 'ok' ? 'ok' : r.st === 'no' ? 'no' : ''); fb.textContent = r.st === 'ok' ? '✓ Correct graph' : r.st === 'no' ? '✗ ' + r.msg : ''; drawGraph(q, true); return; }
  res.forEach((r, i) => { const k = q.id + '_' + i, pt = $(`[data-part="${k}"]`); pt.classList.remove('ok', 'no', 'close'); if (r.st !== 'empty') pt.classList.add(r.st === 'ok' ? 'ok' : 'no'); $(`[data-mark="${k}"]`).textContent = r.st === 'empty' ? '' : r.st === 'ok' ? '✓' : '✗'; });
}
function reveal() {
  let ok = 0;
  QS.forEach(q => { const res = gradeQ(q, keys(q).map(val)); const all = res.every(r => r.st === 'ok'); showMarks(q, res); $(`[data-after="${q.id}"]`).hidden = false; document.getElementById(q.id).classList.toggle('done', all); if (all) ok++; });
  const sc = $('#score'); sc.hidden = false;
  sc.innerHTML = `<h2>Your score: ${ok} / ${QS.length}</h2><div class="sbar"><span style="width:${ok / QS.length * 100}%"></span></div><p>Green questions are correct. For each question, read the worked solution and write in the reflection box. Open the <b>How to solve</b> guide at the top of each day you missed.</p>`;
}
function summary() {
  const el = $('#tsum'); if (!el) return;
  const rec = store.record ? store.record() : ST;
  let ok = 0, n = 0;
  const rows = QS.map(q => {
    const vals = keys(q).map(k => (rec.ans || {})[k] || ''); const res = gradeQ(q, vals, rec); const all = res.every(r => r.st === 'ok');
    const any = q.type === 'graph' ? res[0].st !== 'empty' : vals.some(v => String(v).trim());
    if (any) n++; if (all) ok++;
    let shown;
    if (q.type === 'graph') { const gr = (rec.gr || {})[q.id] || { p: [], a: [] }; shown = any ? esc(gr.p.map(([i, y]) => `(${piLabel(q.g.xmin + i * q.g.xstep)}, ${y})`).join(' ') + (gr.a.length ? ' · asymptotes x = ' + gr.a.map(i => piLabel(q.g.xmin + i * q.g.xstep)).join(', ') : '')) : '<span class="mu">—</span>'; }
    else shown = any ? vals.map((v, i) => q.parts[i].t === 'text' ? esc(v) : (v ? M(v) : '—')).join(' , ') : '<span class="mu">—</span>';
    const star = keys(q).some(k => ((rec.hist || {})[k] || []).length > 1) || (rec.ev || []).some(e => e.s && e.q === q.id);
    const key = q.type === 'graph' ? esc(q.g.pts.map(([x, y]) => `(${piLabel(x)}, ${y})`).join(' ') + (q.g.asy.length ? ' · asymptotes x = ' + q.g.asy.map(piLabel).join(', ') : '')) : q.parts.map(keyText).join(' , ');
    return `<tr><td>${q.num}</td><td>${shown}${star ? ' <span class="star">★</span>' : ''}${(rec.refl || {})[q.id] ? `<div class="mu small">Reflection: ${esc(rec.refl[q.id])}</div>` : ''}</td><td>${!any ? '—' : all ? '✅' : res.map(r => r.st === 'ok' ? '✅' : '❌').join('')}</td><td class="key">${key}</td></tr>`;
  }).join('');
  const ev = (rec.ev || []).slice().reverse().map(e => `<li>${e.s ? '<span class="star">★</span> ' : ''}<time>${new Date(e.ts).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' })}</time> ${esc(e.e)}${e.q && byId[e.q] ? ` · <b>#${byId[e.q].num}</b>` : ''}${e.x ? ` · <span class="mu">${esc(e.x)}</span>` : ''}</li>`).join('');
  el.innerHTML = `<p class="tv">Teacher view · answers are saved for the student only</p>
    <div class="scroll"><table class="dt"><thead><tr><th>#</th><th>Answer</th><th>Auto-check</th><th>Key</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="auto">Auto score: <b>${ok} / ${QS.length}</b> (${n} answered)${rec.done ? ` · finished ${new Date(rec.done).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : ''}</p>
    <details class="pbp" open><summary>Play-by-play (Eastern time; ★ = changed answer)</summary><ol>${ev || '<li class="mu">Nothing yet.</li>'}</ol></details>`;
}
function paintFb() {
  const fb = ((store.record ? store.record() : ST).fb) || ST.fb || {};
  QS.forEach(q => { const f = fb[q.id], box = $(`[data-fbs="${q.id}"]`), st = $(`[data-stk="${q.id}"]`); st.textContent = f && f.stk === 'star' ? '⭐ Correct' : f && f.stk === 'revisit' ? '🔁 Revisit' : ''; st.className = 'stk ' + (f && f.stk || ''); if (f && f.txt) { box.hidden = false; box.innerHTML = `<b>Dr. V:</b> ${esc(f.txt)}`; } else box.hidden = true; });
}

document.addEventListener('click', e => {
  const sm = e.target.closest('.guide.locked > summary'); if (sm) { e.preventDefault(); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tcheck) { const q = byId[b.dataset.tcheck]; showMarks(q, gradeQ(q, keys(q).map(val), store.record ? store.record() : ST)); }
  else if (b.dataset.tsol) { const a = $(`[data-after="${b.dataset.tsol}"]`); a.hidden = !a.hidden; const q = byId[b.dataset.tsol]; if (q.type === 'graph') drawGraph(q, !a.hidden); }
  else if (b.dataset.gm) { const [id, m] = b.dataset.gm.split(':'); gmode[id] = m; b.parentElement.querySelectorAll('[data-gm]').forEach(c => c.classList.toggle('on', c === b)); }
  else if (b.dataset.gclear) { const id = b.dataset.gclear; if (isT()) return; if (ST.gr[id] && (ST.gr[id].p.length || ST.gr[id].a.length)) { ST.gr[id] = { p: [], a: [] }; log('graph: cleared', id, '', true); persist(true); drawGraph(byId[id], !!ST.done); refresh(); } }
  else if (b.id === 'pv') { preview = !preview; b.textContent = preview ? 'Back to teacher view' : 'Student preview'; document.body.classList.toggle('is-teacher', isT()); $('#tsum').hidden = preview; guides(); }
});
document.addEventListener('input', e => { const r = e.target.dataset && e.target.dataset.refl; if (r) { ST.refl[r] = e.target.value; persist(); } });
document.addEventListener('visibilitychange', () => log(document.hidden ? 'left the exam (other tab or app)' : 'came back to the exam'));
window.addEventListener('blur', () => { if (!document.hidden) log('clicked outside the exam window'); });
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('guide') && e.target.open && !isT()) log('opened the How to solve guide', '', 'Day ' + e.target.dataset.guide); }, true);

window.DRVEXAM = { refresh: () => { summary(); paintFb(); QS.filter(q => q.type === 'graph').forEach(q => drawGraph(q, !!ST.done)); } };
render();
if (!ST.started) { ST.started = Date.now(); log('started the exam'); } else log('opened the exam');
const ml = document.createElement('script');
ml.src = 'https://cdn.jsdelivr.net/npm/mathlive@0.98.6/dist/mathlive.min.js';
ml.onload = () => { try { MathfieldElement.soundsDirectory = null; } catch (e) {} document.querySelectorAll('input.ans').forEach(inp => { const [qid, i] = inp.dataset.k.split('_'), p = byId[qid].parts[+i]; if (p.t !== 'text') { const sp = document.createElement('span'); sp.className = 'slot'; sp.dataset.k = inp.dataset.k; inp.replaceWith(sp); } }); mount(true); if (ST.done) reveal(); };
document.head.appendChild(ml);
}
