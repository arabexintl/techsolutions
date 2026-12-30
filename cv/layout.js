// Lays a CV out as a list of drawing operations in points on A4 pages.
// The same list draws the on-screen preview (SVG) and the PDF, so both always match.
// Positions run from the reading edge, so the Arabic page is a true mirror of the English one.
const PW = 595.28, PH = 841.89;
const bidi = bidi_js();
const meas = document.createElement('canvas').getContext('2d');
const widths = new Map();
const LRI = '\u2068', PDI = '\u2069', MARKS = /[\u200e\u200f\u2066-\u2069]/g;
const iso = s => s ? '\u2066' + s.replace(/ /g, '\u00a0') + PDI : '';

// Keeps only characters the CV fonts contain, so the PDF never shows empty boxes.
const fit = s => String(s).replace(/₹/g, 'Rs ').replace(/[^\n\x20-\x7e\u00a0-\u00ff\u0600-\u06ff\u2013\u2014\u2018-\u201d\u2022\u2026\u20ac\u2066-\u2069]/g, c => { const b = c.normalize('NFKD').replace(/[^\x20-\x7e\u0600-\u06ff]/g, ''); return b || (/\s/.test(c) ? ' ' : ''); });

function wid(str, font, w, size) {
  const k = font + w + str;
  let v = widths.get(k);
  if (v === undefined) { meas.font = `${w} 100px "${font}"`; v = meas.measureText(str).width / 100; widths.set(k, v); if (widths.size > 20000) widths.clear(); }
  return v * size;
}

// Splits one line into left-to-right and right-to-left runs, in visual order.
function runs(line, rtl) {
  const { levels } = bidi.getEmbeddingLevels(line, rtl ? 'rtl' : 'ltr');
  let out = [];
  for (let i = 0; i < line.length; i++) {
    if (/[\u200e\u200f\u2066-\u2069]/.test(line[i])) continue;
    const l = levels[i], r = out[out.length - 1];
    if (r && r.l === l) r.s += line[i]; else out.push({ l, s: line[i] });
  }
  const max = Math.max(0, ...out.map(r => r.l));
  for (let lv = max; lv > 0; lv--) for (let i = 0; i < out.length; i++) if (out[i].l >= lv) {
    let j = i; while (j < out.length && out[j].l >= lv) j++;
    out = [...out.slice(0, i), ...out.slice(i, j).reverse(), ...out.slice(j)]; i = j;
  }
  return out;
}

function wrap(text, font, w, size, max) {
  const lines = [];
  for (const para of fit(text).split('\n')) {
    let cur = '';
    for (let word of para.split(' ')) {
      const next = cur ? cur + ' ' + word : word;
      if (wid(next.replace(MARKS, ''), font, w, size) <= max) { cur = next; continue; }
      if (cur) lines.push(cur);
      while (wid(word.replace(MARKS, ''), font, w, size) > max && word.length > 1) {
        let n = word.length - 1;
        while (n > 1 && wid(word.slice(0, n), font, w, size) > max) n--;
        lines.push(word.slice(0, n)); word = word.slice(n);
      }
      cur = word;
    }
    lines.push(cur);
  }
  return lines;
}

class Sheet {
  constructor(rtl, font, scale) { this.rtl = rtl; this.font = font; this.k = scale; this.pages = [[]]; this.onPage = null; }
  page(n) { while (this.pages.length <= n) { this.pages.push([]); if (this.onPage) this.onPage(this.pages.length - 1); } return this.pages[n]; }
  rect(p, x, y, w, h, c, r = 0) { this.page(p).push({ t: 'rect', x: this.rtl ? PW - x - w : x, y, w, h, c, r }); }
  image(p, x, y, w, h, src) { this.page(p).push({ t: 'img', x: this.rtl ? PW - x - w : x, y, w, h, src }); }
  // y is the baseline; align is start, center or end within width w
  line(p, str, x, y, w, o) {
    str = fit(str);
    const rs = runs(str, this.rtl).map(r => ({ ...r, w: wid(r.s, this.font, o.w, o.s) }));
    const total = rs.reduce((a, r) => a + r.w, 0);
    let at = x + (o.a === 'end' ? w - total : o.a === 'center' ? (w - total) / 2 : 0);
    if (this.rtl) at = PW - at - total;
    if (o.miss) this.page(p).push({ t: 'miss', x: at, y: y + 2, w: total });
    for (const r of rs) { this.page(p).push({ t: 'text', s: r.s, x: at, y, w: r.w, z: o.s, b: o.w, c: o.c, rtl: r.l % 2 === 1 }); at += r.w; }
  }
}

// A column that fills downwards and carries on to the next page.
class Flow {
  constructor(sheet, x, w, y, top, bottom = PH - 44) { Object.assign(this, { sh: sheet, x, w, y, top, bottom, p: 0 }); }
  need(h) { if (this.y + h > this.bottom) { this.p++; this.y = this.top; this.sh.page(this.p); } }
  gap(h) { this.y += h * this.sh.k; }
  text(str, o) {
    const s = o.s * this.sh.k, lh = s * (o.lh || (this.sh.font === 'CVSerif' ? (this.sh.rtl ? 1.62 : 1.36) : (this.sh.rtl ? 1.56 : 1.42))), ind = o.ind || 0;
    wrap(str, this.sh.font, o.w, s, this.w - ind - (o.pad || 0)).forEach((ln, i) => {
      this.need(lh);
      if (o.bullet && !i) this.sh.rect(this.p, this.x + 1, this.y + lh / 2 - 1.2, 2.8, 2.8, o.bullet, 1.4);
      this.sh.line(this.p, ln, this.x + ind, this.y + lh / 2 + s * .34, this.w - ind, { ...o, s });
      this.y += lh;
    });
  }
}

/* ---------- Turning the saved details into words for one language ---------- */
function yearsText(m, ar) {
  const y = Math.floor(m / 12);
  if (!ar) return y === 1 ? '1 year' : y + ' years';
  return y === 1 ? 'سنة واحدة' : y === 2 ? 'سنتين' : y <= 10 ? y + ' سنوات' : y + ' سنة';
}
const nowM = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const monthNo = (y, m) => +y > 1900 ? +y * 12 + ((+m || 1) - 1) : null;
function expMonths(list, only) {
  const seen = new Set();
  for (const e of list) {
    if (only && !only(e)) continue;
    const a = monthNo(e.y1, e.m1), b = e.now ? nowM() : monthNo(e.y2, e.m2);
    if (a && b) for (let i = a; i < b && i < a + 720; i++) seen.add(i);
  }
  return seen.size;
}
const inGulf = e => (e.place.en || '').toLowerCase().split(',').some(p => GULF.includes(p.trim()));

function content(d, lang) {
  const ar = lang === 'ar', L = (e, a) => ar ? a : e, fem = d.gender === 'f';
  let missing = 0;
  // A two-language value: Arabic page falls back to English and is marked as missing.
  const v = o => {
    if (!o) return null;
    let en = (o.en || '').trim(), a = (o.ar || '').trim();
    if (!en && !a) return null;
    const n = String(o.n || '').trim() || '__';
    if (o.num) { en = en.replace('#', n); a = a.replace('#', n); }
    if (!ar) return { s: en || a, miss: !en };
    if (!a || a === en && !/^[\x20-\x7e]*$/.test(en)) missing++;
    return { s: a || en, miss: !a };
  };
  const pick = (g, k) => { const p = PICK[g][k]; return p ? (ar ? (fem && p[2]) || p[1] : p[0]) : ''; };
  const date = (y, m) => !y ? '' : (m ? MONTHS[ar ? 1 : 0][m - 1].slice(0, ar ? 20 : 3) + '\u00a0' : '') + y;
  const span = e => [date(e.y1, e.m1), e.now ? L('Present', 'حتى الآن') : date(e.y2, e.m2)].filter(Boolean).join(' – ');
  const sep = ar ? '، ' : ', ';
  const join = (...xs) => { xs = xs.filter(Boolean); return xs.length ? { s: xs.map(x => x.s).join(sep), miss: xs.some(x => x.miss) } : null; };
  const study = d.purpose === 'study', facts = [];
  const add = (k, val) => val && val.s && facts.push({ k, v: val.s, miss: val.miss });
  const dob = d.dob ? iso(d.dob.split('-').reverse().join('/')) : '';
  add(L('Nationality', 'الجنسية'), v(d.nation));
  if (study) {
    add(L('Applying for', 'الدرجة المطلوبة'), { s: pick('level', d.level) });
    add(L('Field of study', 'التخصص المطلوب'), v(d.field));
    if (+d.juz) add(L('Quran memorised', 'المحفوظ من القرآن'), { s: +d.juz >= 30 ? L('Complete, 30 juz', 'كاملًا، 30 جزءًا') : +d.juz === 1 ? L('1 juz', 'جزء واحد') : +d.juz === 2 ? L('2 juz', 'جزءان') : d.juz + L(' juz', +d.juz <= 10 ? ' أجزاء' : ' جزءًا') });
  } else {
    add(L('Visa', 'التأشيرة'), { s: pick('visa', d.visa) });
    add(L('Can join', 'الالتحاق بالعمل'), { s: pick('notice', d.notice) });
    const lic = d.licences.map(l => pick('licence', l)).filter(Boolean);
    add(L('Driving', 'القيادة'), { s: lic.join(sep) });
  }
  add(L('Date of birth', 'تاريخ الميلاد'), { s: dob });
  add(L('Marital status', 'الحالة الاجتماعية'), { s: pick('marital', d.marital) });
  const contact = [d.phone && iso(d.phone.trim()), d.email && iso(d.email.trim())].filter(Boolean);
  const loc = v(d.location);
  const exp = d.exp.map(e => ({ title: v(e.title), sub: join(v(e.company), v(e.place)), when: span(e), lines: e.lines.map(v).filter(Boolean) })).filter(e => e.title || e.sub || e.lines.length);
  const edu = d.edu.map(e => ({ title: v(e.title), sub: join(v(e.place), v(e.grade)), when: e.now ? L('Studying now', 'قيد الدراسة') : String(e.year || ''), lines: [] })).filter(e => e.title || e.sub);
  const cert = d.cert.map(e => ({ title: v(e.title), sub: v(e.place), when: String(e.year || ''), lines: [] })).filter(e => e.title);
  const skills = d.skills.map(v).filter(Boolean);
  const langs = d.langs.map(l => { const n = v(l.name); return n && { s: n.s + (l.level ? ` (${pick('fluency', l.level)})` : ''), n: n.s, lv: pick('fluency', l.level), miss: n.miss }; }).filter(Boolean);
  const refs = d.refs.map(r => ({ title: v(r.name), sub: join(v(r.role)), when: '', lines: [], tail: r.contact ? iso(r.contact.trim()) : '' })).filter(r => r.title);
  const T = {
    summary: L('Profile', 'نبذة'), exp: L('Work experience', 'الخبرة العملية'), edu: L('Education', 'التعليم'),
    cert: study ? L('Courses and certificates', 'الدورات والشهادات') : L('Certificates and training', 'الشهادات والتدريب'),
    skills: L('Skills', 'المهارات'), langs: L('Languages', 'اللغات'), refs: study ? L('Recommendations', 'التزكيات') : L('References', 'المراجع'), facts: L('Details', 'البيانات'), contact: L('Contact', 'التواصل'),
  };
  const c = { ar, study, name: v(d.name) || { s: L('Your name', 'الاسم'), ghost: 1 }, title: v(d.title), summary: v(d.summary), contact, loc, facts, exp, edu, cert, skills, langs, refs, T, photo: d.photoOn && d.photo };
  c.missing = missing;
  c.order = study ? ['summary', 'edu', 'cert', 'langs', 'exp', 'skills', 'refs'] : ['summary', 'exp', 'skills', 'edu', 'cert', 'langs', 'refs'];
  return c;
}

/* ---------- Designs ---------- */
const INK = '#16181d', GREY = '#565c68';
const mix = (hex, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, '0')).join('');
const joinAll = (xs, ar) => ({ s: xs.map(x => x.s).join(ar ? '، ' : ', '), miss: xs.some(x => x.miss) });

function entry(f, e, st) {
  const k = f.sh.k, dw = e.when ? wid(e.when, f.sh.font, 400, 9.6 * k) + 12 : 0;
  f.need(46 * k);
  const y = f.y, p = f.p, lh = 11 * k * 1.45;
  if (e.when) f.sh.line(p, e.when, f.x, y + lh / 2 + 9.6 * k * .34, f.w, { s: 9.6 * k, w: 400, c: GREY, a: 'end' });
  if (e.title) f.text(e.title.s, { s: 11, w: st.bold, c: INK, pad: dw, miss: e.title.miss });
  if (e.sub) f.text(e.sub.s, { s: 10, w: 400, c: st.sub || GREY, pad: e.title ? 0 : dw, miss: e.sub.miss });
  if (e.tail) f.text(e.tail, { s: 10, w: 400, c: GREY });
  if (e.lines.length) f.gap(2);
  for (const l of e.lines) f.text(l.s, { s: 10, w: 400, c: INK, ind: 12, bullet: st.accent, miss: l.miss });
  f.gap(7);
}

function section(f, c, id, st) {
  const val = c[id];
  if (!val || (Array.isArray(val) && !val.length)) return;
  f.need(62 * f.sh.k); st.head(f, c.T[id]);
  if (id === 'summary') f.text(val.s, { s: 10.4, w: 400, c: INK, miss: val.miss });
  else if (id === 'skills' || id === 'langs') { const j = joinAll(val, c.ar); f.text(j.s, { s: 10.4, w: 400, c: INK, miss: j.miss }); }
  else { val.forEach(e => entry(f, e, st)); f.gap(-7); }
  f.gap(st.after || 13);
}

const DESIGNS = {
  strip(c, A, k) {
    const sh = new Sheet(c.ar, 'CVSans', k), M = 46, W = PW - 2 * M, ph = c.photo ? 88 : 0;
    const f = new Flow(sh, M, W - ph, 40, 44);
    if (c.photo) sh.image(0, PW - M - 72, 38, 72, 90, c.photo);
    f.text(c.name.s, { s: 26, w: 700, c: c.name.ghost ? '#b9bec9' : INK, lh: c.ar ? 1.4 : 1.2, miss: c.name.miss });
    if (c.title) f.text(c.title.s, { s: 13, w: 600, c: A, miss: c.title.miss });
    f.gap(3);
    const line = [...c.contact, c.loc && c.loc.s].filter(Boolean).join('   ');
    if (line) f.text(line, { s: 10, w: 400, c: GREY, miss: c.loc && c.loc.miss });
    f.y = Math.max(f.y + 12, c.photo ? 142 : 0); f.w = W;
    if (c.facts.length) {
      const n = c.facts.length, per = n > 4 ? Math.ceil(n / 2) : n, cw = W / per, rows = [];
      for (let i = 0; i < n; i += per) rows.push(c.facts.slice(i, i + per).map(x => ({ ...x, ls: wrap(x.v, sh.font, 600, 10.2 * k, cw - 10) })));
      const hs = rows.map(r => (19 + 14.5 * Math.max(...r.map(x => x.ls.length))) * k), H = hs.reduce((a, b) => a + b, 0) + 20;
      sh.rect(0, 0, f.y, PW, H, mix(A, .9));
      let y = f.y + 10;
      rows.forEach((r, ri) => {
        r.forEach((x, i) => {
          sh.line(0, x.k, M + i * cw, y + 11 * k, cw, { s: 8.6 * k, w: 400, c: mix(A, .12) });
          x.ls.forEach((l, j) => sh.line(0, l, M + i * cw, y + (26 + j * 14.5) * k, cw, { s: 10.2 * k, w: 600, c: INK, miss: x.miss }));
        });
        y += hs[ri];
      });
      f.y += H;
    }
    f.gap(16);
    const st = { accent: A, bold: 600, head(f, t) { f.text(t, { s: 12.6, w: 700, c: A }); f.gap(3); } };
    c.order.forEach(id => section(f, c, id, st));
    return sh;
  },
  side(c, A, k) {
    const sh = new Sheet(c.ar, 'CVSans', k), S = 190, P = 24, white = '#ffffff', soft = mix(A, .82);
    sh.onPage = n => sh.pages[n].push({ t: 'rect', x: c.ar ? PW - S : 0, y: 0, w: S, h: PH, c: A, r: 0 });
    sh.onPage(0);
    const f = new Flow(sh, P, S - 2 * P + 6, 36, 40);
    if (c.photo) { sh.image(0, P, 36, 92, 115, c.photo); f.y = 168; }
    const h = t => { f.need(40); f.text(t, { s: 11.4, w: 700, c: white }); f.gap(3); };
    if (c.contact.length || c.loc) { h(c.T.contact); c.contact.forEach(x => f.text(x, { s: 9.6, w: 400, c: soft })); if (c.loc) f.text(c.loc.s, { s: 9.6, w: 400, c: soft, miss: c.loc.miss }); f.gap(14); }
    if (c.facts.length) { h(c.T.facts); c.facts.forEach(x => { f.need(32); f.text(x.k, { s: 8.6, w: 400, c: soft }); f.text(x.v, { s: 10, w: 600, c: white, miss: x.miss }); f.gap(4); }); f.gap(10); }
    if (c.langs.length) { h(c.T.langs); c.langs.forEach(x => f.text(x.s, { s: 9.8, w: 400, c: white, miss: x.miss })); f.gap(14); }
    if (c.skills.length) { h(c.T.skills); c.skills.forEach(x => f.text(x.s, { s: 9.8, w: 400, c: white, miss: x.miss })); }
    const m = new Flow(sh, S + 28, PW - S - 28 - 36, 36, 44);
    m.text(c.name.s, { s: 25, w: 700, c: c.name.ghost ? '#b9bec9' : INK, lh: c.ar ? 1.4 : 1.2, miss: c.name.miss });
    if (c.title) m.text(c.title.s, { s: 13, w: 600, c: A, miss: c.title.miss });
    m.gap(16);
    const st = { accent: A, bold: 600, head(f, t) { f.text(t, { s: 12.6, w: 700, c: A }); f.gap(3); } };
    c.order.filter(i => i !== 'skills' && i !== 'langs').forEach(id => section(m, c, id, st));
    return sh;
  },
  classic(c, A, k) {
    const sh = new Sheet(c.ar, 'CVSerif', k), M = 56, W = PW - 2 * M;
    const f = new Flow(sh, M, W, 42, 48);
    if (c.photo) sh.image(0, PW - M - 68, 40, 68, 85, c.photo);
    if (c.photo) { f.x = M + 76; f.w = W - 152; }
    f.text(c.name.s, { s: 28, w: 700, c: c.name.ghost ? '#b9bec9' : A, a: 'center', lh: c.ar ? 1.5 : 1.15, miss: c.name.miss });
    if (c.title) f.text(c.title.s, { s: 14, w: 400, c: INK, a: 'center', miss: c.title.miss });
    const line = [...c.contact, c.loc && c.loc.s].filter(Boolean).join('   ');
    if (line) f.text(line, { s: 11, w: 400, c: GREY, a: 'center', miss: c.loc && c.loc.miss });
    f.x = M; f.w = W; f.y = Math.max(f.y + 10, c.photo ? 136 : 0);
    sh.rect(f.p, M, f.y, W, 1.6, A); sh.rect(f.p, M, f.y + 3.4, W, .5, A); f.y += 14;
    const st = { accent: A, bold: 700, after: 11, head(f, t) { f.text(t, { s: 14.5, w: 700, c: A, lh: 1.4 }); sh.rect(f.p, f.x, f.y, f.w, .6, mix(A, .55)); f.gap(5); } };
    if (c.facts.length) {
      const half = W / 2, lh = (c.ar ? 18 : 16) * k;
      const lw = Math.max(...c.facts.map(x => wid(x.k, sh.font, 400, 11 * k))) + 12;
      for (let i = 0; i < c.facts.length; i += 2) {
        const row = c.facts.slice(i, i + 2).map(x => ({ ...x, ls: wrap(x.v, sh.font, 700, 11 * k, half - lw - 8) }));
        row.forEach((x, j) => { sh.line(0, x.k, M + j * half, f.y + 11 * k, lw, { s: 11 * k, w: 400, c: GREY }); x.ls.forEach((l, q) => sh.line(0, l, M + j * half + lw, f.y + 11 * k + q * lh, half - lw, { s: 11 * k, w: 700, c: INK, miss: x.miss })); });
        f.y += lh * Math.max(...row.map(x => x.ls.length));
      }
      f.gap(10);
    }
    c.order.forEach(id => section(f, c, id, st));
    return sh;
  },
  plain(c, A, k) {
    const sh = new Sheet(c.ar, 'CVSans', k), f = new Flow(sh, 54, PW - 108, 44, 48);
    f.text(c.name.s, { s: 20, w: 700, c: c.name.ghost ? '#b9bec9' : INK, lh: c.ar ? 1.45 : 1.25, miss: c.name.miss });
    if (c.title) f.text(c.title.s, { s: 12, w: 600, c: INK, miss: c.title.miss });
    const line = [...c.contact, c.loc && c.loc.s].filter(Boolean).join(' | ');
    if (line) f.text(line, { s: 10, w: 400, c: INK, miss: c.loc && c.loc.miss });
    c.facts.forEach(x => f.text(`${x.k}: ${x.v}`, { s: 10, w: 400, c: INK, miss: x.miss }));
    f.gap(12);
    const st = { accent: INK, bold: 600, sub: INK, head(f, t) { f.text(t, { s: 12, w: 700, c: INK }); f.gap(2); } };
    c.order.forEach(id => section(f, c, id, st));
    return sh;
  },
};

// Builds the pages. A few lines spilling on to a new page are pulled back by tightening slightly.
function buildCV(d, lang) {
  const c = content(d, lang), make = k => DESIGNS[d.design](c, d.accent, k);
  let sh = make(1);
  // A short CV gets slightly larger text so the page looks full.
  if (sh.pages.length === 1) for (const k of [1.12, 1.08, 1.04]) { const t = make(k); if (t.pages.length === 1) { sh = t; break; } }
  if (sh.pages.length > 1) for (const k of [.97, .94, .91, .88]) { const t = make(k); if (t.pages.length < sh.pages.length) { sh = t; break; } }
  return { pages: sh.pages, font: sh.font, missing: c.missing, c };
}

const esc = s => String(s).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
function pageSVG(ops, font, label) {
  return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/>` + ops.map(o =>
    o.t === 'rect' ? `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${o.r}" fill="${o.c}"/>` :
    o.t === 'img' ? `<image x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" href="${esc(o.src)}" preserveAspectRatio="xMidYMid slice"/>` :
    o.t === 'miss' ? `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="2" fill="#ff9d00"/>` :
    `<text x="${o.rtl ? o.x + o.w : o.x}" y="${o.y}" font-family="${font}" font-size="${o.z}" font-weight="${o.b}" fill="${o.c}" style="white-space:pre;direction:${o.rtl ? 'rtl' : 'ltr'};unicode-bidi:bidi-override">${esc(o.s)}</text>`).join('') + '</svg>';
}

/* ---------- PDF ---------- */
const loadScript = src => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('load')); }; document.head.append(s); });
const FONT_FILES = { CVSans: { 400: 'fonts/cvsans-400.ttf', 600: 'fonts/cvsans-600.ttf', 700: 'fonts/cvsans-700.ttf' }, CVSerif: { 400: 'fonts/cvserif-400.ttf', 700: 'fonts/cvserif-700.ttf' } };
const LAMALEF = { 0x627: 0xFEFB, 0x623: 0xFEF7, 0x625: 0xFEF9, 0x622: 0xFEF5 };

async function makePDF(d, lang) {
  await loadScript('lib/pdf-lib.min.js'); await loadScript('lib/fontkit.umd.min.js');
  const { PDFDocument, PDFOperator, PDFArray, PDFNumber, PDFName, PDFHexString, rgb, setFillingColor } = PDFLib;
  const cv = buildCV(d, lang), doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const used = [...new Set(cv.pages.flat().filter(o => o.t === 'text').map(o => o.b))], F = {};
  for (const b of used) {
    const r = await fetch(FONT_FILES[cv.font][b]); if (!r.ok) throw new Error('font');
    const f = F[b] = await doc.embedFont(await r.arrayBuffer(), { subset: true }), fk = f.embedder.font, orig = fk.layout.bind(fk);
    // Lam-alef is one glyph; map it to its own character so copied Arabic text keeps its order.
    fk.layout = (...a) => { const r = orig(...a); for (const g of r.glyphs) { const c = g.codePoints; if (c.length === 2 && c[0] === 0x644 && LAMALEF[c[1]]) g.codePoints = [LAMALEF[c[1]]]; } f.last = r; return r; };
  }
  const col = h => rgb(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
  let img;
  for (const ops of cv.pages) {
    const page = doc.addPage([PW, PH]), num = n => PDFNumber.of(+n.toFixed(3)), keys = {};
    for (const o of ops) {
      if (o.t === 'rect') {
        if (o.r) page.drawCircle({ x: o.x + o.r, y: PH - o.y - o.r, size: o.r, color: col(o.c) });
        else page.drawRectangle({ x: o.x, y: PH - o.y - o.h, width: o.w, height: o.h, color: col(o.c) });
      } else if (o.t === 'img') { img = img || await doc.embedJpg(o.src); page.drawImage(img, { x: o.x, y: PH - o.y - o.h, width: o.w, height: o.h }); }
      else if (o.t === 'text' && o.s) {
        const f = F[o.b], str = o.rtl ? [...o.s].map(ch => bidi.getMirroredCharacter(ch) || ch).join('') : o.s;
        const hex = f.encodeText(str).asString(), { glyphs, positions } = f.last, u = 1000 / f.embedder.font.unitsPerEm;
        const key = keys[o.b] = keys[o.b] || page.node.newFontDictionary(f.name, f.ref);
        const out = [PDFOperator.of('BT'), setFillingColor(col(o.c)), PDFOperator.of('Tf', [key, num(o.z)]), PDFOperator.of('Tm', [1, 0, 0, 1, o.x, PH - o.y].map(num))];
        let arr = PDFArray.withContext(doc.context), buf = '', adj = 0, rise = 0;
        const flushHex = () => { if (buf) { arr.push(PDFHexString.of(buf)); buf = ''; } };
        const flush = () => { flushHex(); if (arr.size()) out.push(PDFOperator.of('TJ', [arr])); arr = PDFArray.withContext(doc.context); };
        glyphs.forEach((g, i) => {
          const ps = positions[i], pre = adj + ps.xOffset * u, r = +(ps.yOffset * u * o.z / 1000).toFixed(3);
          if (r !== rise) { flush(); out.push(PDFOperator.of('Ts', [num(r)])); rise = r; }
          if (Math.abs(pre) > .5) { flushHex(); arr.push(num(-pre)); }
          buf += hex.slice(i * 4, i * 4 + 4);
          adj = (ps.xAdvance - g.advanceWidth - ps.xOffset) * u;
          if (Math.abs(pre) <= .5) adj += pre;
        });
        flush();
        if (rise) out.push(PDFOperator.of('Ts', [num(0)]));
        out.push(PDFOperator.of('ET')); page.pushOperators(...out);
      }
    }
  }
  doc.setTitle(`${cv.c.name.s}, ${lang === 'ar' ? 'السيرة الذاتية' : 'CV'}`, { showInWindowTitleBar: true });
  doc.setAuthor(cv.c.name.s); doc.setCreator('CV maker by Arabex Tech Solutions'); doc.setLanguage(lang);
  return doc.save();
}

// Plain text for pasting into job portals.
function plainText(d, lang) {
  const c = content(d, lang), out = [c.name.s, c.title && c.title.s, [...c.contact, c.loc && c.loc.s].filter(Boolean).join(' | '), '', ...c.facts.map(x => `${x.k}: ${x.v}`)];
  for (const id of c.order) {
    const x = c[id]; if (!x || (Array.isArray(x) && !x.length)) continue;
    out.push('', c.T[id]);
    if (id === 'summary') out.push(x.s); else if (id === 'skills' || id === 'langs') out.push(joinAll(x, c.ar).s);
    else x.forEach(e => out.push([e.title && e.title.s, e.sub && e.sub.s, e.when, e.tail].filter(Boolean).join(' | '), ...e.lines.map(l => '- ' + l.s)));
  }
  return out.filter(x => x !== null && x !== undefined && x !== false).join('\n').replace(MARKS, '').replace(/\u00a0/g, ' ').trim();
}
