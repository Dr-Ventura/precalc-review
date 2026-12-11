{
const { esc, M, R, grade, evaluate } = DRVmath;


/* ================= state & storage ================= */
const LS = 'drv-precalc-u3d1';
const blank = () => ({ ans: {}, chk: {}, first: {}, hint: {}, sol: {}, ev: [], fb: {}, ls: {} });
let ST = blank();
try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); if (j) ST = Object.assign(blank(), j); } catch (e) {}
/* The live provider (Firebase) is plugged in by store.js. Without it, work stays on this device. */
const store = window.DRVSTORE || { role: 'student', live: false, save: async () => {}, };
const params = new URLSearchParams(location.search);
let teacher = store.role === 'teacher' || params.has('teacher');
let preview = false;
let saveTimer = null;
function persist(now) {
  try { localStorage.setItem(LS, JSON.stringify(ST)); } catch (e) {}
  if (teacher && !deskData) { clearTimeout(persist.dt); persist.dt = setTimeout(() => { if (!document.activeElement || !document.activeElement.closest('#desk')) desk(); }, 400); }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => store.save && store.save({ ans: ST.ans, chk: ST.chk, first: ST.first, hint: ST.hint, sol: ST.sol, ev: ST.ev.slice(-400), ls: ST.ls }), now ? 0 : 1200);
}
function log(e, q, x) { ST.ev.push({ e, q: q || '', x: x || '', ts: Date.now() }); if (ST.ev.length > 400) ST.ev.splice(0, ST.ev.length - 400); persist(); }

/* ================= all questions in order ================= */
const ALL = [];
U.skills.forEach(sk => sk.qs.forEach(q => ALL.push({ ...q, sk: sk.id })));
U.mixed.qs.forEach(q => ALL.push({ ...q, mixed: true }));
let qn = 0; ALL.forEach(q => q.num = ++qn);
const byId = Object.fromEntries(ALL.map(q => [q.id, q]));
const keyText = p => p.t === 'open' ? R(p.k) : p.t === 'text' ? esc(p.k) : p.k === 'undefined' ? 'undefined' : M(p.k + (p.t === 'deg' ? '^\\circ' : ''));

/* ================= rendering ================= */
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');

function nav() {
  return `<nav class="map" aria-label="Skills">${U.skills.map(s => `<a href="#${s.id}" class="stop" data-sk="${s.id}"><span class="no">${s.n}</span><span class="nm">${R(s.name)}</span><span class="pr" data-pr="${s.id}"></span></a>`).join('')}<a href="#mx" class="stop mxs"><span class="no">★</span><span class="nm">Mixed check</span><span class="pr" data-pr="mx"></span></a></nav>`;
}
function partHTML(q, p, i) {
  const k = q.id + '_' + i;
  const field = p.t === 'open' ? `<textarea id="f_${k}" class="open" rows="4" data-k="${k}" placeholder="Write your explanation here."></textarea>`
    : p.t === 'text' ? `<input id="f_${k}" class="txt" data-k="${k}" autocomplete="off" spellcheck="false">`
    : `<span class="slot" data-k="${k}" data-t="${p.t}"></span>${p.t === 'deg' ? '<span class="unit">°</span>' : ''}`;
  return `<div class="part" data-part="${k}"><label for="f_${k}">${R(p.l)}</label><div class="fw">${field}<span class="mark" data-mark="${k}" aria-live="polite"></span></div><div class="fbk" data-fbk="${k}"></div></div>`;
}
function qHTML(q) {
  const pt = q.pt && q.parts.length === 2;
  return `<article class="q" id="${q.id}" data-q="${q.id}">
    <header class="qh"><span class="qn">${q.num}</span><p class="qp">${R(q.p)}</p><span class="stk" data-stk="${q.id}"></span></header>
    <div class="parts ${pt ? 'pt' : ''}">${pt ? '<span class="paren">(</span>' : ''}${q.parts.map((p, i) => partHTML(q, p, i)).join(pt ? '<span class="paren">,</span>' : '')}${pt ? '<span class="paren">)</span>' : ''}</div>
    <div class="acts"><button class="btn pri" data-check="${q.id}">Check</button><button class="btn" data-hint="${q.id}">Hint</button><button class="btn" data-sol="${q.id}">Worked solution</button><a class="btn ghost" href="#${q.sk || 's1'}-lesson" data-review="${q.sk}" data-slide="${q.slide || 1}">Review the lesson</a></div>
    <div class="hintbox" data-hb="${q.id}" hidden>${R(q.hint)}</div>
    <div class="solbox" data-sb="${q.id}" hidden><ol class="steps">${q.sol.map((st, i) => `<li class="c${i % 4}"><span class="why">${R(st[0])}</span><span class="wm">${M(st[1])}</span></li>`).join('<li class="arr" aria-hidden="true">⬇</li>')}</ol><p class="final"><b>Answer:</b> ${q.parts.map(p => keyText(p)).join(q.pt ? ', ' : ' &nbsp;·&nbsp; ')}</p></div>
    <div class="tnote" data-tn="${q.id}"><b>Dr. V</b> · Answer: ${q.parts.map(p => keyText(p)).join(' · ')}${q.note && q.note.hint ? `<br><b>Hint to give:</b> ${esc(q.note.hint)}` : ''}${q.note && q.note.watch ? `<br><b>Watch for:</b> ${esc(q.note.watch)}` : ''}</div>
    <div class="fbshow" data-fbs="${q.id}" hidden></div>
  </article>`;
}
function lessonHTML(sk) {
  return `<div class="lesson" id="${sk.id}-lesson" data-lesson="${sk.id}">
    <div class="prob"><span class="tag">The question</span>${R(sk.problem)}</div>
    <div class="stage"><div class="frame" data-frame="${sk.id}"></div></div>
    <div class="cap" data-cap="${sk.id}"></div>
    <div class="ctl"><button class="btn" data-prev="${sk.id}">Back</button><span class="dots" data-dots="${sk.id}"></span><button class="btn pri" data-next="${sk.id}">Next</button><button class="btn ghost" data-restart="${sk.id}">Start over</button></div>
  </div>`;
}
function render() {
  app.innerHTML = `
  <header class="top"><div class="tw"><div class="brand"><span class="logo" aria-hidden="true">θ</span><span><b>Precalculus Review</b><small>${esc(U.title)}</small></span></div>
    <div class="tools"><span class="savechip" id="savechip">${store.live ? 'Saving live' : 'Saving on this device'}</span>${teacher ? '<button class="btn" id="pv">Student preview</button>' : ''}</div></div></header>
  <section class="hero band">
    <div class="hl">
      <h1>${esc(U.sub)}</h1>
      <p class="lede">Seven skills from the Day 1 sheet, in the order they build on each other, then a mixed check like the unit exam. Each skill has a short step-by-step lesson, then questions you answer with real math notation.</p>
      ${nav()}
      <a class="btn pri examcta" href="exam.html">Start with the Unit 3 practice exam →</a>
      <p class="howto"><b>How to type math:</b> click a box and use the keyboard that pops up: <span class="kbd">a/b</span> for a fraction, <span class="kbd">√</span> for a radical, <span class="kbd">π</span> for pi. Typing works too: <code>sqrt(3)/2</code>, <code>5pi/6</code>.</p>
    </div>
    <div class="hr"><div class="explorer card" id="explorer"></div></div>
  </section>
  <section class="band desk" id="desk" ${teacher ? '' : 'hidden'}></section>
  ${U.skills.map(sk => `<section class="band skill" id="${sk.id}">
    <div class="sh"><span class="big">${sk.n}</span><div><h2>${R(sk.name)}</h2><p class="goal">${R(sk.goal)}</p></div></div>
    <div class="sgrid">${lessonHTML(sk)}<aside class="take"><h3>Key take-aways</h3><ul>${sk.take.map(t => `<li>${R(t)}</li>`).join('')}</ul></aside></div>
    <h3 class="tryh">Try it</h3><div class="qs">${sk.qs.map(q => qHTML(byId[q.id])).join('')}</div>
  </section>`).join('')}
  <section class="band skill mixed" id="mx"><div class="sh"><span class="big">★</span><div><h2>${esc(U.mixed.name)}</h2><p class="goal">${R(U.mixed.goal)}</p></div></div>
    <div class="qs">${U.mixed.qs.map(q => qHTML(byId[q.id])).join('')}</div>
    <div class="score card" id="score"></div>
  </section>
  <footer class="band foot"><p>Dr. Ventura · Precalculus review · Unit 3, Day 1</p></footer>`;
  document.body.classList.toggle('is-teacher', teacher && !preview);
  U.skills.forEach(sk => showSlide(sk.id, ST.ls[sk.id] || 0, true));
  restoreFields(); progress(); explorer(); paintFeedback();
  if (teacher) desk();
}

/* ================= lesson stepper ================= */
const curSlide = {};
function showSlide(id, n, quiet) {
  const sk = U.skills.find(s => s.id === id), N = sk.slides.length;
  n = Math.max(0, Math.min(N - 1, n)); curSlide[id] = n;
  const sl = sk.slides[n], fr = $(`[data-frame="${id}"]`);
  fr.innerHTML = sl.cheer ? G.cheer() : sl.svg();
  fr.classList.remove('in'); void fr.offsetWidth; fr.classList.add('in');
  $(`[data-cap="${id}"]`).innerHTML = sl.cheer ? '<b>Done.</b> Every step above is on the take-away card. Now try the questions.' : `<span class="stepn">Step ${n + 1}</span>${R(sl.cap)}`;
  $(`[data-dots="${id}"]`).innerHTML = sk.slides.map((_, i) => `<button class="dot ${i === n ? 'on' : ''}" data-go="${id}:${i}" aria-label="Step ${i + 1}"></button>`).join('');
  $(`[data-prev="${id}"]`).disabled = n === 0; $(`[data-next="${id}"]`).disabled = n === N - 1;
  if (!quiet) { ST.ls[id] = Math.max(ST.ls[id] || 0, n); if (sl.cheer) log('finished lesson', id); persist(); }
}

/* ================= math fields ================= */
let mathReady = false;
function mountFields() {
  document.querySelectorAll('.slot').forEach(sl => {
    const k = sl.dataset.k; let f;
    if (mathReady) {
      f = document.createElement('math-field');
      f.setAttribute('math-virtual-keyboard-policy', 'auto');
      f.smartFence = true;
    } else { f = document.createElement('input'); f.className = 'txt'; f.autocomplete = 'off'; f.spellcheck = false; f.placeholder = 'e.g. sqrt(3)/2'; }
    f.id = 'f_' + k; f.dataset.k = k; f.className += ' ans';
    sl.replaceWith(f);
    const v = ST.ans[k]; if (v) { if (mathReady) f.value = v; else f.value = v; }
  });
  document.querySelectorAll('[data-k]').forEach(f => { if (f.tagName !== 'SPAN' && f.tagName !== 'DIV') wire(f); });
}
function wire(f) {
  if (f._w) return; f._w = 1;
  f.addEventListener('input', () => { ST.ans[f.dataset.k] = f.value; mark(f.dataset.k, null); persist(); });
  f.addEventListener('paste', () => log('pasted into an answer', f.dataset.k.split('_')[0]));
}
function restoreFields() {
  document.querySelectorAll('textarea[data-k], input.txt[data-k]').forEach(f => { if (ST.ans[f.dataset.k]) f.value = ST.ans[f.dataset.k]; });
  mountFields();
  Object.keys(ST.chk).forEach(qid => { if (byId[qid]) gradeQ(qid, true); });
}
function getVal(k) { const f = document.getElementById('f_' + k); return f ? f.value : ''; }
function mark(k, r) {
  const m = $(`[data-mark="${k}"]`), fb = $(`[data-fbk="${k}"]`), pt = $(`[data-part="${k}"]`);
  if (!m) return;
  pt.classList.remove('ok', 'no', 'close');
  if (!r || r.st === 'empty') { m.textContent = ''; fb.textContent = ''; return; }
  if (r.st === 'saved') { m.textContent = '✓'; fb.textContent = 'Saved. Compare with the worked solution, then Dr. V will review it.'; pt.classList.add('close'); return; }
  pt.classList.add(r.st); m.textContent = r.st === 'ok' ? '✓' : r.st === 'close' ? '!' : '✗'; fb.textContent = r.msg || '';
}
function gradeQ(qid, quiet) {
  const q = byId[qid]; let all = true, any = false; const ans = [];
  q.parts.forEach((p, i) => { const k = qid + '_' + i, v = getVal(k); ans.push(v); const r = grade(p, v); if (r.st !== 'empty') any = true; if (r.st !== 'ok' && r.st !== 'saved') all = false; mark(k, r); });
  if (quiet) return all;
  if (!any) return;
  const c = ST.chk[qid] || { n: 0, ok: false, wrong: 0 };
  c.n++; c.ok = all; if (!all) c.wrong++; ST.chk[qid] = c;
  if (!ST.first[qid]) ST.first[qid] = ans;
  log(all ? 'checked: correct' : 'checked: not yet', qid, ans.join(' | '));
  if (!all && c.wrong >= 2) { const sb = $(`[data-sb="${qid}"]`); if (sb.hidden) { sb.hidden = false; log('worked solution opened (after 2 tries)', qid); ST.sol[qid] = (ST.sol[qid] || 0) + 1; } }
  const art = document.getElementById(qid); art.classList.toggle('done', all);
  if (all) { art.classList.remove('pop'); void art.offsetWidth; art.classList.add('pop'); }
  progress(); persist(true);
  return all;
}

/* ================= progress, score ================= */
function progress() {
  const groups = [...U.skills.map(s => [s.id, s.qs.map(q => q.id)]), ['mx', U.mixed.qs.map(q => q.id)]];
  groups.forEach(([id, ids]) => { const d = ids.filter(i => ST.chk[i] && ST.chk[i].ok).length; const el = $(`[data-pr="${id}"]`); if (el) { el.textContent = `${d}/${ids.length}`; el.parentElement.classList.toggle('full', d === ids.length); } });
  const sc = $('#score'); if (!sc) return;
  const tot = ALL.length, ok = ALL.filter(q => ST.chk[q.id] && ST.chk[q.id].ok).length;
  sc.innerHTML = `<div class="sbar"><span style="width:${(ok / tot * 100).toFixed(1)}%"></span></div><p><b>${ok} of ${tot}</b> questions correct so far. ${ok === tot ? 'Every question is done. You are ready for the Day 1 part of the exam.' : 'Keep going. Questions you got right turn green.'}</p>`;
}

/* ================= unit-circle explorer ================= */
const SPEC = { 0: ['1', '0'], 30: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 45: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 60: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 90: ['0', '1'] };
const RADN = { 0: '0', 30: '\\frac{\\pi}{6}', 45: '\\frac{\\pi}{4}', 60: '\\frac{\\pi}{3}', 90: '\\frac{\\pi}{2}', 120: '\\frac{2\\pi}{3}', 135: '\\frac{3\\pi}{4}', 150: '\\frac{5\\pi}{6}', 180: '\\pi', 210: '\\frac{7\\pi}{6}', 225: '\\frac{5\\pi}{4}', 240: '\\frac{4\\pi}{3}', 270: '\\frac{3\\pi}{2}', 300: '\\frac{5\\pi}{3}', 315: '\\frac{7\\pi}{4}', 330: '\\frac{11\\pi}{6}' };
let EX = { deg: 150, snap: true, mirror: '' };
function exact(deg) {
  const q = ((deg % 360) + 360) % 360, ref = q <= 90 ? q : q <= 180 ? 180 - q : q <= 270 ? q - 180 : 360 - q;
  const s = SPEC[ref]; if (!s) return null;
  const sx = Math.cos(q * Math.PI / 180) < -1e-9 ? '-' : '', sy = Math.sin(q * Math.PI / 180) < -1e-9 ? '-' : '';
  return [s[0] === '0' ? '0' : sx + s[0], s[1] === '0' ? '0' : sy + s[1], ref];
}
function explorer() {
  const box = $('#explorer');
  box.innerHTML = `<div class="exh"><h2>Unit circle explorer</h2><p>Drag the point. Watch the reference triangle, the coordinates and the signs change.</p></div>
    <div class="exb"><svg id="exsvg" viewBox="-150 -140 300 280" role="img" aria-label="Unit circle with a draggable point"></svg>
    <div class="exr" id="exr"></div></div>
    <div class="exc"><label class="sw"><input type="checkbox" id="snap" ${EX.snap ? 'checked' : ''}> Snap to special angles</label>
    <span class="mir">Show: ${['-t', 'π-t', 't+π'].map(m => `<button class="chip ${EX.mirror === m ? 'on' : ''}" data-mir="${m}">${m.replace('-', '−')}</button>`).join('')}</span></div>`;
  drawEx();
  const sv = $('#exsvg');
  const move = ev => {
    const r = sv.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 300 - 150, y = (ev.clientY - r.top) / r.height * 280 - 140;
    let d = Math.atan2(-y, x) * 180 / Math.PI; if (d < 0) d += 360;
    if (EX.snap) { const c = [...Object.keys(RADN).map(Number), 360]; d = c.reduce((a, b) => Math.abs(b - d) < Math.abs(a - d) ? b : a) % 360; }
    EX.deg = Math.round(d); drawEx();
  };
  let drag = false;
  sv.addEventListener('pointerdown', e => { drag = true; sv.setPointerCapture(e.pointerId); move(e); });
  sv.addEventListener('pointermove', e => drag && move(e));
  sv.addEventListener('pointerup', () => drag = false);
  $('#snap').addEventListener('change', e => { EX.snap = e.target.checked; });
}
function drawEx() {
  const R0 = 100, d = EX.deg, a = d * Math.PI / 180, px = R0 * Math.cos(a), py = -R0 * Math.sin(a);
  let s = `<line x1="-140" y1="0" x2="140" y2="0" stroke="var(--mu)" stroke-width="1.2"/><line x1="0" y1="-130" x2="0" y2="130" stroke="var(--mu)" stroke-width="1.2"/><circle r="${R0}" fill="none" stroke="var(--mu)" stroke-width="1.6"/>`;
  Object.keys(RADN).forEach(k => { const b = k * Math.PI / 180; s += `<circle cx="${R0 * Math.cos(b)}" cy="${-R0 * Math.sin(b)}" r="2.6" fill="var(--mu)"/>`; });
  const q = ((d % 360) + 360) % 360, ref = q <= 90 ? q : q <= 180 ? 180 - q : q <= 270 ? q - 180 : 360 - q;
  const base = q <= 90 || q > 270 ? 0 : 180;
  const w0 = q <= 90 ? 0 : q <= 180 ? q : q <= 270 ? 180 : q, w1 = q <= 90 ? q : q <= 180 ? 180 : q <= 270 ? q : 360;
  if (ref > 0) s += `<path d="M0 0 L${30 * Math.cos(w0 * Math.PI / 180)} ${-30 * Math.sin(w0 * Math.PI / 180)} A30 30 0 0 0 ${30 * Math.cos(w1 * Math.PI / 180)} ${-30 * Math.sin(w1 * Math.PI / 180)}Z" fill="var(--hl)" opacity=".55"/>`;
  s += `<line x1="0" y1="0" x2="${px}" y2="0" stroke="var(--x)" stroke-width="5" stroke-linecap="round"/><line x1="${px}" y1="0" x2="${px}" y2="${py}" stroke="var(--y)" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="${px}" y2="${py}" stroke="var(--ink)" stroke-width="2.5"/>`;
  if (EX.mirror) {
    const m = EX.mirror === '-t' ? [px, -py] : EX.mirror === 'π-t' ? [-px, py] : [-px, -py];
    s += `<line x1="0" y1="0" x2="${m[0]}" y2="${m[1]}" stroke="var(--pu)" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${m[0]}" cy="${m[1]}" r="8" fill="var(--pu)"/>`;
  }
  s += `<circle cx="${px}" cy="${py}" r="11" fill="var(--ink)" class="handle"/><circle cx="${px}" cy="${py}" r="20" fill="transparent"/>`;
  $('#exsvg').innerHTML = s;
  const ex = exact(d), quad = q === 0 || q === 90 || q === 180 || q === 270 ? 'on an axis' : 'Quadrant ' + ['I', 'II', 'III', 'IV'][Math.floor(q / 90)];
  const cx = ex ? M(ex[0]) : Math.cos(a).toFixed(3), cy = ex ? M(ex[1]) : Math.sin(a).toFixed(3);
  const tn = Math.abs(Math.cos(a)) < 1e-9 ? 'undefined' : ex ? tanExact(ex) : Math.tan(a).toFixed(3);
  let mir = '';
  if (EX.mirror && ex) { const flip = v => v === '0' ? '0' : v[0] === '-' ? v.slice(1) : '-' + v; const m = EX.mirror === '-t' ? [ex[0], flip(ex[1])] : EX.mirror === 'π-t' ? [flip(ex[0]), ex[1]] : [flip(ex[0]), flip(ex[1])]; mir = `<div class="row pu"><span>${EX.mirror.replace('-', '−')}</span><b>(${M(m[0])}, ${M(m[1])})</b></div>`; }
  $('#exr').innerHTML = `<div class="row"><span>angle</span><b>${d}° ${RADN[q] !== undefined ? '= ' + M(RADN[q]) : ''}</b></div>
    <div class="row"><span>where</span><b>${quad}</b></div><div class="row"><span>reference</span><b>${ref}°</b></div>
    <div class="row x"><span>x = cos</span><b>${cx}</b></div><div class="row y"><span>y = sin</span><b>${cy}</b></div><div class="row"><span>tan = y/x</span><b>${tn}</b></div>${mir}`;
}
function tanExact(ex) {
  const r = ex[2], neg = (ex[0][0] === '-') !== (ex[1][0] === '-');
  const t = { 0: '0', 30: '\\frac{\\sqrt{3}}{3}', 45: '1', 60: '\\sqrt{3}' }[r];
  return t === '0' ? M('0') : M((neg ? '-' : '') + t);
}

/* ================= teacher desk & feedback ================= */
let deskData = null; /* the selected student's record (live provider) or this device's */
function studentRec() { return deskData || ST; }
function desk() {
  const el = $('#desk'); if (!el) return;
  const S0 = studentRec(), list = store.students ? store.students() : [];
  const rows = ALL.map(q => {
    const c = S0.chk && S0.chk[q.id], a = q.parts.map((p, i) => (S0.ans || {})[q.id + '_' + i] || '');
    const first = (S0.first || {})[q.id], changed = first && first.join('|') !== a.join('|');
    const auto = !c ? '—' : c.ok ? '✅' : '❌';
    const fb = (S0.fb || {})[q.id] || {};
    return `<tr><td>${q.num}</td><td class="ans">${a.some(x => x) ? a.map((x, i) => q.parts[i].t === 'open' || q.parts[i].t === 'text' ? esc(x) : M(x || '\\ ')).join(' , ') : '<span class="mu">no answer</span>'}${changed ? ' <span class="star" title="Changed after first check">★</span>' : ''}</td><td>${auto}</td><td class="key">${q.parts.map(keyText).join(' , ')}</td><td>${c ? c.n : 0}</td><td>${(S0.hint || {})[q.id] || 0} / ${(S0.sol || {})[q.id] || 0}</td>
      <td class="fbc"><input class="fbin" data-fbq="${q.id}" value="${esc(fb.txt || '')}" placeholder="Feedback"><button class="chip ${fb.stk === 'star' ? 'on' : ''}" data-stkq="${q.id}:star" title="Correct">⭐</button><button class="chip ${fb.stk === 'revisit' ? 'on' : ''}" data-stkq="${q.id}:revisit" title="Revisit">🔁</button></td></tr>`;
  }).join('');
  const ok = ALL.filter(q => S0.chk && S0.chk[q.id] && S0.chk[q.id].ok).length, answered = ALL.filter(q => S0.chk && S0.chk[q.id]).length;
  const ev = (S0.ev || []).slice().reverse().slice(0, 80).map(e => `<li><time>${new Date(e.ts).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' })}</time> ${esc(e.e)}${e.q ? ` · <b>${byId[e.q] ? '#' + byId[e.q].num : esc(e.q)}</b>` : ''}${e.x ? ` · <span class="mu">${esc(e.x)}</span>` : ''}</li>`).join('');
  el.innerHTML = `<div class="dh"><h2>Teacher view</h2>${list.length ? `<label>Student <select id="stsel">${list.map(s => `<option value="${esc(s.id)}" ${s.id === store.sel ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>` : `<p class="mu">${store.live ? 'No student work yet. It appears here live as soon as a student starts.' : 'Showing the work saved on this device.'}</p>`}</div>
    <p class="tsum">Auto score: <b>${ok} / ${ALL.length}</b> (${answered} answered). ★ = changed after the first check. Hint / Sol = times opened.</p>
    <div class="scroll"><table class="dt"><thead><tr><th>#</th><th>Student answer</th><th>Auto</th><th>Key</th><th>Checks</th><th>Hint / Sol</th><th>Feedback</th></tr></thead><tbody>${rows}</tbody></table></div>
    <details class="pbp"><summary>Play-by-play (${(S0.ev || []).length} events, Eastern time)</summary><ol>${ev || '<li class="mu">Nothing yet.</li>'}</ol></details>`;
  const sel = $('#stsel'); if (sel) sel.onchange = () => store.select(sel.value);
}
function paintFeedback() {
  const fb = (teacher && !preview ? studentRec().fb : ST.fb) || {};
  ALL.forEach(q => {
    const f = fb[q.id], box = $(`[data-fbs="${q.id}"]`), st = $(`[data-stk="${q.id}"]`);
    if (!box) return;
    st.textContent = f && f.stk === 'star' ? '⭐ Correct' : f && f.stk === 'revisit' ? '🔁 Revisit' : '';
    st.className = 'stk ' + (f && f.stk ? f.stk : '');
    if (f && f.txt) { box.hidden = false; box.innerHTML = `<b>Dr. V:</b> ${esc(f.txt)}`; } else box.hidden = true;
  });
}
let fbTimer = {};
function setFb(qid, patch) {
  const rec = studentRec(); rec.fb = rec.fb || {}; rec.fb[qid] = Object.assign({}, rec.fb[qid], patch);
  clearTimeout(fbTimer[qid]);
  fbTimer[qid] = setTimeout(() => { if (store.feedback) store.feedback(qid, rec.fb[qid]); else persist(true); }, 700);
  paintFeedback();
}

/* ================= events ================= */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a'); if (!b) return;
  const d = b.dataset;
  if (d.next) showSlide(d.next, curSlide[d.next] + 1);
  else if (d.prev) showSlide(d.prev, curSlide[d.prev] - 1);
  else if (d.restart) showSlide(d.restart, 0);
  else if (d.go) { const [id, n] = d.go.split(':'); showSlide(id, +n); }
  else if (d.check) gradeQ(d.check);
  else if (d.hint) { const h = $(`[data-hb="${d.hint}"]`); h.hidden = !h.hidden; if (!h.hidden) { ST.hint[d.hint] = (ST.hint[d.hint] || 0) + 1; log('hint opened', d.hint); } }
  else if (d.sol) { const s = $(`[data-sb="${d.sol}"]`); s.hidden = !s.hidden; if (!s.hidden) { ST.sol[d.sol] = (ST.sol[d.sol] || 0) + 1; log('worked solution opened', d.sol); } }
  else if (d.review) { e.preventDefault(); const sk = d.review; const L = document.getElementById(sk + '-lesson'); showSlide(sk, (+d.slide || 1) - 1); L.scrollIntoView({ behavior: 'smooth', block: 'start' }); log('went back to the lesson', b.closest('[data-q]').dataset.q); }
  else if (d.mir !== undefined) { EX.mirror = EX.mirror === d.mir ? '' : d.mir; explorer(); }
  else if (d.stkq) { const [q, k] = d.stkq.split(':'); const cur = (studentRec().fb || {})[q] || {}; setFb(q, { stk: cur.stk === k ? '' : k }); desk(); }
  else if (b.id === 'pv') { preview = !preview; b.textContent = preview ? 'Back to teacher view' : 'Student preview'; document.body.classList.toggle('is-teacher', !preview); $('#desk').hidden = preview; paintFeedback(); }
});
document.addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.fbq) setFb(t.dataset.fbq, { txt: t.value }); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest && e.target.closest('.q') && e.target.tagName !== 'TEXTAREA') { e.preventDefault(); gradeQ(e.target.closest('.q').dataset.q); } });
document.addEventListener('visibilitychange', () => log(document.hidden ? 'left the page or tab' : 'came back'));

/* ================= boot ================= */
window.DRVAPP = {
  setStudentRecord(rec) { deskData = rec; if (teacher) { desk(); paintFeedback(); } },
  setOwnFeedback(fb) { ST.fb = fb || {}; paintFeedback(); },
  mergeOwn(rec) { /* answers saved from another device */ let ch = false; Object.keys(rec.ans || {}).forEach(k => { if (!ST.ans[k]) { ST.ans[k] = rec.ans[k]; ch = true; } }); ['chk', 'first', 'hint', 'sol', 'ls'].forEach(k => ST[k] = Object.assign({}, rec[k] || {}, ST[k])); if (rec.ev && rec.ev.length > ST.ev.length) ST.ev = rec.ev; ST.fb = rec.fb || {}; if (ch) render(); else paintFeedback(); },
  setTeacher(v) { teacher = v; render(); },
  refreshDesk() { if (teacher) desk(); },
  saveState(txt) { const c = $('#savechip'); if (c) c.textContent = txt; }
};
render();
log('opened the page');
const ml = document.createElement('script');
ml.src = 'https://cdn.jsdelivr.net/npm/mathlive@0.98.6/dist/mathlive.min.js';
ml.onload = () => { try { MathfieldElement.soundsDirectory = null; MathfieldElement.plonkSound = null; } catch (e) {} mathReady = true; swapToMath(); };
document.head.appendChild(ml);
function swapToMath() {
  document.querySelectorAll('input.ans').forEach(inp => { const sp = document.createElement('span'); sp.className = 'slot'; sp.dataset.k = inp.dataset.k; inp.replaceWith(sp); });
  mountFields();
  Object.keys(ST.chk).forEach(qid => byId[qid] && gradeQ(qid, true));
}
}
