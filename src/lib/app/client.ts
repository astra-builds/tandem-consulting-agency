// Behaviour for both interiors. Plain DOM, no framework; every enhancement has a working default without it.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

/* toasts */
export function toast(message: string) {
  const host = $('#toasts'); if (!host) return;
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = message; host.append(el);
  setTimeout(() => el.remove(), 4200);
}
addEventListener('app:toast', (e) => toast((e as CustomEvent<string>).detail));

/* theme: a circle of the new theme opens from the switch */
const themeBtn = $<HTMLButtonElement>('#theme');
const dark = () => root.dataset.theme === 'dark';
const syncTheme = () => themeBtn?.setAttribute('aria-checked', String(dark()));
function setTheme(next: 'dark' | 'light', from?: Element | null) {
  const apply = () => { root.dataset.theme = next; store.set('tc-theme', next); syncTheme(); };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (reduce || !doc.startViewTransition) return apply();
  const r = (from ?? themeBtn)?.getBoundingClientRect();
  if (r) { root.style.setProperty('--tx', `${r.left + r.width / 2}px`); root.style.setProperty('--ty', `${r.top + r.height / 2}px`); }
  doc.startViewTransition(apply);
}
syncTheme();
themeBtn?.addEventListener('click', () => setTheme(dark() ? 'light' : 'dark'));

/* navigation drawer on small screens */
const rail = $('#rail'), scrim = $('#scrim'), menu = $<HTMLButtonElement>('#menu');
const drawer = (open: boolean) => { rail?.classList.toggle('open', open); scrim?.classList.toggle('open', open); menu?.setAttribute('aria-expanded', String(open)); if (open) $('a', rail!)?.focus(); else if (!open && rail?.contains(document.activeElement)) menu?.focus(); };
menu?.addEventListener('click', () => drawer(!rail?.classList.contains('open')));
scrim?.addEventListener('click', () => drawer(false));
rail?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) drawer(false); });

/* notifications */
const bell = $<HTMLButtonElement>('#bell'), notes = $('#notes');
const noteToggle = (open: boolean) => { if (!notes || !bell) return; notes.hidden = !open; bell.setAttribute('aria-expanded', String(open)); };
bell?.addEventListener('click', () => noteToggle(!!notes?.hidden));
document.addEventListener('click', (e) => { if (notes && !notes.hidden && !(e.target as Element).closest('.anchor')) noteToggle(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!notes?.hidden) { noteToggle(false); bell?.focus(); } drawer(false); } });

/* generic dialogs */
for (const b of $$('[data-open]')) b.addEventListener('click', () => { const d = document.getElementById(b.dataset.open!) as HTMLDialogElement | null; d?.showModal(); });
for (const d of $$<HTMLDialogElement>('dialog')) {
  d.addEventListener('click', (e) => { if (e.target === d || (e.target as Element).closest('[data-close]')) d.close(); });
}

/* command palette */
const pal = $<HTMLDialogElement>('#palette');
if (pal) {
  const input = $<HTMLInputElement>('#palette-input')!;
  const items = $$<HTMLElement>('[role=option]', pal);
  const none = $('#palette-none')!;
  let idx = 0;
  const visible = () => items.filter((i) => !i.closest('li')!.hidden);
  const mark = () => { const v = visible(); v.forEach((i, k) => i.setAttribute('aria-selected', String(k === idx))); v[idx]?.scrollIntoView({ block: 'nearest' }); };
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    for (const i of items) i.closest('li')!.hidden = !!q && !(i.dataset.text ?? i.textContent ?? '').toLowerCase().includes(q);
    none.hidden = visible().length > 0; idx = 0; mark();
  };
  const open = () => { if (!pal.open) { pal.showModal(); input.value = ''; filter(); input.focus(); } };
  const run = (el?: HTMLElement) => { if (!el) return; if (el.dataset.action === 'theme') { pal.close(); setTheme(dark() ? 'light' : 'dark'); } else if (el instanceof HTMLAnchorElement) location.href = el.href; };
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    const v = visible();
    if (e.key === 'ArrowDown') { e.preventDefault(); idx = (idx + 1) % Math.max(v.length, 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); idx = (idx - 1 + v.length) % Math.max(v.length, 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(v[idx]); }
  });
  pal.addEventListener('click', (e) => { const t = (e.target as Element).closest<HTMLElement>('[data-action]'); if (t) run(t); });
  for (const b of $$('[data-palette-open]')) b.addEventListener('click', open);
  addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : open(); } });
  filter();
}

/* tabs */
for (const wrap of $$('[data-tabs]')) {
  const tabs = $$<HTMLButtonElement>('[role=tab]', wrap);
  const select = (t: HTMLButtonElement, focus = false) => {
    for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')!); if (p) p.hidden = !on; }
    if (focus) t.focus();
    if (t.dataset.hash) history.replaceState(null, '', `#${t.dataset.hash}`);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (k >= 0) { e.preventDefault(); select(tabs[(k + tabs.length) % tabs.length], true); }
    });
  });
  const fromHash = tabs.find((t) => t.dataset.hash && t.dataset.hash === location.hash.slice(1));
  select(fromHash ?? tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0]);
}

/* tooltips for chart marks and anything marked data-tip */
const tip = $('#tip');
if (tip) {
  const show = (el: Element) => { const r = el.getBoundingClientRect(); tip.textContent = el.getAttribute('data-tip'); tip.classList.add('on'); const w = tip.offsetWidth; tip.style.left = `${Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2))}px`; tip.style.top = `${Math.max(8, r.top - tip.offsetHeight - 8)}px`; };
  const hide = () => tip.classList.remove('on');
  document.addEventListener('pointerover', (e) => { const t = (e.target as Element).closest('[data-tip]'); if (t) show(t); });
  document.addEventListener('pointerout', (e) => { if ((e.target as Element).closest('[data-tip]')) hide(); });
  document.addEventListener('focusin', (e) => { const t = (e.target as Element).closest('[data-tip]'); if (t) show(t); });
  document.addEventListener('focusout', hide);
}

/* numbers count up once on first view */
const fmt = (el: HTMLElement, v: number) => el.dataset.format === 'money' ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v) : new Intl.NumberFormat('en-US').format(Math.round(v));
if (!reduce) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue; io.unobserve(en.target);
      const el = en.target as HTMLElement, to = Number(el.dataset.count), t0 = performance.now(), dur = 1100;
      const tick = (now: number) => { const p = Math.min(1, (now - t0) / dur); el.textContent = fmt(el, to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(el, to); };
      requestAnimationFrame(tick);
    }
  });
  for (const el of $$('[data-count]')) io.observe(el);
}

/* greeting follows the viewer's clock */
for (const el of $$('[data-greeting]')) { const h = new Date().getHours(); el.textContent = h < 5 ? 'Working late.' : h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.'; }

/* filtering lists and tables */
for (const wrap of $$('[data-filterable]')) {
  const items = $$<HTMLElement>('[data-item]', wrap);
  const text = $<HTMLInputElement>('[data-filter-text]', wrap);
  const status = () => $<HTMLInputElement>('[data-filter-status]:checked', wrap)?.value ?? 'all';
  const empty = $('[data-empty]', wrap), counter = $('[data-visible]', wrap);
  const apply = () => {
    const q = text?.value.trim().toLowerCase() ?? '', s = status(); let n = 0;
    for (const it of items) { const ok = (!q || (it.dataset.text ?? '').toLowerCase().includes(q)) && (s === 'all' || (it.dataset.status ?? '').split(' ').includes(s)); it.hidden = !ok; if (ok) n++; }
    if (empty) empty.hidden = n > 0; if (counter) counter.textContent = String(n);
  };
  text?.addEventListener('input', apply);
  for (const r of $$('[data-filter-status]', wrap)) r.addEventListener('change', apply);
  apply();
}

/* downloads: files are built in the browser from sample data */
for (const b of $$('[data-download]')) b.addEventListener('click', () => {
  const name = b.dataset.download!;
  let body = b.dataset.body ?? '';
  if (b.dataset.csv) body = (JSON.parse(b.dataset.csv) as string[][]).map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([body], { type: name.endsWith('.csv') ? 'text/csv' : 'text/plain' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 500);
  toast(`Downloaded ${name}`);
});

/* switches that remember their state */
for (const s of $$<HTMLButtonElement>('[data-persist]')) {
  const key = `tc-${s.dataset.persist}`; const saved = store.get(key);
  if (saved !== null) s.setAttribute('aria-checked', saved);
  s.addEventListener('click', () => { const on = s.getAttribute('aria-checked') !== 'true'; s.setAttribute('aria-checked', String(on)); store.set(key, String(on)); s.dispatchEvent(new CustomEvent('switch', { bubbles: true, detail: on })); const m = on ? s.dataset.on : s.dataset.off; if (m) toast(m); });
}
