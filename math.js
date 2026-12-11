/* Shared math: LaTeX-to-HTML display and the answer checker. */
(() => {
/* ================= math display: a small LaTeX → HTML renderer ================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const SYM = { pi: 'π', theta: 'θ', circ: '°', degree: '°', cdot: '·', times: '×', pm: '±', le: '≤', ge: '≥', ne: '≠', to: '→', Rightarrow: '⇒', checkmark: '✓', infty: '∞', alpha: 'α', beta: 'β', quad: '\u2003', ',': '\u2009', ';': '\u2005', '!': '', ' ': ' ', triangle: '△', lt: '<', gt: '>', approx: '≈', ldots: '…', dots: '…', cup: '∪', cap: '∩', nearrow: '↗', searrow: '↘' };
const FN = ['sin', 'cos', 'tan', 'csc', 'sec', 'cot', 'arcsin', 'arccos', 'arctan', 'arcsec', 'arccsc', 'arccot', 'Arcsin', 'Arccos', 'Arctan'];
function tex(s) {
  let i = 0, out = '';
  const grp = () => {
    while (s[i] === ' ') i++;
    if (s[i] === '{') { let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } const inner = s.slice(i + 1, j); i = j + 1; return tex(inner); }
    if (s[i] === '\\') { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length; return SYM[m[1]] !== undefined ? SYM[m[1]] : m[1]; }
    return esc(s[i++] || '');
  };
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); i += m[0].length; const cmd = m[1];
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') { const a = grp(), b = grp(); out += `<span class="fr${cmd === 'dfrac' ? ' big' : ''}"><span class="nu">${a}</span><span class="de">${b}</span></span>`; }
      else if (cmd === 'sqrt') { let idx = ''; if (s[i] === '[') { const j = s.indexOf(']', i); idx = s.slice(i + 1, j); i = j + 1; } out += `<span class="rt">${idx ? `<sup class="ix">${esc(idx)}</sup>` : ''}<span class="rs">√</span><span class="rd">${grp()}</span></span>`; }
      else if (cmd === 'text' || cmd === 'mathrm' || cmd === 'textbf' || cmd === 'operatorname') { let raw = ''; if (s[i] === '{') { let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } raw = s.slice(i + 1, j); i = j + 1; } out += cmd === 'operatorname' ? `<span class="fn">${esc(raw)}</span>` : `<span class="tx">${esc(raw)}</span>`; }
      else if (cmd === 'left' || cmd === 'right') { }
      else if (FN.includes(cmd)) out += `<span class="fn">${cmd}</span>${s[i] === '^' ? '' : '\u2009'}`;
      else if (SYM[cmd] !== undefined) out += ['cdot', 'pm', 'Rightarrow', 'to', 'le', 'ge', 'approx'].includes(cmd) ? `<span class="op">${SYM[cmd]}</span>` : SYM[cmd];
      else out += esc(cmd);
    } else if (c === '^') { i++; out += `<sup>${grp()}</sup>`; }
    else if (c === '_') { i++; out += `<sub>${grp()}</sub>`; }
    else if (c === '{' || c === '}') { i++; }
    else if (/[a-zA-Z]/.test(c)) { const w = /^[a-zA-Z]+/.exec(s.slice(i))[0]; i += w.length; out += w.length > 2 ? `<span class="tx">${w}</span>` : [...w].map(ch => `<i>${ch}</i>`).join(''); }
    else if (c === '-') { out += i === 0 || /[({=,]/.test(s[i - 1]) ? '−' : '<span class="op">−</span>'; i++; }
    else if (c === '+' || c === '=' || c === '<' || c === '>') { out += `<span class="op">${esc(c)}</span>`; i++; }
    else if (c === ' ') { i++; }
    else { out += esc(c); i++; }
  }
  return out;
}
const M = s => `<span class="m">${tex(s)}</span>`;
const R = s => String(s).replace(/\$([^$]+)\$/g, (_, m) => M(m));

/* ================= answer checker ================= */
const FUNS = ['arcsin', 'arccos', 'arctan', 'arcsec', 'arccsc', 'arccot', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot'];
function prep(raw) {
  let s = String(raw || '').trim(), deg = false;
  s = s.replace(/\\operatorname\{([a-zA-Z]+)\}/g, '\\$1').replace(/\\mathrm\{([a-zA-Z]+)\}/g, (m, w) => FUNS.includes(w.toLowerCase()) ? '\\' + w.toLowerCase() : w)
    .replace(/\\(Arc|arc)(sin|cos|tan|sec|csc|cot)/g, '\\arc$2')
    .replace(/\\(left|right|displaystyle)/g, '').replace(/\\[,;:! ]/g, '').replace(/\\(d|t)frac/g, '\\frac')
    .replace(/\^\{?\\circ\}?|\\degree|°|\\circ|deg(rees?)?\b/g, () => { deg = true; return ''; })
    .replace(/\\(cdot|times)/g, '*').replace(/[−–]/g, '-').replace(/√/g, '\\sqrt').replace(/π|\\pi\b/g, '\\pi')
    .replace(/(?<!\\)\b(arc)?(sin|cos|tan|sec|csc|cot)/gi, (m) => '\\' + m.toLowerCase())
    .replace(/(?<!\\)\bpi\b/gi, '\\pi').replace(/(?<!\\)\bsqrt/gi, '\\sqrt').replace(/\\text\{([^}]*)\}/g, '$1').replace(/\s+/g, '');
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1);
  return { s, deg };
}
function tokenize(s) {
  const t = []; let i = 0;
  while (i < s.length) {
    const r = s.slice(i); let m;
    if ((m = /^(\d+\.?\d*|\.\d+)/.exec(r))) { t.push({ k: 'n', v: m[1] }); i += m[1].length; }
    else if ((m = /^\\(arcsin|arccos|arctan|arcsec|arccsc|arccot|sqrt|frac|sin|cos|tan|sec|csc|cot|pi)/.exec(r)) || (m = /^\\([a-zA-Z]+)/.exec(r))) { t.push({ k: 'c', v: m[1] }); i += m[0].length; }
    else { t.push({ k: 's', v: s[i] }); i++; }
  }
  return t;
}
function parse(src) {
  const T = tokenize(src); let p = 0;
  const pk = () => T[p], nx = () => T[p++];
  const isS = v => pk() && pk().k === 's' && pk().v === v;
  const isFn = x => x && x.k === 'c' && FUNS.includes(x.v);
  const isVar = x => x && x.k === 's' && (x.v === 'x' || x.v === 't');
  const startsAtom = (noFn) => { const x = pk(); return x && (x.k === 'n' || isVar(x) || (x.k === 'c' && ['pi', 'frac', 'sqrt'].includes(x.v)) || (!noFn && isFn(x)) || (x.k === 's' && '({['.includes(x.v))); };
  function group() {
    if (isS('{')) { nx(); const e = expr(); if (!isS('}')) throw 0; nx(); return e; }
    const x = nx(); if (!x) throw 0;
    if (x.k === 'n') return { t: 'n', v: parseFloat(x.v[0]), d: false };
    if (x.k === 'c' && x.v === 'pi') return { t: 'pi' };
    if (isVar(x)) return { t: 'var' };
    throw 0;
  }
  const expo = () => { if (isS('-')) { nx(); return { t: 'neg', a: group() }; } return group(); };
  function atom() {
    const x = nx(); if (!x) throw 0;
    if (x.k === 'n') return { t: 'n', v: parseFloat(x.v), d: x.v.includes('.') };
    if (isVar(x)) return { t: 'var' };
    if (x.k === 'c') {
      if (x.v === 'pi') return { t: 'pi' };
      if (x.v === 'frac') { const a = group(), b = group(); return { t: '/', a, b, fr: true }; }
      if (x.v === 'sqrt') { if (isS('[')) { nx(); const ix = expr(); nx(); return { t: 'root', a: group(), ix }; } if (isS('(')) { nx(); const e = expr(); if (!isS(')')) throw 0; nx(); return { t: 'sqrt', a: e }; } return { t: 'sqrt', a: isS('{') ? group() : atom() }; }
      if (FUNS.includes(x.v)) {
        let f = x.v, pw = null;
        if (isS('^')) { nx(); const e = expo(); if (e.t === 'neg' && e.a.t === 'n' && e.a.v === 1 && !f.startsWith('arc')) f = 'arc' + f; else pw = e; }
        let a;
        if (isS('(')) { nx(); a = expr(); if (!isS(')')) throw 0; nx(); }
        else { a = power(); while (startsAtom(true)) a = { t: '*', a, b: power() }; }
        let n = { t: 'fn', f, a };
        return pw ? { t: '^', a: n, b: pw } : n;
      }
      throw 0;
    }
    if (x.v === '(' || x.v === '[') { const e = expr(); if (!pk() || !')]'.includes(pk().v)) throw 0; nx(); return e; }
    if (x.v === '{') { const e = expr(); if (!isS('}')) throw 0; nx(); return e; }
    throw 0;
  }
  function power() { let a = atom(); while (isS('^')) { nx(); a = { t: '^', a, b: expo() }; } return a; }
  function unary() { if (isS('-')) { nx(); return { t: 'neg', a: unary() }; } if (isS('+')) { nx(); return unary(); } return power(); }
  function term() {
    let a = unary();
    for (;;) {
      if (isS('*')) { nx(); a = { t: '*', a, b: unary() }; }
      else if (isS('/')) { nx(); a = { t: '/', a, b: unary() }; }
      else if (startsAtom()) a = { t: '*', a, b: power() };
      else return a;
    }
  }
  function expr() { let a = term(); while (isS('+') || isS('-')) { const o = nx().v; a = { t: o, a, b: term() }; } return a; }
  const e = expr(); if (p !== T.length) throw 0; return e;
}
const F = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: v => 1 / Math.cos(v), csc: v => 1 / Math.sin(v), cot: v => Math.cos(v) / Math.sin(v),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, arcsec: v => Math.acos(1 / v), arccsc: v => Math.asin(1 / v), arccot: v => v === 0 ? Math.PI / 2 : v > 0 ? Math.atan(1 / v) : Math.PI + Math.atan(1 / v)
};
function val(n, X) {
  switch (n.t) {
    case 'n': return n.v; case 'pi': return Math.PI; case 'var': return X; case 'neg': return -val(n.a, X);
    case '+': return val(n.a, X) + val(n.b, X); case '-': return val(n.a, X) - val(n.b, X); case '*': return val(n.a, X) * val(n.b, X);
    case '/': return val(n.a, X) / val(n.b, X); case '^': return val(n.a, X) ** val(n.b, X); case 'sqrt': return Math.sqrt(val(n.a, X));
    case 'root': return val(n.a, X) ** (1 / val(n.ix, X)); case 'fn': return F[n.f](val(n.a, X));
  }
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function flags(n, f = { dec: false, pi: false, rootDen: false, frac: false, rad: false, fn: false, v: false }, inDen = false) {
  if (!n) return f;
  if (n.t === 'n' && n.d) f.dec = true;
  if (n.t === 'pi') f.pi = true;
  if (n.t === 'fn') f.fn = true;
  if (n.t === 'var') f.v = true;
  if ((n.t === 'sqrt' || n.t === 'root') && inDen) f.rootDen = true;
  if (n.t === 'sqrt' && n.a.t === 'n' && !n.a.d) { const k = n.a.v; for (let q = 2; q * q <= k; q++) if (k % (q * q) === 0) f.rad = true; }
  if (n.t === '/' && n.a.t === 'n' && n.b.t === 'n' && !n.a.d && !n.b.d && gcd(n.a.v, n.b.v) > 1) f.frac = true;
  if (n.t === '/') { flags(n.a, f, inDen); flags(n.b, f, true); return f; }
  ['a', 'b', 'ix'].forEach(k => n[k] && typeof n[k] === 'object' && flags(n[k], f, inDen));
  return f;
}
function evaluate(raw) {
  const { s, deg } = prep(raw);
  if (!s) return { empty: true };
  if (/^(und(efined)?|dne|doesnotexist|none|nosolution)$/i.test(s.replace(/[\\{}]/g, ''))) return { undef: true, deg };
  try { const ast = parse(s); const v = val(ast, 0.7); const f = flags(ast); if (!isFinite(v) || Math.abs(v) > 1e12) return { undef: true, deg, f }; return { v, deg, f, ast }; }
  catch (e) { return { bad: true }; }
}
const close = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
const SAMPLES = [-2.93, -2.11, -1.37, -0.61, 0.23, 0.87, 1.43, 2.07, 2.71, 3.39, 4.13, 5.29, 7.7, 11.3, 23.9];
function sameFunction(rawA, keyA, dom) {
  let a, k;
  try { a = parse(prep(rawA).s); k = parse(prep(keyA).s); } catch (e) { return null; }
  let n = 0;
  const xs = dom ? SAMPLES.map((_, i) => dom[0] + (dom[1] - dom[0]) * (i + 0.5) / SAMPLES.length) : SAMPLES;
  for (const x of xs) {
    const kv = val(k, x); if (!isFinite(kv) || Math.abs(kv) > 1e5) continue;
    const av = val(a, x); if (!isFinite(av) || Math.abs(av - kv) > 1e-5 * Math.max(1, Math.abs(kv))) return false;
    n++;
  }
  return n >= 5;
}
function grade(part, raw) {
  if (part.t === 'open') return { st: String(raw || '').trim().length > 15 ? 'saved' : 'empty' };
  if (part.t === 'text') {
    const a = String(raw || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!]$/, '');
    if (!a) return { st: 'empty' };
    return part.ok.includes(a) ? { st: 'ok' } : { st: 'no', msg: 'Not yet. Look at the hint and try again.' };
  }
  if (part.t === 'eq') {
    const { s } = prep(raw); if (!s) return { st: 'empty' };
    if (part.need && !new RegExp(part.need).test(s)) return { st: 'no', msg: `Write it using ${part.needMsg || part.need}.` };
    const r = sameFunction(raw, part.k, part.dom);
    if (r === null) return { st: 'no', msg: 'I cannot read that equation. Check the parentheses.' };
    return r ? { st: 'ok' } : { st: 'no', msg: 'That equation does not match the graph or the description.' };
  }
  const r = evaluate(raw);
  if (r.empty) return { st: 'empty' };
  if (r.bad) return { st: 'no', msg: 'I cannot read that yet. Check your notation: use the fraction and √ buttons.' };
  if (r.f && (r.f.v || (r.f.fn && part.t !== 'dec'))) return { st: 'no', msg: 'Give the value as a number, not as an expression.' };
  const key = part.k === 'undefined' ? { undef: true } : evaluate(part.k);
  if (key.undef) return r.undef ? { st: 'ok' } : { st: 'no', msg: 'Not yet. Look for a division by zero or an input outside the domain.' };
  if (r.undef) return { st: 'no', msg: 'This value does exist.' };
  if (part.t === 'dec' && part.tol) return Math.abs(r.v - key.v) <= part.tol ? { st: 'ok' } : { st: 'no', msg: 'Not yet.' };
  if (part.t === 'deg') {
    if (r.f.pi) return { st: 'close', msg: 'That is in radians. This box wants degrees.' };
    return close(r.v, key.v) ? { st: 'ok' } : { st: 'no', msg: 'Not yet.' };
  }
  if (part.t === 'rad') {
    if (r.deg) return { st: 'close', msg: 'That is in degrees. This box wants radians (use π).' };
    if (close(r.v, key.v)) return r.f.pi || !key.f.pi ? { st: 'ok' } : { st: 'close', msg: 'Right size. Now write it exactly, in terms of π.' };
    if (close(r.v, key.v * 180 / Math.PI)) return { st: 'close', msg: 'That is the degree measure. Convert it to radians.' };
    return { st: 'no', msg: 'Not yet.' };
  }
  if (close(r.v, key.v)) {
    if (part.t === 'exact' && r.f.dec) return { st: 'close', msg: 'Right value. Now write it exactly: fractions and radicals, no decimals.' };
    if (r.f.rootDen) return { st: 'close', msg: 'Right value. Now rationalize the denominator.' };
    if (r.f.rad) return { st: 'close', msg: 'Right value. Simplify the radical.' };
    if (r.f.frac) return { st: 'close', msg: 'Right value. Reduce the fraction.' };
    return { st: 'ok' };
  }
  if (r.f.dec && Math.abs(r.v - key.v) < 0.006) return { st: 'close', msg: 'That is a rounded decimal. Give the exact value: fractions, radicals, π.' };
  if (close(-r.v, key.v)) return { st: 'no', msg: 'Close: check the sign. Which quadrant are you in?' };
  if (key.v !== 0 && r.v !== 0 && close(1 / r.v, key.v)) return { st: 'no', msg: 'That is the reciprocal. Flip it.' };
  return { st: 'no', msg: 'Not yet.' };
}
window.DRVcheck = { evaluate, grade };
window.DRVmath = { esc, tex, M, R, evaluate, grade, close, sameFunction };
})();
