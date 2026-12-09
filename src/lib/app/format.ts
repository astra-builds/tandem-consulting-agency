// Dates, money and small helpers shared by both interiors. "Today" is the build date.
export const today = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
export const DAY = 86_400_000;
export const addDays = (n: number, from: Date = today) => new Date(from.getTime() + n * DAY);
/** A day in the current month (clamped so it is never in the future) or in a month `back` months earlier. */
export function monthDay(day: number, back = 0): Date {
  const first = new Date(today.getFullYear(), today.getMonth() - back, 1);
  const last = back === 0 ? today.getDate() : new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.max(1, Math.min(day, last)));
}
export const sameMonth = (a: Date, b: Date = today) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
export const diffDays = (a: Date, b: Date = today) => Math.round((a.getTime() - b.getTime()) / DAY);

export const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
export const moneyShort = (n: number) => (Math.abs(n) >= 1000 ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `$${n}`);
export const num = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n));
export const pct = (n: number, d = 0) => `${n.toFixed(d)}%`;

const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', o);
export const fmtDate = (d: Date) => f({ day: 'numeric', month: 'short', year: 'numeric' }).format(d);
export const fmtShort = (d: Date) => f({ day: 'numeric', month: 'short' }).format(d);
export const fmtDay = (d: Date) => f({ weekday: 'short', day: 'numeric', month: 'short' }).format(d);
export const fmtLong = (d: Date) => f({ weekday: 'long', day: 'numeric', month: 'long' }).format(d);
export const monthName = (back = 0, style: 'long' | 'short' = 'long') => f({ month: style }).format(new Date(today.getFullYear(), today.getMonth() - back, 1));
export const monthYear = (back = 0) => f({ month: 'long', year: 'numeric' }).format(new Date(today.getFullYear(), today.getMonth() - back, 1));
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** "today", "tomorrow", "in 4 days", "3 days ago" */
export function rel(d: Date): string {
  const n = diffDays(d);
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  if (n === -1) return 'yesterday';
  return n > 0 ? `in ${n} days` : `${-n} days ago`;
}
export const initials = (name: string) => name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
export const hue = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** Small seeded generator so sample series stay the same on every build. */
export function seeded(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
