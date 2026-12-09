// Everything the Overview and the modules show is derived from the sample data, so numbers always agree.
import { activeClients, activity, clients, client, deliverables, expenses, invoices, invoiceStatus, person, project, projects, tasks, team } from '../../content/demo';
import type { Invoice } from '../../content/demo';
import { addDays, diffDays, monthDay, money, rel, sameMonth, today } from './format';

export const underway = projects.filter((p) => p.status === 'underway' || p.status === 'review');
export const overdueInvoices = invoices.filter((i) => invoiceStatus(i) === 'overdue').sort((a, b) => a.due.getTime() - b.due.getTime());
export const openInvoices = invoices.filter((i) => invoiceStatus(i) === 'open');
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const receivedThisMonth = sum(invoices.filter((i) => i.paidOn && sameMonth(i.paidOn)).map((i) => i.amount));
export const receivedLastMonth = sum(invoices.filter((i) => i.paidOn && sameMonth(i.paidOn, monthDay(1, 1))).map((i) => i.amount));
export const outstanding = sum([...overdueInvoices, ...openInvoices].map((i) => i.amount));
export const overdueTotal = sum(overdueInvoices.map((i) => i.amount));

export const deadlines = (days: number) =>
  deliverables.filter((d) => d.status !== 'delivered' && diffDays(d.due) <= days).sort((a, b) => a.due.getTime() - b.due.getTime());

/** overdue, blocked, or high priority and due within a day */
export const attention = tasks
  .filter((t) => t.status !== 'done' && (t.status === 'blocked' || t.due < 0 || (t.high && t.due <= 1)))
  .sort((a, b) => a.due - b.due);

export const taskReason = (t: (typeof tasks)[number]) =>
  t.status === 'blocked' ? 'Blocked' : t.due < 0 ? `${-t.due} day${t.due === -1 ? '' : 's'} late` : t.due === 0 ? 'Due today' : 'Due tomorrow';

/** cumulative money received by day, this month vs last month */
export function cashByDay() {
  const days = today.getDate();
  const mk = (back: number) => {
    const ref = monthDay(1, back);
    const paid = invoices.filter((i) => i.paidOn && sameMonth(i.paidOn, ref));
    let run = 0;
    return Array.from({ length: days }, (_, k) => { run += sum(paid.filter((i) => i.paidOn!.getDate() === k + 1).map((i) => i.amount)); return run; });
  };
  return { current: mk(0), previous: mk(1), days };
}

export function monthlyCash() {
  return expenses.map(({ back, items }) => {
    const ref = monthDay(1, back);
    return { back, ref, in: sum(invoices.filter((i) => i.paidOn && sameMonth(i.paidOn, ref)).map((i) => i.amount)), out: sum(items.map((e) => e.amount)), items };
  });
}

export const workload = (id: string) => {
  const t = team.find((m) => m.id === id)!;
  const hours = sum(Object.values(t.load) as number[]);
  return { hours, capacity: t.capacity, pct: Math.round((hours / t.capacity) * 100) };
};

export function profitability() {
  const rate = 38; // blended internal cost per hour, a sample figure
  return activeClients.map((c) => {
    const hours = sum(team.map((t) => (t.load as Record<string, number>)[c.id] ?? 0)) * 4.33;
    const cost = Math.round(hours * rate);
    return { client: c, revenue: c.retainer, cost, margin: Math.round(((c.retainer - cost) / c.retainer) * 100) };
  });
}

export type Priority = { kind: 'invoice' | 'task' | 'deadline' | 'contract'; icon: string; tone: 'bad' | 'warn'; title: string; sub: string; href: string; score: number };
export function priorities(limit = 3): Priority[] {
  const out: Priority[] = [];
  for (const i of overdueInvoices) out.push({ kind: 'invoice', icon: 'file', tone: 'bad', title: `${client(i.clientId).name} owes ${money(i.amount)}`, sub: `${i.id}, ${-diffDays(i.due)} days overdue`, href: '/os/finance', score: 60 + -diffDays(i.due) * 2 + i.amount / 200 });
  for (const t of attention) out.push({ kind: 'task', icon: 'alert', tone: t.status === 'blocked' ? 'bad' : 'warn', title: t.title, sub: `${client(project(t.projectId).clientId).name}, ${taskReason(t).toLowerCase()}`, href: '/os/projects', score: 50 + (t.due < 0 ? -t.due * 3 : 0) + (t.high ? 12 : 0) });
  for (const d of deadlines(3)) out.push({ kind: 'deadline', icon: 'flag', tone: 'warn', title: d.title, sub: `${client(d.clientId).name}, due ${rel(d.due)}`, href: '/os/projects', score: 40 - diffDays(d.due) * 3 });
  for (const c of clients) if (c.status === 'active' && c.renewIn <= 30) out.push({ kind: 'contract', icon: 'clients', tone: 'warn', title: `${c.name} contract renews in ${c.renewIn} days`, sub: 'Needs a renewal conversation', href: '/os/clients', score: 55 });
  const picked: Priority[] = []; const per: Record<string, number> = {};
  for (const p of out.sort((a, b) => b.score - a.score)) { if ((per[p.kind] ?? 0) >= 2) continue; per[p.kind] = (per[p.kind] ?? 0) + 1; picked.push(p); if (picked.length === limit) break; }
  return picked;
}

export type Note = { icon: string; tone: 'bad' | 'warn'; text: string; href: string };
export function notifications(): Note[] {
  const out: Note[] = [];
  for (const i of overdueInvoices) out.push({ icon: 'file', tone: 'bad', text: `${i.id} for ${client(i.clientId).name} is ${-diffDays(i.due)} days overdue`, href: '/os/finance' });
  for (const t of attention.filter((t) => t.status === 'blocked')) out.push({ icon: 'alert', tone: 'bad', text: `Blocked: ${t.title}`, href: '/os/projects' });
  for (const c of clients) if (c.status === 'active' && c.renewIn <= 30) out.push({ icon: 'clients', tone: 'warn', text: `${c.name} renews in ${c.renewIn} days`, href: '/os/clients' });
  for (const t of team) { const w = workload(t.id); if (w.pct > 100) out.push({ icon: 'team', tone: 'warn', text: `${t.name} is at ${w.pct}% of capacity`, href: '/os/team' }); }
  return out;
}

export const feed = activity.map((a) => ({ ...a, name: a.who === 'client' ? `${client(a.clientId).name}` : person(a.who).name, when: a.hoursAgo < 24 ? `${a.hoursAgo}h ago` : `${Math.round(a.hoursAgo / 24)}d ago` }));
export const clientRevenueToDate = (id: string) => sum(invoices.filter((i) => i.clientId === id && i.paidOn).map((i) => i.amount));
export const invoicesOf = (id: string): Invoice[] => invoices.filter((i) => i.clientId === id);
export const nextDays = (n: number) => Array.from({ length: n }, (_, k) => addDays(k));
