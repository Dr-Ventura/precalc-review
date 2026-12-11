{
const { esc, M, R, grade } = DRVmath;
const REFLECT = "Reflect here if you feel that you need to choose something different - be explicit as to why and how you will answer or approach the same question. OR you can state need to review, or that your responses match mine you can state 'Matched'.";
const LS = 'drv-precalc-u3-exam';
const blank = () => ({ ans: {}, hist: {}, refl: {}, ev: [], fb: {}, done: 0, started: 0 });
let ST = blank();
try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); if (j) ST = Object.assign(blank(), j); } catch (e) {}
const store = window.DRVSTORE || {};
const teacher = store.role === 'teacher' || new URLSearchParams(location.search).has('teacher');
let preview = false;
const $ = (s, el = document) => el.querySelector(s);
const QS = EXAM.qs; QS.forEach((q, i) => q.num = i + 1);
const byId = Object.fromEntries(QS.map(q => [q.id, q]));
const keys = q => q.parts.map((p, i) => q.id + '_' + i);
const keyText = p => p.t === 'text' ? esc(p.k) : p.k === 'undefined' ? 'undefined / DNE' : M(p.show || p.k);

let saveT;
function persist(now) {
  try { localStorage.setItem(LS, JSON.stringify(ST)); } catch (e) {}
  clearTimeout(saveT); saveT = setTimeout(() => store.save && store.save({ ...ST, ev: ST.ev.slice(-600) }, 'exam'), now ? 0 : 1200);
  if (teacher) { clearTimeout(persist.d); persist.d = setTimeout(() => { if (!document.activeElement || !document.activeElement.closest('#tsum')) summary(); }, 400); }
}
function log(e, q, x, star) { ST.ev.push({ e, q: q || '', x: x || '', s: star ? 1 : 0, ts: Date.now() }); if (ST.ev.length > 600) ST.ev.splice(0, ST.ev.length - 600); persist(); }

/* grade a whole question; "unordered" parts may be answered in any order */
function gradeQ(q, vals) {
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
const answered = q => keys(q).every(k => String(ST.ans[k] || '').trim());
const allDone = () => QS.every(answered);

function graphSVG(g) {
  const W = 520, H = 240, x0 = -Math.PI / 2, x1 = 2.5 * Math.PI, pad = 34;
  const X = x => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), Y = y => 12 + (g.ymax + 1 - y) / (g.ymax - g.ymin + 2) * (H - 40);
  let s = '';
  for (let k = -1; k <= 5; k++) { const x = X(k * Math.PI / 2); s += `<line x1="${x}" y1="8" x2="${x}" y2="${H - 26}" stroke="var(--line)"/>`; s += `<text x="${x}" y="${H - 8}" text-anchor="middle" class="gt">${['−π/2', '0', 'π/2', 'π', '3π/2', '2π', '5π/2'][k + 1]}</text>`; }
  for (let y = g.ymin - 1; y <= g.ymax + 1; y++) { s += `<line x1="${pad}" y1="${Y(y)}" x2="${W - pad}" y2="${Y(y)}" stroke="${y === 0 ? 'var(--mu)' : 'var(--line)'}" stroke-width="${y === 0 ? 1.5 : 1}"/>`; s += `<text x="${pad - 8}" y="${Y(y) + 4}" text-anchor="end" class="gt">${y < 0 ? '−' + (-y) : y}</text>`; }
  s += `<line x1="${X(0)}" y1="8" x2="${X(0)}" y2="${H - 26}" stroke="var(--mu)" stroke-width="1.5"/>`;
  let d = ''; for (let i = 0; i <= 300; i++) { const x = x0 + (x1 - x0) * i / 300; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(g.f(x)).toFixed(1); }
  s += `<path d="${d}" fill="none" stroke="var(--x)" stroke-width="3"/>`;
  return `<div class="graph scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graph of a sinusoid">${s}</svg></div>`;
}
function partHTML(q, p, i) {
  const k = q.id + '_' + i;
  const f = p.t === 'text' ? `<input id="f_${k}" class="txt ans" data-k="${k}" autocomplete="off" spellcheck="false">` : `<span class="slot" data-k="${k}"></span>`;
  return `<div class="part" data-part="${k}"><label for="f_${k}">${R(p.l)}</label><div class="fw">${f}<span class="mark" data-mark="${k}"></span></div></div>`;
}
function qHTML(q, first) {
  return `${first ? `<h3 class="dayh"><span>Day ${q.day}</span>${esc(EXAM.days[q.day])}</h3>` : ''}
  <article class="q" id="${q.id}" data-q="${q.id}">
    <header class="qh"><span class="qn">${q.num}</span><p class="qp">${R(q.p)}</p><span class="stk" data-stk="${q.id}"></span></header>
    ${q.graph ? graphSVG(q.graph) : ''}
    <div class="parts">${q.parts.map((p, i) => partHTML(q, p, i)).join('')}</div>
    <div class="tacts"><button class="btn" data-tcheck="${q.id}">Check</button><button class="btn" data-tsol="${q.id}">Key & worked solution</button></div>
    <div class="after" data-after="${q.id}" hidden>
      <div class="solbox"><p class="final"><b>Answer:</b> ${q.parts.map(keyText).join(' &nbsp;·&nbsp; ')}</p><ol class="steps">${q.sol.map((st, i) => `<li class="c${i % 4}"><span class="why">${R(st[0])}</span><span class="wm">${M(st[1])}</span></li>`).join('<li class="arr" aria-hidden="true">⬇</li>')}</ol></div>
      <label class="refl"><span>${esc(REFLECT)}</span><textarea data-refl="${q.id}" rows="3"></textarea></label>
    </div>
    <div class="fbshow" data-fbs="${q.id}" hidden></div>
  </article>`;
}
function render() {
  let lastDay = 0;
  $('#app').innerHTML = `
  <header class="top"><div class="tw"><div class="brand"><span class="logo" aria-hidden="true">θ</span><span><b>Precalculus Review</b><small>${esc(EXAM.title)}</small></span></div>
    <div class="tools"><a class="btn ghost" href="./">Lessons</a>${teacher ? '<button class="btn" id="pv">Student preview</button>' : ''}</div></div>
    <div class="tw prog"><div class="sbar"><span id="pbar"></span></div><span id="ptxt"></span></div></header>
  <section class="band exhero"><div>
    <h1>${esc(EXAM.title)}</h1>
    <p class="lede">${QS.length} questions from the Unit 3 day sheets (Days 1–6 and 8–11), like the real test. Take your time and show your thinking on paper.</p>
    <ul class="rules"><li><b>No hints or checks while you work.</b> This tells us what you already know, so we know what to review.</li>
    <li><b>Your answers save as you type.</b> You can come back and change them.</li>
    <li><b>When every question has an answer,</b> your score, the answers and the worked solutions open, with a box to reflect on each one.</li>
    <li>Type math with the keyboard that pops up: <span class="kbd">a/b</span> fraction, <span class="kbd">√</span> radical, <span class="kbd">π</span> pi. For inverses type <code>arcsin</code> or use sin then the exponent −1. Write <b>DNE</b> or <b>undefined</b> when a value does not exist.</li></ul>
    <div class="score card" id="score" hidden></div>
  </div></section>
  <section class="band exam"><div class="exq">${QS.map(q => { const f = q.day !== lastDay; lastDay = q.day; return qHTML(q, f); }).join('')}</div>
  <div class="card tsum" id="tsum" ${teacher ? '' : 'hidden'}></div></section>
  <footer class="band foot"><p>Dr. Ventura · Precalculus review · Unit 3 practice exam</p></footer>`;
  document.body.classList.toggle('is-teacher', teacher && !preview);
  QS.forEach(q => { const r = $(`[data-refl="${q.id}"]`); if (ST.refl[q.id]) r.value = ST.refl[q.id]; });
  document.querySelectorAll('input.txt[data-k]').forEach(f => { f.value = ST.ans[f.dataset.k] || ''; wire(f); });
  mount(false); refresh(); paintFb();
}
let mathReady = false;
function mount(useMath) {
  document.querySelectorAll('.slot').forEach(sl => {
    const k = sl.dataset.k; let f;
    if (useMath) { f = document.createElement('math-field'); f.setAttribute('math-virtual-keyboard-policy', 'auto'); f.smartFence = true; }
    else { f = document.createElement('input'); f.className = 'txt'; f.autocomplete = 'off'; f.spellcheck = false; f.placeholder = 'e.g. 2pi/3'; }
    f.id = 'f_' + k; f.dataset.k = k; f.classList.add('ans'); sl.replaceWith(f); f.value = ST.ans[k] || ''; wire(f);
  });
}
const lastLogged = {}; const timers = {};
function wire(f) {
  if (f._w) return; f._w = 1;
  f.addEventListener('input', () => {
    const k = f.dataset.k; ST.ans[k] = f.value; persist();
    clearTimeout(timers[k]); timers[k] = setTimeout(() => record(k), 1800);
    refresh();
  });
  f.addEventListener('blur', () => record(f.dataset.k));
  f.addEventListener('paste', () => log('pasted into an answer', f.dataset.k.split('_')[0]));
}
function record(k) {
  clearTimeout(timers[k]);
  const v = String(ST.ans[k] || '').trim(), h = ST.hist[k] || (ST.hist[k] = []);
  if (v === (h[h.length - 1] || '')) return;
  const changed = h.length > 0; h.push(v);
  const q = byId[k.split('_')[0]], i = +k.split('_')[1];
  log(changed ? 'changed answer' : 'answered', q.id, `part ${i + 1}: ${v}`, changed);
  persist(true);
}
function refresh() {
  const n = QS.filter(answered).length;
  $('#pbar').style.width = (n / QS.length * 100) + '%'; $('#ptxt').textContent = `${n} of ${QS.length} answered`;
  QS.forEach(q => document.getElementById(q.id).classList.toggle('filled', answered(q)));
  if (!ST.done && allDone()) { Object.keys(ST.ans).forEach(record); ST.done = Date.now(); log('finished: all questions answered'); persist(true); }
  if (ST.done) reveal();
  if (teacher) summary();
}
function reveal(force) {
  let ok = 0, tot = 0;
  QS.forEach(q => {
    const res = gradeQ(q, keys(q).map(val)); const all = res.every(r => r.st === 'ok');
    if (ST.done || force) {
      res.forEach((r, i) => { const k = q.id + '_' + i, pt = $(`[data-part="${k}"]`); pt.classList.remove('ok', 'no', 'close'); pt.classList.add(r.st === 'ok' ? 'ok' : 'no'); $(`[data-mark="${k}"]`).textContent = r.st === 'ok' ? '✓' : '✗'; });
      $(`[data-after="${q.id}"]`).hidden = false; document.getElementById(q.id).classList.toggle('done', all);
    }
    tot++; if (all) ok++;
  });
  if (ST.done) { const sc = $('#score'); sc.hidden = false; sc.innerHTML = `<h2>Your score: ${ok} / ${tot}</h2><div class="sbar"><span style="width:${ok / tot * 100}%"></span></div><p>Green questions are correct. For every question, read the worked solution and use the reflection box. Then go to the <a href="./">lessons</a> for the days you missed.</p>`; }
}
function summary() {
  const el = $('#tsum'); if (!el) return;
  const rec = store.record ? store.record() : ST;
  let ok = 0, n = 0;
  const rows = QS.map(q => {
    const vals = keys(q).map(k => (rec.ans || {})[k] || ''); const res = gradeQ(q, vals); const all = res.every(r => r.st === 'ok'), any = vals.some(v => String(v).trim());
    if (any) n++; if (all) ok++;
    const star = keys(q).some(k => ((rec.hist || {})[k] || []).length > 1);
    return `<tr><td>${q.num}</td><td>${any ? vals.map((v, i) => q.parts[i].t === 'text' ? esc(v) : (v ? M(v) : '—')).join(' , ') : '<span class="mu">—</span>'}${star ? ' <span class="star">★</span>' : ''}${(rec.refl || {})[q.id] ? `<div class="mu small">Reflection: ${esc(rec.refl[q.id])}</div>` : ''}</td><td>${!any ? '—' : all ? '✅' : res.map(r => r.st === 'ok' ? '✅' : '❌').join('')}</td><td class="key">${q.parts.map(keyText).join(' , ')}</td></tr>`;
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
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tcheck) { const q = byId[b.dataset.tcheck]; gradeQ(q, keys(q).map(val)).forEach((r, i) => { const k = q.id + '_' + i, pt = $(`[data-part="${k}"]`); pt.classList.remove('ok', 'no'); pt.classList.add(r.st === 'ok' ? 'ok' : 'no'); $(`[data-mark="${k}"]`).textContent = r.st === 'empty' ? '' : r.st === 'ok' ? '✓' : '✗'; }); }
  else if (b.dataset.tsol) { const a = $(`[data-after="${b.dataset.tsol}"]`); a.hidden = !a.hidden; }
  else if (b.id === 'pv') { preview = !preview; b.textContent = preview ? 'Back to teacher view' : 'Student preview'; document.body.classList.toggle('is-teacher', !preview); $('#tsum').hidden = preview; }
});
document.addEventListener('input', e => { const r = e.target.dataset && e.target.dataset.refl; if (r) { ST.refl[r] = e.target.value; persist(); } });
document.addEventListener('visibilitychange', () => log(document.hidden ? 'left the exam (other tab or app)' : 'came back to the exam'));
window.addEventListener('blur', () => { if (!document.hidden) log('clicked outside the exam window'); });

window.DRVEXAM = { refresh: () => { summary(); paintFb(); } };
render();
if (!ST.started) { ST.started = Date.now(); log('started the exam'); } else log('opened the exam');
const ml = document.createElement('script');
ml.src = 'https://cdn.jsdelivr.net/npm/mathlive@0.98.6/dist/mathlive.min.js';
ml.onload = () => { try { MathfieldElement.soundsDirectory = null; } catch (e) {} mathReady = true; document.querySelectorAll('input.ans:not([data-k$="_t"])').forEach(inp => { const q = byId[inp.dataset.k.split('_')[0]], p = q.parts[+inp.dataset.k.split('_')[1]]; if (p.t !== 'text') { const sp = document.createElement('span'); sp.className = 'slot'; sp.dataset.k = inp.dataset.k; inp.replaceWith(sp); } }); mount(true); };
document.head.appendChild(ml);
}
