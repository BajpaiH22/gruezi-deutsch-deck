// Builds an editable PowerPoint (.pptx) of the deck from src/content.js:
// the 16 main slides and the appendix, with speaker notes, real text, tables, shapes and a native chart.
// Interactions of the web deck (quiz, slider, run button, level switch, animations) become static.
//
// Run:  node scripts-pptx.mjs [--out deck.pptx] [--video "public/demo 1.mp4"] [--poster poster.png]
// The video is embedded only if the file exists (it lives in the public repo: public/demo 1.mp4).
import pptxgen from 'pptxgenjs';
import QRCode from 'qrcode';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { slides, partLabels } from './src/content.js';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const arg = (name, dflt) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : dflt; };
const OUT = arg('out', here('./Gruezi-Deutsch-slides.pptx'));
const VIDEO = arg('video', here('./public/demo 1.mp4'));
const POSTER = arg('poster', here('./public/demo-poster.png'));

// Swiss poster palette (same as styles.css): red = Swiss / our tool / now; ink = standard German; green = done
const K = {
  paper: 'F7F5F0', panel: 'ECE9E2', white: 'FFFFFF', ink: '111111', ink2: '3D3C38', muted: '6B6A64',
  rule: 'D6D3CB', rule2: 'A9A59B', red: 'DA291C', redInk: 'A31F14', redSoft: 'F8E1DD',
  green: '2E7D4F', greenSoft: 'E3F0E7', greenInk: '1E5E3A', blue: '2F5D9E', blueSoft: 'E6ECF5', ochre: 'B7700F',
};
const FONT = 'Arial';
const W = 13.333; // LAYOUT_WIDE: 13.333 × 7.5 in
const M = 0.5;    // outer margin

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = 'Grüezi Deutsch';
pres.subject = 'DPE project, BFH';
pres.author = 'Atakan Can, Bajpai Harshita, Bettschen Ana Estefania, Rabemanantsoa Anjarairina Minohasina Harivola';
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
const S = pres.shapes;

// ── layouts ──────────────────────────────────────────────────────────
pres.defineSlideMaster({ title: 'POSTER', background: { color: K.paper } });
pres.defineSlideMaster({
  title: 'CONTENT',
  background: { color: K.paper },
  objects: [
    { rect: { x: M, y: 0.53, w: 0.2, h: 0.2, fill: { color: K.red }, line: { color: K.red, width: 0 } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.85, y: 0.28, w: W - 0.85 - M, h: 0.7,
      fontFace: FONT, fontSize: 30, bold: true, color: K.ink, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  ],
});

// ── helpers ──────────────────────────────────────────────────────────
const tx = (slide, text, o) => slide.addText(text, { fontFace: FONT, color: K.ink, margin: 0, isTextBox: true, valign: 'top', ...o });
const box = (slide, o, shape = S.ROUNDED_RECTANGLE) => slide.addShape(shape, {
  rectRadius: shape === S.ROUNDED_RECTANGLE ? 0.08 : undefined, fill: { color: K.panel }, line: { color: K.panel, width: 0 }, ...o,
});
const line = (slide, x1, y1, x2, y2, o = {}) => slide.addShape(S.LINE, {
  x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
  flipH: x2 < x1, flipV: y2 < y1, line: { color: K.muted, width: 1.25, ...o },
});
const pill = (slide, text, x, y, o = {}) => {
  const w = o.w || Math.max(0.5, text.length * 0.075 + 0.3);
  box(slide, { x, y, w, h: o.h || 0.26, rectRadius: 0.13, fill: { color: o.fill || K.red }, line: { color: o.line || o.fill || K.red, width: o.lineW ?? 0, dashType: o.dash } });
  tx(slide, text, { x, y, w, h: o.h || 0.26, fontSize: o.size || 9, bold: true, color: o.color || K.white, align: 'center', valign: 'middle', charSpacing: o.cs || 0 });
  return w;
};
const kicker = (slide, text, x, y, w) => tx(slide, text.toUpperCase(), { x, y, w, h: 0.3, fontSize: 11, bold: true, color: K.red, charSpacing: 2 });
const caption = (slide, text, y, o = {}) => tx(slide, text, { x: M, y, w: W - 2 * M, h: o.h || 0.36, fontSize: o.size || 11, color: K.muted, italic: o.italic, ...o });
const notesOf = (s) => String(s.notes || '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
const cellText = (c) => (c && typeof c === 'object' ? c.text : c);
// sentences that only make sense on the live website ("Click a circle …") are left out
const noClick = (t) => String(t || '').split(/(?<=\.)\s+/).filter((x) => !/^Click\b/.test(x)).join(' ');

/** Route line (bottom right): the four parts as stations; `part` is the current one. */
function routeLine(slide, part) {
  const x0 = 8.75, x1 = 12.55, y = 7.0, n = partLabels.length;
  const xs = partLabels.map((_, i) => x0 + ((x1 - x0) * i) / (n - 1));
  line(slide, x0, y, x1, y, { color: K.rule2, width: 1.5 });
  if (part > 1) line(slide, x0, y, xs[part - 1], y, { color: K.ink, width: 3 });
  partLabels.forEach((l, i) => {
    const on = i === part - 1, past = i < part - 1, d = on ? 0.17 : 0.13;
    slide.addShape(S.OVAL, { x: xs[i] - d / 2, y: y - d / 2, w: d, h: d,
      fill: { color: on ? K.red : past ? K.ink : K.paper }, line: { color: on ? K.red : past ? K.ink : K.rule2, width: 1.5 } });
    tx(slide, l, { x: xs[i] - 0.75, y: y + 0.11, w: 1.5, h: 0.22, fontSize: 8, align: 'center', bold: on, color: on ? K.ink : K.muted });
  });
}
function pageLabel(slide, text) { tx(slide, text, { x: M, y: 7.0, w: 2.5, h: 0.25, fontSize: 9, color: K.muted }); }

async function qrImage(url) { return (await QRCode.toDataURL(url, { margin: 0, width: 600, color: { dark: '#111111', light: '#FFFFFF' } })).replace(/^data:/, ''); }

/** A simple table in the deck style. rows: arrays of strings or {text, best, reveal, byLevel}. */
function table(slide, columns, rows, o) {
  const fs = o.fontSize || 11;
  const head = columns.map((c) => ({ text: String(cellText(c)).toUpperCase(), options: { bold: true, color: K.red, fontSize: fs - 2, charSpacing: 1 } }));
  const body = rows.map((r, i) => {
    const cells = r.cells || r;
    return cells.map((c, j) => {
      const obj = c && typeof c === 'object';
      const strong = obj && (c.reveal || c.best);
      const focus = o.focusRow === i;
      return { text: String(cellText(c) ?? ''), options: {
        bold: j === 0 || strong, italic: !!r.muted,
        color: r.muted ? K.muted : strong ? (c.best ? K.green : K.red) : j === 0 ? (focus ? K.red : K.ink) : K.ink2,
        fill: { color: focus ? K.redSoft : K.white },
      } };
    });
  });
  slide.addTable([head, ...body], {
    x: o.x, y: o.y, w: o.w, colW: o.colW, fontFace: FONT, fontSize: fs, color: K.ink2, valign: 'top',
    margin: [0.04, 0.07, 0.04, 0.07], border: { type: 'solid', pt: 0.5, color: K.rule }, fill: { color: K.white },
    rowH: o.rowH, autoPage: false,
  });
}

// ── one renderer per slide type ──────────────────────────────────────
const R = {
  async title(slide, s) {
    kicker(slide, s.kicker, M + 0.3, 0.55, 8);
    tx(slide, s.title.split(' ').join('\n'), { x: M + 0.3, y: 0.85, w: 9, h: 2.75, fontSize: 92, bold: true, lineSpacingMultiple: 0.85, valign: 'middle' });
    slide.addShape(S.RECTANGLE, { x: M + 0.35, y: 3.75, w: 2.7, h: 0.14, fill: { color: K.red }, line: { color: K.red, width: 0 } });
    tx(slide, s.subtitle, { x: M + 0.3, y: 4.05, w: 9.2, h: 0.85, fontSize: 22, color: K.ink2 });
    if (s.authors?.length) tx(slide, s.authors.join(' · '), { x: M + 0.3, y: 4.95, w: 10, h: 0.3, fontSize: 12, color: K.muted });
    if (s.agenda) {
      const x0 = 1.4, x1 = 9.7, y = 6.15, n = s.agenda.length;
      line(slide, x0, y, x1, y, { color: K.red, width: 3 });
      s.agenda.forEach((l, i) => {
        const x = x0 + ((x1 - x0) * i) / (n - 1);
        slide.addShape(S.OVAL, { x: x - 0.17, y: y - 0.17, w: 0.34, h: 0.34, fill: { color: K.paper }, line: { color: K.ink, width: 2.25 } });
        tx(slide, String(i + 1), { x: x - 0.17, y: y - 0.17, w: 0.34, h: 0.34, fontSize: 11, bold: true, align: 'center', valign: 'middle' });
        tx(slide, l, { x: x - 1.1, y: y + 0.25, w: 2.2, h: 0.32, fontSize: 14, bold: true, align: 'center' });
      });
    }
    if (s.qr) {
      const q = Array.isArray(s.qr) ? s.qr[0] : s.qr;
      slide.addImage({ data: await qrImage(q.url), x: 11.35, y: 5.0, w: 1.3, h: 1.3, hyperlink: { url: q.url } });
      tx(slide, q.label, { x: 10.9, y: 6.38, w: 2.2, h: 0.3, fontSize: 11, bold: true, align: 'center' });
    }
  },

  async evidence(slide, s) {
    const y0 = 1.3, gap = 0.3, cw = (W - 2 * M - 2 * gap) / 3;
    s.stats.forEach((st, i) => {
      const x = M + i * (cw + gap);
      box(slide, { x, y: y0, w: cw, h: 1.45 });
      tx(slide, `${st.prefix || ''}${st.value}${st.suffix || ''}`, { x, y: y0 + 0.12, w: cw, h: 0.8, fontSize: 46, bold: true, color: K.red, align: 'center', valign: 'middle' });
      tx(slide, st.label, { x: x + 0.2, y: y0 + 0.95, w: cw - 0.4, h: 0.42, fontSize: 13, color: K.muted, align: 'center' });
    });
    const y1 = 3.05, ch = 2.75;
    s.cards.forEach((c, i) => {
      const x = M + i * (cw + gap);
      box(slide, { x, y: y1, w: cw, h: ch });
      slide.addShape(S.OVAL, { x: x + 0.25, y: y1 + 0.25, w: 0.45, h: 0.45, fill: { color: K.red }, line: { color: K.red, width: 0 } });
      tx(slide, String(i + 1), { x: x + 0.25, y: y1 + 0.25, w: 0.45, h: 0.45, fontSize: 16, bold: true, color: K.white, align: 'center', valign: 'middle' });
      tx(slide, c.heading, { x: x + 0.85, y: y1 + 0.27, w: cw - 1.05, h: 0.42, fontSize: 17, bold: true, valign: 'middle' });
      tx(slide, c.text, { x: x + 0.3, y: y1 + 0.9, w: cw - 0.55, h: ch - 1.05, fontSize: 14, color: K.ink2 });
      if (i < s.cards.length - 1) tx(slide, '→', { x: x + cw, y: y1 + ch / 2 - 0.2, w: gap, h: 0.4, fontSize: 18, bold: true, color: K.red, align: 'center' });
    });
    if (s.footnote) caption(slide, s.footnote, 6.05);
  },

  async venn(slide, s) {
    const o = s.origin;
    if (o) {
      pill(slide, o.letters.join(''), M, 1.2, { w: 0.62, h: 0.42, size: 18, cs: 1 });
      const runs = [];
      o.expansion.forEach((w, i) => {
        runs.push({ text: w[0], options: { bold: true, color: K.red } });
        runs.push({ text: w.slice(1) + (i < o.expansion.length - 1 ? ' ' : ''), options: { italic: true } });
      });
      runs.push({ text: '  →  ', options: { color: K.muted } });
      runs.push({ text: o.result, options: { bold: true, color: K.red } });
      tx(slide, runs, { x: M + 0.8, y: 1.2, w: 8, h: 0.42, fontSize: 20, valign: 'middle' });
      if (o.note) tx(slide, o.note, { x: M, y: 1.7, w: 11, h: 0.3, fontSize: 12, color: K.muted });
    }
    // circles
    const cy = 2.35, d = 3.4, lx = M, rx = M + 2.2;
    slide.addShape(S.OVAL, { x: lx, y: cy, w: d, h: d, fill: { color: K.ink, transparency: 94 }, line: { color: K.ink, width: 2 } });
    slide.addShape(S.OVAL, { x: rx, y: cy, w: d, h: d, fill: { color: K.red, transparency: 90 }, line: { color: K.red, width: 2 } });
    slide.addShape(S.OVAL, { x: rx + 0.15, y: cy + 1.0, w: 1.4, h: 1.4, fill: { color: K.red }, line: { color: K.red, width: 0 } });
    tx(slide, [{ text: s.overlap.heading, options: { bold: true, breakLine: true } }, { text: s.overlap.sub, options: { fontSize: 9 } }],
      { x: rx + 0.15, y: cy + 1.0, w: 1.4, h: 1.4, fontSize: 12, color: K.white, align: 'center', valign: 'middle' });
    tx(slide, [{ text: s.left.heading, options: { bold: true, breakLine: true } }, { text: s.left.sub, options: { fontSize: 10, color: K.muted } }],
      { x: lx + 0.25, y: cy + 1.3, w: 1.8, h: 0.8, fontSize: 14, valign: 'middle' });
    tx(slide, [{ text: s.right.heading, options: { bold: true, color: K.redInk, breakLine: true } }, { text: s.right.sub, options: { fontSize: 10, color: K.muted } }],
      { x: rx + 1.7, y: cy + 1.3, w: 1.55, h: 0.8, fontSize: 14, align: 'right', valign: 'middle' });
    // the three regions with their examples
    const px = 6.55, pw = W - M - px, ph = 1.48, regions = [[s.left, K.ink], [s.overlap, K.red], [s.right, K.redInk]];
    regions.forEach(([r, col], i) => {
      const y = 2.1 + i * (ph + 0.12);
      box(slide, { x: px, y, w: pw, h: ph, fill: { color: i === 1 ? K.redSoft : K.panel }, line: { color: i === 1 ? K.red : K.panel, width: i === 1 ? 1.5 : 0 } });
      tx(slide, r.heading, { x: px + 0.2, y: y + 0.1, w: pw - 0.4, h: 0.3, fontSize: 15, bold: true, color: col });
      tx(slide, r.text, { x: px + 0.2, y: y + 0.4, w: pw - 0.4, h: 0.52, fontSize: 11, color: K.ink2 });
      tx(slide, r.examples.join('  ·  '), { x: px + 0.2, y: y + 0.93, w: pw - 0.4, h: 0.48, fontSize: 10.5, bold: true, color: K.ink });
    });
    if (noClick(s.caption)) tx(slide, noClick(s.caption), { x: M, y: 6.35, w: 5.8, h: 0.3, fontSize: 12, color: K.muted });
  },

  async scope(slide, s) {
    if (s.author) kicker(slide, s.author, M, 1.12, W - 2 * M);
    const gap = 0.3, cw = (W - 2 * M - 2 * gap) / 3;
    s.constraints.forEach((c, i) => {
      box(slide, { x: M + i * (cw + gap), y: 1.55, w: cw, h: 0.7 });
      tx(slide, c.label, { x: M + i * (cw + gap) + 0.25, y: 1.55, w: cw - 0.5, h: 0.7, fontSize: 15, valign: 'middle' });
    });
    tx(slide, [
      { text: s.from, options: { strike: 'sngStrike', color: K.ink2 } },
      { text: '   →   ', options: { color: K.muted } },
      { text: s.to, options: { color: K.red } },
    ], { x: M, y: 2.5, w: W - 2 * M, h: 0.9, fontSize: 40, bold: true, align: 'center', valign: 'middle' });
    const ex = s.example;
    if (ex) {
      box(slide, { x: M + 0.8, y: 3.6, w: W - 2 * M - 1.6, h: 1.55 });
      const keep = ex.keep || [];
      const toRuns = ex.to.split(' ').flatMap((w, i, a) => [{ text: w, options: keep.some((k) => w.includes(k)) ? { color: K.red, underline: { style: 'heavy', color: K.red } } : {} }, ...(i < a.length - 1 ? [{ text: ' ' }] : [])]);
      tx(slide, [{ text: ex.from, options: { italic: true, color: K.ink2 } }, { text: '   →   ', options: { color: K.muted } }, ...toRuns],
        { x: M + 1, y: 3.72, w: W - 2 * M - 2, h: 0.6, fontSize: 26, bold: true, align: 'center', valign: 'middle' });
      tx(slide, `${s.from}  →  ${s.to}`, { x: M + 1, y: 4.32, w: W - 2 * M - 2, h: 0.28, fontSize: 11, bold: true, color: K.muted, align: 'center' });
      if (ex.note) tx(slide, ex.note, { x: M + 1, y: 4.62, w: W - 2 * M - 2, h: 0.45, fontSize: 12, italic: true, color: K.muted, align: 'center' });
    }
    if (s.levels) {
      const items = s.levels.items, cw2 = 2.3, total = 2.1 + items.length * (cw2 + 0.25);
      let x = (W - total) / 2;
      tx(slide, s.levels.label, { x, y: 5.5, w: 2, h: 0.45, fontSize: 14, color: K.muted, valign: 'middle' });
      x += 2.1;
      items.forEach((l) => {
        box(slide, { x, y: 5.5, w: cw2, h: 0.45, rectRadius: 0.22, fill: { color: K.white }, line: { color: K.red, width: 1.5 } });
        pill(slide, l.code, x + 0.07, 5.57, { w: 0.55, h: 0.31, size: 11 });
        tx(slide, l.name, { x: x + 0.7, y: 5.5, w: cw2 - 0.75, h: 0.45, fontSize: 13, color: K.ink2, valign: 'middle' });
        x += cw2 + 0.25;
      });
    }
  },

  async split(slide, s) {
    let y = 1.25;
    if (s.move) {
      const regions = s.move.regions, t = regions.findIndex((r) => r.target), rw = 2.6, aw = 1.6;
      let x = (W - (regions.length * rw + (regions.length - 1) * aw)) / 2;
      regions.forEach((r, i) => {
        if (i > 0) {
          const right = i <= t;
          line(slide, x + 0.1, y + 0.37, x + aw - 0.1, y + 0.37, { color: K.red, width: 2.25, [right ? 'endArrowType' : 'beginArrowType']: 'triangle' });
          if (s.move.label) tx(slide, s.move.label, { x, y: y + 0.05, w: aw, h: 0.25, fontSize: 9, color: K.muted, align: 'center' });
          x += aw;
        }
        box(slide, { x, y, w: rw, h: 0.75, fill: { color: r.target ? K.redSoft : K.paper }, line: { color: r.target ? K.red : K.ink, width: 1.5 } });
        tx(slide, [{ text: r.code, options: { bold: true, fontSize: 17, color: r.target ? K.red : K.ink, breakLine: true } }, { text: r.name, options: { fontSize: 10, color: K.ink2 } }],
          { x, y, w: rw, h: 0.75, align: 'center', valign: 'middle' });
        x += rw;
      });
      y += 1.05;
    }
    const gap = 0.4, cw = (W - 2 * M - gap) / 2, ch = s.note ? 6.35 - y - 0.55 : 6.35 - y;
    [s.left, s.right].forEach((col, i) => {
      const x = M + i * (cw + gap);
      box(slide, { x, y, w: cw, h: ch });
      tx(slide, col.heading, { x: x + 0.3, y: y + 0.22, w: cw - 0.6, h: 0.4, fontSize: 19, bold: true, color: K.red });
      tx(slide, col.items.map((it, k) => ({ text: it, options: { bullet: { indent: 14 }, breakLine: k < col.items.length - 1 } })),
        { x: x + 0.3, y: y + 0.75, w: cw - 0.6, h: ch - 0.95, fontSize: 15, color: K.ink2, paraSpaceAfter: 8 });
    });
    if (s.note) caption(slide, s.note, y + ch + 0.15);
  },

  async quadrant(slide, s) {
    const gx = 1.75, gy = 1.75, cw = 2.55, chh = 1.55, gap = 0.12;
    s.columns.forEach((c, i) => tx(slide, c, { x: gx + i * (cw + gap), y: gy - 0.38, w: cw, h: 0.3, fontSize: 13, bold: true, align: 'center' }));
    s.rows.forEach((r, i) => tx(slide, r, { x: M + 0.15, y: gy + i * (chh + gap), w: gx - M - 0.3, h: chh, fontSize: 13, bold: true, align: 'right', valign: 'middle' }));
    s.cells.forEach((c, i) => {
      const x = gx + (i % 2) * (cw + gap), y = gy + Math.floor(i / 2) * (chh + gap);
      box(slide, { x, y, w: cw, h: chh, fill: { color: c.on ? K.redSoft : K.panel }, line: { color: c.on ? K.red : K.rule, width: c.on ? 2 : 1 } });
      tx(slide, c.label, { x: x + 0.18, y: y + 0.18, w: cw - 0.36, h: 0.35, fontSize: 16, bold: true, color: c.on ? K.redInk : K.ink });
      tx(slide, c.text, { x: x + 0.18, y: y + 0.58, w: cw - 0.36, h: chh - 0.7, fontSize: 11, color: c.on ? K.ink2 : K.muted });
    });
    tx(slide, s.xLabel.toUpperCase(), { x: gx, y: gy + 2 * chh + gap + 0.1, w: 2 * cw + gap, h: 0.25, fontSize: 9, color: K.muted, align: 'center', charSpacing: 1 });
    tx(slide, s.yLabel.toUpperCase(), { x: M - 0.35, y: gy + chh - 0.12, w: 1.2, h: 0.25, fontSize: 9, color: K.muted, align: 'center', rotate: 270, charSpacing: 1 });
    const sx = gx + 2 * cw + gap + 0.5, sw = W - M - sx;
    if (s.statement) tx(slide, s.statement, { x: sx, y: gy - 0.35, w: sw, h: 1.95, fontSize: 15, color: K.ink });
    if (s.insight) {
      box(slide, { x: sx, y: gy + 1.75, w: sw, h: 1.3 });
      tx(slide, s.insight, { x: sx + 0.25, y: gy + 1.85, w: sw - 0.5, h: 1.1, fontSize: 13, italic: true, color: K.ink2, valign: 'middle' });
    }
    if (s.citation) caption(slide, s.citation, 6.55, { size: 9 });
  },

  async tables(slide, s) {
    const tbls = s.tables, gap = 0.3, total = tbls.reduce((a, t) => a + (t.width || 1), 0), avail = W - 2 * M - gap * (tbls.length - 1);
    let x = M;
    const fs = s.size === 'xsmall' ? 11 : 12;
    tbls.forEach((t) => {
      const w = (avail * (t.width || 1)) / total;
      tx(slide, t.heading.toUpperCase(), { x, y: 1.2, w, h: 0.28, fontSize: 10, bold: true, color: K.muted, charSpacing: 1 });
      const n = t.columns.length;
      const colW = n === 2 ? [w * 0.42, w * 0.58] : n === 3 ? (t.columns[0] === 'Who' ? [w * 0.12, w * 0.45, w * 0.43] : [w * 0.3, w * 0.25, w * 0.45]) : null;
      table(slide, t.columns, t.rows, { x, y: 1.52, w, colW, fontSize: fs });
      x += w + gap;
    });
    if (s.note) caption(slide, s.note, 6.55);
  },

  async table(slide, s) {
    const n = s.columns.length;
    const colW = n === 4 ? [2.6, 2.6, 3.3, 3.83] : n === 7 ? [0.55, 1.15, 1.1, 2.6, 1.35, 2.5, 3.08] : null;
    table(slide, s.columns, s.rows, { x: M, y: 1.25, w: W - 2 * M, colW, fontSize: n === 7 ? 11 : 12, focusRow: s.focus });
    if (s.note) caption(slide, s.note, 6.5, { h: 0.45 });
  },

  async dsr(slide, s) {
    const n = s.activities.length, bw = 1.88, gap = (W - 2 * M - n * bw) / (n - 1), by = 2.85, bh = 1.3;
    const bx = (i) => M + i * (bw + gap), cx = (i) => bx(i) + bw / 2;
    s.activities.forEach((a, i) => {
      box(slide, { x: bx(i), y: by, w: bw, h: bh, fill: { color: K.white }, line: { color: K.rule2, width: 1.25 } });
      tx(slide, [{ text: `${i + 1}. ${a.heading}`, options: { bold: true, breakLine: true } }, { text: a.sub, options: { fontSize: 9.5, color: K.muted } }],
        { x: bx(i) + 0.1, y: by + 0.08, w: bw - 0.2, h: bh - 0.16, fontSize: 12, align: 'center', valign: 'middle' });
      if (i < n - 1) line(slide, bx(i) + bw + 0.03, by + bh / 2, bx(i + 1) - 0.03, by + bh / 2, { color: K.muted, width: 1.5, endArrowType: 'triangle' });
    });
    const styles = { relevance: [K.redSoft, K.red, K.redInk], rigor: [K.panel, K.ink, K.ink], design: [K.blueSoft, K.blue, K.blue] };
    const place = { relevance: { x: 4.3, y: 1.22 }, rigor: { x: M, y: 5.0 }, design: { x: 7.6, y: 5.0 } };
    s.cycles.forEach((c) => {
      const [fill, col, ink] = styles[c.id] || styles.rigor, p = place[c.id] || place.rigor, cw = c.id === 'relevance' ? 4.7 : 4.4, chh = 0.72;
      box(slide, { x: p.x, y: p.y, w: cw, h: chh, fill: { color: fill }, line: { color: col, width: 1.5 } });
      tx(slide, [{ text: c.heading.toUpperCase(), options: { bold: true, charSpacing: 1, breakLine: true } }, { text: c.sub, options: { fontSize: 10 } }],
        { x: p.x, y: p.y, w: cw, h: chh, fontSize: 12, color: ink, align: 'center', valign: 'middle' });
      // dashed links: cycle box → a horizontal bus → each linked activity
      const top = c.id === 'relevance', busY = top ? 2.4 : 4.55, fromY = top ? p.y + chh : p.y, toY = top ? by - 0.04 : by + bh + 0.04;
      const xs = (c.links || []).map((k) => cx(k - 1) + (top ? 0 : c.id === 'design' ? 0.22 : -0.22));
      const mid = p.x + cw / 2, lo = Math.min(mid, ...xs), hi = Math.max(mid, ...xs);
      const o = { color: col, width: 1.25, dashType: 'dash' };
      line(slide, mid, fromY, mid, busY, o);
      line(slide, lo, busY, hi, busY, o);
      xs.forEach((x) => line(slide, x, busY, x, toY, { ...o, endArrowType: 'triangle' }));
    });
    if (s.here) {
      const x = bx(s.here.after) - gap / 2;
      pill(slide, s.here.label, x - 0.62, by - 0.42, { w: 1.24, h: 0.28, size: 10 });
    }
    if (noClick(s.hint)) tx(slide, noClick(s.hint), { x: M, y: 5.95, w: W - 2 * M, h: 0.3, fontSize: 11, color: K.muted });
    if (s.citation) caption(slide, s.citation, 6.3, { size: 9, h: 0.5 });
  },

  async model(slide, s) {
    // model coordinates (px) → inches inside the frame below the title
    const fx = M + 0.2, fy = 1.3, sc = (W - 2 * M - 0.4) / s.width;
    const X = (v) => fx + v * sc, Y = (v) => fy + v * sc;
    const colors = { iv: K.red, m: K.ink, dv: K.ink, w: K.muted, check: K.green, bench: K.muted };
    s.edges.forEach((e) => {
      const pts = []; let cx = 0, cy = 0;
      for (const [, cmd, val] of e.d.matchAll(/([MHV])\s*([\d.]+(?:\s+[\d.]+)?)/g)) {
        const v = val.trim().split(/\s+/).map(Number);
        if (cmd === 'M') { cx = v[0]; cy = v[1]; } else if (cmd === 'H') cx = v[0]; else cy = v[0];
        pts.push([cx, cy]);
      }
      for (let k = 1; k < pts.length; k++) {
        line(slide, X(pts[k - 1][0]), Y(pts[k - 1][1]), X(pts[k][0]), Y(pts[k][1]),
          { color: colors[e.kind] || K.muted, width: 1.75, dashType: e.future ? 'dash' : 'solid', endArrowType: k === pts.length - 1 ? 'triangle' : undefined, transparency: e.future ? 50 : 0 });
      }
    });
    s.nodes.forEach((nd) => {
      const col = colors[nd.kind] || K.ink;
      box(slide, { x: X(nd.x), y: Y(nd.y), w: nd.w * sc, h: nd.h * sc, fill: { color: K.white }, line: { color: nd.future ? K.rule2 : col, width: 1.75, dashType: nd.future ? 'dash' : 'solid' } });
      tx(slide, [{ text: nd.heading, options: { bold: true, breakLine: true, color: nd.future ? K.muted : K.ink } }, { text: nd.sub || '', options: { fontSize: 9, color: K.muted } }],
        { x: X(nd.x) + 0.12, y: Y(nd.y) + 0.12, w: nd.w * sc - 0.24, h: nd.h * sc - 0.16, fontSize: 12, valign: 'middle' });
      if (nd.tag) pill(slide, nd.tag, X(nd.x) + 0.12, Y(nd.y) - 0.12, { h: 0.22, size: 7.5, fill: nd.future ? K.rule2 : col });
    });
    // research-question panels
    const py = Y(s.height) + 0.3, gap = 0.3, pw = [(W - 2 * M - gap) * 0.57, (W - 2 * M - gap) * 0.43];
    let x = M;
    s.panels.forEach((pn, k) => {
      const now = pn.status !== 'later', ph = 6.65 - py - (s.note ? 0.35 : 0);
      box(slide, { x, y: py, w: pw[k], h: ph, fill: { color: K.panel }, line: { color: now ? K.red : K.rule2, width: 1.5, dashType: now ? 'solid' : 'dash' } });
      pill(slide, pn.tag, x + 0.2, py + 0.15, { w: 0.6, h: 0.28, size: 10, fill: now ? K.red : K.muted });
      tx(slide, pn.label, { x: x + 0.9, y: py + 0.13, w: 2.5, h: 0.32, fontSize: 15, bold: true, valign: 'middle' });
      pill(slide, pn.statusText, x + pw[k] - 1.45, py + 0.15, { w: 1.25, h: 0.28, size: 9, fill: now ? K.red : K.paper, color: now ? K.white : K.muted, line: now ? K.red : K.rule2, lineW: 1, dash: now ? undefined : 'dash' });
      tx(slide, pn.question, { x: x + 0.2, y: py + 0.52, w: pw[k] - 0.4, h: 0.5, fontSize: 11.5, color: K.ink });
      const rows = (pn.rows || []).map((r) => [
        { text: r.id, options: { bold: true, color: now ? K.red : K.muted } },
        { text: r.prediction }, { text: r.scale, options: { color: K.muted } }, { text: r.type.toUpperCase(), options: { fontSize: 8, color: K.muted } },
      ]);
      const rest = pw[k] - 0.4 - 0.4 - 1.15;
      if (rows.length) slide.addTable(rows, { x: x + 0.2, y: py + 1.08, w: pw[k] - 0.4, colW: [0.4, rest * 0.5, rest * 0.5, 1.15],
        fontFace: FONT, fontSize: 10, color: K.ink2, valign: 'middle', fill: { color: K.white }, border: { type: 'solid', pt: 0.5, color: K.rule }, margin: [0.04, 0.06, 0.04, 0.06], autoPage: false });
      x += pw[k] + gap;
    });
    if (noClick(s.note)) caption(slide, noClick(s.note), 6.68, { size: 10, h: 0.3 });
  },

  async video(slide, s) {
    const vw = 8.4, vh = vw * 9 / 16, vx = (W - vw) / 2, vy = 1.25;
    const poster = existsSync(POSTER) ? 'data:image/png;base64,' + readFileSync(POSTER).toString('base64') : undefined;
    if (existsSync(VIDEO)) {
      slide.addMedia({ type: 'video', path: VIDEO, x: vx, y: vy, w: vw, h: vh, cover: poster });
    } else if (poster) {
      slide.addImage({ data: poster.replace(/^data:/, ''), x: vx, y: vy, w: vw, h: vh });
    } else {
      box(slide, { x: vx, y: vy, w: vw, h: vh, fill: { color: K.ink } });
    }
    if (s.caption) tx(slide, s.caption, { x: M, y: vy + vh + 0.12, w: W - 2 * M, h: 0.32, fontSize: 13, color: K.muted, align: 'center' });
    if (s.watch) tx(slide, [{ text: 'Watch the video: ', options: { color: K.muted } }, { text: s.watch, options: { color: K.redInk, hyperlink: { url: s.watch } } }],
      { x: M, y: vy + vh + 0.45, w: W - 2 * M, h: 0.3, fontSize: 11, align: 'center' });
  },

  async agentflow(slide, s) {
    const nodeW = (t, fs) => Math.max(1.2, t.length * fs * 0.0078 + 0.45);
    const node = (t, x, y, kind, fs = 12) => {
      const w = nodeW(t, fs), st = {
        dark: [K.ink, K.ink, K.white], goal: [K.paper, K.ink, K.ink], agent: [K.white, K.ink, K.ink], checker: [K.redSoft, K.red, K.ink],
        controller: [K.white, K.red, K.ink], mini: [K.white, K.rule2, K.ink2], resource: [K.paper, K.rule2, K.muted],
      }[kind];
      box(slide, { x, y, w, h: 0.42, fill: { color: st[0] }, line: { color: st[1], width: 1.25, dashType: kind === 'resource' ? 'dash' : 'solid' } });
      tx(slide, t, { x, y, w, h: 0.42, fontSize: fs, bold: ['dark', 'agent', 'checker'].includes(kind), color: st[2], align: 'center', valign: 'middle' });
      return w;
    };
    const row = (items, y, gapW = 0.45) => {
      const ws = items.map(([t, , fs]) => nodeW(t, fs || 12)), total = ws.reduce((a, b) => a + b, 0) + gapW * (items.length - 1);
      let x = (W - total) / 2;
      items.forEach(([t, kind, fs, arrow], i) => {
        node(t, x, y, kind, fs || 12);
        if (arrow && i < items.length - 1) line(slide, x + ws[i] + 0.06, y + 0.21, x + ws[i] + gapW - 0.06, y + 0.21, { color: K.muted, width: 1.5, endArrowType: 'triangle' });
        x += ws[i] + gapW;
      });
    };
    row([[s.learner, 'dark', 12, true], [s.goal, 'goal', 12]], 1.2);
    box(slide, { x: M + 0.2, y: 1.85, w: W - 2 * M - 0.4, h: 2.75, fill: { color: K.paper }, line: { color: K.rule2, width: 1.5, dashType: 'dash' } });
    tx(slide, s.systemLabel.toUpperCase(), { x: M, y: 1.95, w: W - 2 * M, h: 0.28, fontSize: 11, bold: true, color: K.red, align: 'center', charSpacing: 2 });
    row([...s.chain.map((c) => [c, c.includes('Checker') ? 'checker' : 'agent', 12, true]), [s.controller, 'controller', 12]], 2.35, 0.4);
    if (s.loop) tx(slide, `↺ ${s.loop}`, { x: M, y: 2.85, w: W - 2 * M, h: 0.3, fontSize: 12, color: K.red, align: 'center' });
    row(s.outputs.map((o) => [o, 'mini', 11]), 3.25, 0.3);
    row(s.resources.map((r) => [r, 'resource', 10]), 3.95, 0.25);
    row([[s.output, 'dark', 13]], 4.8);
    if (s.note) tx(slide, s.note, { x: M, y: 5.35, w: 6, h: 0.28, fontSize: 11, color: K.muted });
    (s.facts || []).forEach((f, i) => {
      box(slide, { x: M, y: 5.72 + i * 0.5, w: W - 2 * M, h: 0.42, fill: { color: K.panel } });
      tx(slide, f, { x: M + 0.25, y: 5.72 + i * 0.5, w: W - 2 * M - 0.5, h: 0.42, fontSize: 12.5, color: K.ink, valign: 'middle' });
    });
  },

  async benchmark(slide, s) {
    const lx = M, lw = 4.6;
    if (s.list) {
      tx(slide, s.list.heading.toUpperCase(), { x: lx, y: 1.2, w: lw, h: 0.28, fontSize: 10, bold: true, color: K.muted, charSpacing: 1 });
      const ih = 0.56;
      s.list.items.forEach((it, i) => {
        const y = 1.55 + i * (ih + 0.07);
        box(slide, { x: lx, y, w: lw, h: ih, fill: { color: it.key ? K.white : K.panel }, line: { color: it.key ? K.red : K.panel, width: it.key ? 1.25 : 0 } });
        tx(slide, [
          { text: it.name, options: { bold: true } }, ...(it.key ? [{ text: '  ★ mattered most', options: { bold: true, color: K.red, fontSize: 9 } }] : []),
          { text: '', options: { breakLine: true } }, { text: it.text, options: { fontSize: 10, color: K.muted } },
        ], { x: lx + 0.15, y, w: lw - 0.3, h: ih, fontSize: 12.5, valign: 'middle' });
      });
    }
    const rx = lx + lw + 0.45, rw = W - M - rx;
    if (s.chartLabel) tx(slide, s.chartLabel.toUpperCase(), { x: rx, y: 1.2, w: rw, h: 0.28, fontSize: 10, bold: true, color: K.muted, charSpacing: 1 });
    const labels = s.data.map((d) => d.label);
    slide.addChart(pres.charts.BAR, [
      { name: 'Chosen model', labels, values: s.data.map((d) => (d.highlight ? d.value : null)) },
      { name: 'Other models', labels, values: s.data.map((d) => (d.highlight ? null : d.value)) },
    ], {
      x: rx, y: 1.5, w: rw, h: 2.6, barDir: 'col', barGrouping: 'stacked', barGapWidthPct: 45,
      chartColors: [K.red, 'B4B0A6'], showValue: true, dataLabelPosition: 'inEnd', dataLabelColor: K.white, dataLabelFontSize: 12,
      dataLabelFontBold: true, dataLabelFormatCode: `0"${s.unit || ''}"`, dataLabelFontFace: '+mn-lt',
      valAxisMinVal: 0, valAxisMaxVal: 100, valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
      catAxisLabelColor: K.ink2, catAxisLabelFontSize: 10, catAxisLabelFontFace: '+mn-lt', catAxisLineShow: false, showLegend: false,
    });
    if (s.columns?.length) table(slide, s.columns, s.rows, { x: rx, y: 4.2, w: rw, colW: [1.95, ...Array(s.columns.length - 1).fill((rw - 1.95) / (s.columns.length - 1))], fontSize: 10.5 });
    let y = 6.0;
    if (s.note) { tx(slide, s.note, { x: rx, y, w: rw, h: 0.3, fontSize: 10, color: K.muted }); y += 0.33; }
    (s.facts || []).forEach((f) => { box(slide, { x: M, y: y + 0.05, w: W - 2 * M, h: 0.38 }); tx(slide, f, { x: M + 0.2, y: y + 0.05, w: W - 2 * M - 0.4, h: 0.38, fontSize: 12, valign: 'middle' }); y += 0.45; });
  },

  async roadmap(slide, s) {
    if (s.question) tx(slide, s.question, { x: M, y: 1.1, w: W - 2 * M, h: 0.35, fontSize: 14, bold: true, color: K.ink2 });
    const n = s.stages.length, gap = 0.28, cw = (W - 2 * M - gap * (n - 1)) / n, y = 2.0, ch = 3.55;
    const now = Math.max(0, s.stages.findIndex((st) => st.status === 'now'));
    line(slide, M + cw / 2, 1.72, M + (n - 1) * (cw + gap) + cw / 2, 1.72, { color: K.rule, width: 3 });
    line(slide, M + cw / 2, 1.72, M + now * (cw + gap) + cw / 2, 1.72, { color: K.ink, width: 3 });
    s.stages.forEach((st, i) => {
      const x = M + i * (cw + gap), done = st.status === 'done', isNow = st.status === 'now';
      const col = done ? K.green : isNow ? K.red : K.rule2;
      slide.addShape(S.OVAL, { x: x + cw / 2 - 0.1, y: 1.62, w: 0.2, h: 0.2, fill: { color: done || isNow ? col : K.paper }, line: { color: col, width: 2 } });
      box(slide, { x, y, w: cw, h: ch, fill: { color: K.panel }, line: { color: col, width: isNow ? 2 : 1.25, dashType: done || isNow ? 'solid' : 'dash' } });
      pill(slide, st.tag, x + 0.12, y + 0.15, { w: cw - 0.24, h: 0.26, size: 8.5, fill: done ? K.green : isNow ? K.red : K.muted });
      tx(slide, st.heading, { x: x + 0.12, y: y + 0.5, w: cw - 0.24, h: 0.75, fontSize: 13, bold: true });
      tx(slide, st.text, { x: x + 0.12, y: y + 1.3, w: cw - 0.24, h: 0.6, fontSize: 10, color: K.muted });
      (st.adds || []).forEach((a, k) => {
        const ay = y + ch - 0.12 - (st.adds.length - k) * 0.4;
        box(slide, { x: x + 0.1, y: ay, w: cw - 0.2, h: 0.35, fill: { color: K.paper } });
        tx(slide, [{ text: a.id + ' ', options: { bold: true, color: isNow ? K.red : K.ink } }, { text: a.text }], { x: x + 0.17, y: ay, w: cw - 0.3, h: 0.35, fontSize: 9, color: K.ink2, valign: 'middle' });
      });
    });
    if (s.growth) { box(slide, { x: M, y: 5.72, w: W - 2 * M, h: 0.42, rectRadius: 0.2, fill: { color: K.redSoft } }); tx(slide, s.growth, { x: M + 0.25, y: 5.72, w: W - 2 * M - 0.5, h: 0.42, fontSize: 12, bold: true, valign: 'middle' }); }
    if (s.note) caption(slide, s.note, 6.3);
  },

  async end(slide, s) {
    const words = s.title.split(' · ');
    tx(slide, words.map((w, i) => ({ text: w, options: { breakLine: i < words.length - 1 } })).flatMap((r, i) => (i < words.length - 1
      ? [{ text: r.text }, { text: ' ·', options: { color: K.red, breakLine: true } }] : [r])),
    { x: M + 0.5, y: 0.9, w: 7, h: 3.9, fontSize: 80, bold: true, lineSpacingMultiple: 0.88, valign: 'middle' });
    slide.addShape(S.RECTANGLE, { x: M + 0.55, y: 4.95, w: 2.7, h: 0.14, fill: { color: K.red }, line: { color: K.red, width: 0 } });
    if (s.subtitle) tx(slide, s.subtitle, { x: M + 0.5, y: 5.2, w: 6, h: 0.6, fontSize: 32, bold: true, color: K.red });
    if (s.contact) tx(slide, s.contact, { x: M + 0.5, y: 5.85, w: 6, h: 0.35, fontSize: 15, color: K.muted });
    if (s.qr) {
      const q = Array.isArray(s.qr) ? s.qr[0] : s.qr;
      slide.addImage({ data: await qrImage(q.url), x: 8.9, y: 1.7, w: 2.9, h: 2.9, hyperlink: { url: q.url } });
      tx(slide, q.label, { x: 8.4, y: 4.72, w: 3.9, h: 0.4, fontSize: 16, bold: true, align: 'center' });
    }
  },

  async questionnaire(slide, s) {
    const pts = s.scale.points, bx0 = 9.6, step = 0.55, rowH = 0.38, fy = 2.25;
    if (s.intro) tx(slide, s.intro, { x: M, y: 1.1, w: W - 2 * M, h: 0.3, fontSize: 12, color: K.ink2 });
    box(slide, { x: M, y: 1.5, w: W - 2 * M, h: 0.75 + s.items.length * rowH + 0.1, fill: { color: K.white }, line: { color: K.rule, width: 1 } });
    tx(slide, s.scale.left, { x: bx0 - 0.4, y: 1.58, w: 1.6, h: 0.25, fontSize: 10, bold: true });
    tx(slide, s.scale.right, { x: bx0 + (pts - 1) * step - 1.1, y: 1.58, w: 1.6, h: 0.25, fontSize: 10, bold: true, align: 'right' });
    for (let p = 0; p < pts; p++) tx(slide, String(p + 1), { x: bx0 + p * step, y: 1.86, w: 0.3, h: 0.25, fontSize: 10, color: K.muted, align: 'center' });
    s.items.forEach((it, i) => {
      const y = fy + i * rowH;
      if (i > 0) line(slide, M + 0.15, y, W - M - 0.15, y, { color: 'EEEBE4', width: 0.75 });
      tx(slide, `${i + 1}.`, { x: M + 0.15, y, w: 0.4, h: rowH, fontSize: 12, bold: true, color: K.red, align: 'right', valign: 'middle' });
      tx(slide, it, { x: M + 0.7, y, w: bx0 - M - 1.0, h: rowH, fontSize: 12.5, valign: 'middle' });
      for (let p = 0; p < pts; p++) slide.addShape(S.RECTANGLE, { x: bx0 + p * step + 0.04, y: y + 0.08, w: 0.22, h: 0.22, fill: { color: K.white }, line: { color: K.ink, width: 1.25 } });
    });
    const ny = fy + s.items.length * rowH + 0.25;
    if (s.note) tx(slide, s.note, { x: M, y: ny, w: W - 2 * M, h: 0.5, fontSize: 11, color: K.muted });
    if (s.source) tx(slide, s.source, { x: M, y: ny + 0.52, w: W - 2 * M, h: 0.4, fontSize: 9, color: K.muted });
  },

  async references(slide, s) {
    const runsOf = (it, nameBold) => {
      const href = it.doi ? `https://doi.org/${it.doi}` : it.url;
      const shown = it.doi ? href : href && href.replace(/^https?:\/\//, '').replace(/\/$/, '');
      return [{ text: it.text, options: { bold: nameBold } }, ...(href ? [{ text: nameBold ? '' : ' ', options: nameBold ? { breakLine: true } : {} }, { text: shown, options: { color: K.redInk, hyperlink: { url: href }, fontSize: nameBold ? 9.5 : undefined } }] : [])];
    };
    if (s.items?.length) {
      const half = Math.ceil(s.items.length / 2), cw = (W - 2 * M - 0.4) / 2;
      [s.items.slice(0, half), s.items.slice(half)].forEach((col, k) => {
        const runs = col.flatMap((it, i) => runsOf(it, false).map((r, j, a) => (j === a.length - 1 && i < col.length - 1 ? { ...r, options: { ...r.options, breakLine: true } } : r)));
        tx(slide, runs, { x: M + k * (cw + 0.4), y: 1.2, w: cw, h: 5.15, fontSize: 11.5, color: K.ink2, paraSpaceAfter: 6 });
      });
    }
    if (s.groups?.length) {
      const cols = Math.min(s.columns || 2, s.groups.length), gap = 0.3, cw = (W - 2 * M - gap * (cols - 1)) / cols;
      s.groups.forEach((g, k) => {
        const x = M + k * (cw + gap), h = 5.2;
        box(slide, { x, y: 1.2, w: cw, h });
        tx(slide, g.heading.toUpperCase(), { x: x + 0.2, y: 1.32, w: cw - 0.4, h: 0.28, fontSize: 10, bold: true, color: K.muted, charSpacing: 1 });
        const runs = g.items.flatMap((it, i) => runsOf(it, true).map((r, j, a) => (j === a.length - 1 && i < g.items.length - 1 ? { ...r, options: { ...r.options, breakLine: true } } : r)));
        tx(slide, runs, { x: x + 0.2, y: 1.68, w: cw - 0.4, h: h - 0.6, fontSize: 11.5, color: K.ink, paraSpaceAfter: 7 });
      });
    }
    if (s.note) caption(slide, s.note, 6.5, { size: 10 });
  },
};

// ── build ────────────────────────────────────────────────────────────
const visible = slides.filter((s) => !s.hidden);
const main = visible.filter((s) => !s.backup), appendix = visible.filter((s) => s.backup);
const sectionOf = (s, isApp) => (isApp ? 'Appendix' : s.part ? partLabels[s.part - 1] : s.type === 'title' ? 'Opening' : 'Closing');
let lastSection = null;
for (const [i, s] of [...main, ...appendix].entries()) {
  const isApp = i >= main.length, section = sectionOf(s, isApp);
  if (section !== lastSection) { pres.addSection({ title: section }); lastSection = section; }
  const poster = s.type === 'title' || s.type === 'end';
  const slide = pres.addSlide({ masterName: poster ? 'POSTER' : 'CONTENT', sectionTitle: section });
  if (!poster && s.title) slide.addText(s.title, { placeholder: 'title' });
  if (s.kicker && s.type === 'questionnaire') kicker(slide, s.kicker, 0.85, 0.08, 11);
  const render = R[s.type];
  if (render) await render(slide, s); else tx(slide, `(slide type "${s.type}" not exported)`, { x: M, y: 2, w: 8, h: 0.5, fontSize: 14, color: K.muted });
  if (s.part) routeLine(slide, s.part);
  if (!poster || isApp) pageLabel(slide, isApp ? `Appendix ${i - main.length + 1} / ${appendix.length}` : `${i + 1} / ${main.length}`);
  if (s.notes) slide.addNotes(notesOf(s));
}
await pres.writeFile({ fileName: OUT });
console.log(`${OUT}: ${main.length} slides + ${appendix.length} appendix slides`);
