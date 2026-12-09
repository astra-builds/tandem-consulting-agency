// Small hand-drawn SVG charts. Each hit area carries a data-tip so the page script can show values,
// and charts get a role and a label so they are never the only way to read a number.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const scale = (v: number, lo: number, hi: number, a: number, b: number) => (hi === lo ? (a + b) / 2 : a + ((v - lo) / (hi - lo)) * (b - a));

export function spark(values: number[], opts: { good?: boolean } = {}): string {
  const w = 120, h = 40, pad = 4, lo = Math.min(...values), hi = Math.max(...values);
  const pts = values.map((v, i) => [scale(i, 0, values.length - 1, pad, w - pad), scale(v, lo, hi, h - pad, pad)] as const);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const [lx, ly] = pts[pts.length - 1];
  const c = opts.good === false ? 'var(--bad)' : 'var(--ink)';
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${lx}" cy="${ly}" r="2.6" fill="var(--brass)"/></svg>`;
}

type Line = { label: string; values: number[]; tone: 'ink' | 'brass' | 'faint' };
const stroke = { ink: 'var(--ink)', brass: 'var(--brass)', faint: 'var(--ink3)' };

/** Cumulative lines over the days of a month, with a soft lit area under the first line. */
export function areaChart(lines: Line[], opts: { labels: string[]; fmt: (n: number) => string; label: string; id: string }): string {
  const w = 640, h = 240, l = 44, r = 14, t = 14, b = 28;
  const all = lines.flatMap((x) => x.values); const hi = Math.max(...all, 1) * 1.08;
  const x = (i: number) => scale(i, 0, Math.max(opts.labels.length - 1, 1), l, w - r);
  const y = (v: number) => scale(v, 0, hi, h - b, t);
  const grid = [0, 0.5, 1].map((f) => { const v = hi * f; return `<line class="grid-line" x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${opts.fmt(Math.round(v / 100) * 100)}</text>`; }).join('');
  const ticks = opts.labels.map((s, i) => (i % Math.ceil(opts.labels.length / 7) === 0 || i === opts.labels.length - 1 ? `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${esc(s)}</text>` : '')).join('');
  const paths = lines.map((ln, k) => {
    const d = ln.values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
    const area = k === 0 ? `<path d="${d}L${x(ln.values.length - 1)} ${h - b}L${x(0)} ${h - b}Z" fill="url(#${opts.id}-a)"/>` : '';
    const end = `<circle cx="${x(ln.values.length - 1)}" cy="${y(ln.values[ln.values.length - 1])}" r="4" fill="${stroke[ln.tone]}" stroke="var(--s1)" stroke-width="2"/>`;
    return `${area}<path class="ln${k === 0 ? ' draw' : ''}" d="${d}" stroke="${stroke[ln.tone]}" ${ln.tone === 'faint' ? 'stroke-dasharray="2 5"' : ''} pathLength="1"/>${end}`;
  }).join('');
  const step = (w - l - r) / Math.max(opts.labels.length - 1, 1);
  const hits = opts.labels.map((s, i) => `<rect class="hit" tabindex="0" x="${x(i) - step / 2}" y="${t}" width="${step}" height="${h - t - b}" data-tip="${esc(`${s}: ` + lines.map((ln) => `${ln.label} ${opts.fmt(ln.values[i])}`).join(', '))}"><title>${esc(s)}</title></rect>`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label)}"><defs><linearGradient id="${opts.id}-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--brass)" stop-opacity="0.3"/><stop offset="1" stop-color="var(--brass)" stop-opacity="0"/></linearGradient></defs>${grid}${ticks}${paths}${hits}</svg>`;
}

/** Paired bars whose tops are cut at the logo's angle. */
export function barChart(groups: { label: string; a: number; b: number }[], opts: { fmt: (n: number) => string; label: string; a: string; b: string }): string {
  const w = 640, h = 240, l = 44, r = 10, t = 14, bt = 28;
  const hi = Math.max(...groups.flatMap((g) => [g.a, g.b]), 1) * 1.1;
  const gw = (w - l - r) / groups.length, bw = Math.min(30, gw * 0.3), cut = 9;
  const y = (v: number) => scale(v, 0, hi, h - bt, t);
  const bar = (x0: number, v: number, fill: string, tip: string) => {
    const top = y(v), base = h - bt;
    return `<path d="M${x0} ${base}V${top + cut}L${x0 + bw} ${top}V${base}Z" fill="${fill}"/><rect class="hit" tabindex="0" x="${x0 - 3}" y="${t}" width="${bw + 6}" height="${base - t}" data-tip="${esc(tip)}"/>`;
  };
  const grid = [0, 0.5, 1].map((f) => `<line class="grid-line" x1="${l}" x2="${w - r}" y1="${y(hi * f)}" y2="${y(hi * f)}"/><text x="${l - 8}" y="${y(hi * f) + 4}" text-anchor="end">${opts.fmt(Math.round((hi * f) / 500) * 500)}</text>`).join('');
  const bars = groups.map((g, i) => {
    const cx = l + gw * i + gw / 2;
    return `${bar(cx - bw - 3, g.a, 'var(--ink)', `${g.label}: ${opts.a} ${opts.fmt(g.a)}`)}${bar(cx + 3, g.b, 'var(--brass)', `${g.label}: ${opts.b} ${opts.fmt(g.b)}`)}<text x="${cx}" y="${h - 8}" text-anchor="middle">${esc(g.label)}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label)}">${grid}${bars}</svg>`;
}

/** Single series bars, used for monthly KPIs. */
export function columns(values: number[], labels: string[], opts: { fmt: (n: number) => string; label: string; hi?: number }): string {
  const w = 320, h = 120, l = 4, r = 4, t = 8, bt = 20;
  const lo = Math.min(...values) * 0.8, hi = Math.max(...values) * 1.05;
  const gw = (w - l - r) / values.length, bw = gw * 0.52, cut = 7;
  const bars = values.map((v, i) => {
    const x0 = l + gw * i + (gw - bw) / 2, top = scale(v, lo, hi, h - bt, t), base = h - bt;
    const last = i === (opts.hi ?? values.length - 1);
    return `<path d="M${x0} ${base}V${top + cut}L${x0 + bw} ${top}V${base}Z" fill="${last ? 'var(--brass)' : 'var(--ink)'}" opacity="${last ? 1 : 0.55}"/><rect class="hit" tabindex="0" x="${x0 - 4}" y="${t}" width="${bw + 8}" height="${base - t}" data-tip="${esc(`${labels[i]}: ${opts.fmt(v)}`)}"/><text x="${x0 + bw / 2}" y="${h - 5}" text-anchor="middle">${esc(labels[i])}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label)}">${bars}</svg>`;
}
