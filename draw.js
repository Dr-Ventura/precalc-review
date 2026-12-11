/* Small SVG toolkit for the mini-lesson slides. Every slide is drawn in a 420 x 260 box. */
const G = (() => {
  const C = { x: 'var(--x)', y: 'var(--y)', r: 'var(--r)', hl: 'var(--hl)', ink: 'var(--ink)', mu: 'var(--mu)', pu: 'var(--pu)', ok: 'var(--ok)', bg: 'var(--card)' };
  const col = c => C[c] || c;
  const rad = d => d * Math.PI / 180;
  const g = {
    svg: (inner, vb = '0 0 420 260') => `<svg viewBox="${vb}" class="sl" role="img">${inner}</svg>`,
    l: (x1, y1, x2, y2, c = 'ink', w = 2.5, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col(c)}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
    t: (x, y, s, c = 'ink', a = 'middle', sz = 16, wt = 600) => `<text x="${x}" y="${y}" fill="${col(c)}" text-anchor="${a}" font-size="${sz}" font-weight="${wt}" class="st">${s}</text>`,
    poly: (pts, c = 'ink', fill = 'none', w = 2.5) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" stroke="${col(c)}" stroke-width="${w}" fill="${col(fill)}" stroke-linejoin="round"/>`,
    dot: (x, y, c = 'ink', r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}"/>`,
    ring: (x, y, r, c = 'hl', w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col(c)}" stroke-width="${w}" class="pulse"/>`,
    circ: (x, y, r, c = 'mu', w = 2, dash = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col(c)}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
    /* right-angle mark at corner (x,y); sx, sy = direction (+1/-1) of the two legs */
    rt: (x, y, sx, sy, s = 12) => `<path d="M${x + sx * s} ${y} L${x + sx * s} ${y + sy * s} L${x} ${y + sy * s}" fill="none" stroke="${C.mu}" stroke-width="1.6"/>`,
    /* arc around (cx,cy), math angles (ccw, degrees) */
    arc: (cx, cy, r, a0, a1, c = 'pu', w = 2.5, arrow = true) => {
      const p0 = [cx + r * Math.cos(rad(a0)), cy - r * Math.sin(rad(a0))], p1 = [cx + r * Math.cos(rad(a1)), cy - r * Math.sin(rad(a1))];
      const big = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
      let s = `<path d="M${p0[0]} ${p0[1]} A${r} ${r} 0 ${big} ${sweep} ${p1[0]} ${p1[1]}" fill="none" stroke="${col(c)}" stroke-width="${w}"/>`;
      if (arrow) {
        const dir = a1 > a0 ? 1 : -1, a = rad(a1), tx = -Math.sin(a) * dir, ty = -Math.cos(a) * dir;
        const bx = p1[0] - tx * 9, by = p1[1] - ty * 9, nx = -ty * 5, ny = tx * 5;
        s += `<path d="M${p1[0]} ${p1[1]} L${bx + nx} ${by + ny} L${bx - nx} ${by - ny}Z" fill="${col(c)}"/>`;
      }
      return s;
    },
    axes: (cx = 210, cy = 130, rx = 150, ry = 112) => `<line x1="${cx - rx}" y1="${cy}" x2="${cx + rx}" y2="${cy}" stroke="${C.mu}" stroke-width="1.5"/><line x1="${cx}" y1="${cy + ry}" x2="${cx}" y2="${cy - ry}" stroke="${C.mu}" stroke-width="1.5"/>` + g.t(cx + rx + 8, cy + 5, 'x', 'mu', 'start', 14, 500) + g.t(cx + 6, cy - ry - 2, 'y', 'mu', 'start', 14, 500),
    P: (deg, R = 95, cx = 210, cy = 130) => [cx + R * Math.cos(rad(deg)), cy - R * Math.sin(rad(deg))],
    /* unit circle with terminal side at deg and optional reference triangle */
    uc: (o = {}) => {
      const cx = o.cx || 210, cy = o.cy || 130, R = o.R || 95;
      let s = g.axes(cx, cy, R + 45, R + 17) + g.circ(cx, cy, R, 'mu', 2);
      if (o.deg !== undefined) {
        const [px, py] = g.P(o.deg, R, cx, cy);
        if (o.sweep) s += g.arc(cx, cy, 26, 0, o.deg, 'pu', 2.5);
        s += g.l(cx, cy, px, py, 'ink', 3);
        if (o.tri) {
          s += g.l(px, py, px, cy, 'y', 3.5) + g.l(cx, cy, px, cy, 'x', 3.5) + g.rt(px, cy, px > cx ? -1 : 1, py < cy ? -1 : 1, 10);
        }
        if (o.ref) {
          const rd = o.ref, base = px >= cx ? 0 : 180, sgn = (py < cy) === (px >= cx) ? 1 : -1;
          s += g.arc(cx, cy, 40, base, base + sgn * rd * (px >= cx ? 1 : 1) * (base ? -1 : 1) * -1 * -1, 'hl', 4, false);
        }
        s += g.dot(px, py, o.dc || 'ink', 6.5);
        if (o.ptl) s += g.t(px + (px >= cx ? 10 : -10), py + (py < cy ? -10 : 22), o.ptl, o.ptc || 'ink', px >= cx ? 'start' : 'end', 15);
      }
      return s;
    },
    box: (x, y, w, h, c = 'hl') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col(c)}" opacity=".22"/>`,
    cheer: () => {
      let s = '';
      let seed = 7;
      const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const cs = ['x', 'y', 'r', 'hl', 'pu'];
      for (let i = 0; i < 34; i++) {
        const x = 30 + r() * 360, y = 20 + r() * 80, w = 6 + r() * 8, h = 10 + r() * 8;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${col(cs[i % 5])}" transform="rotate(${r() * 90 - 45} ${x} ${y})" class="conf" style="animation-delay:${(r() * .6).toFixed(2)}s"/>`;
      }
      s += `<g class="pop"><circle cx="210" cy="150" r="54" fill="var(--ok)"/><path d="M184 152 L204 172 L240 132" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += g.t(210, 238, 'You have got it. Now try the questions below.', 'ink', 'middle', 17, 700);
      return g.svg(s);
    }
  };
  /* reference-angle wedge between terminal side and the x-axis */
  g.wedge = (deg, cx = 210, cy = 130, r = 38) => {
    const q = ((deg % 360) + 360) % 360;
    let a0, a1;
    if (q <= 90) { a0 = 0; a1 = q; } else if (q <= 180) { a0 = q; a1 = 180; } else if (q <= 270) { a0 = 180; a1 = q; } else { a0 = q; a1 = 360; }
    const p0 = [cx + r * Math.cos(rad(a0)), cy - r * Math.sin(rad(a0))], p1 = [cx + r * Math.cos(rad(a1)), cy - r * Math.sin(rad(a1))];
    return `<path d="M${cx} ${cy} L${p0[0]} ${p0[1]} A${r} ${r} 0 0 0 ${p1[0]} ${p1[1]} Z" fill="var(--hl)" opacity=".55"/>`;
  };
  return g;
})();
