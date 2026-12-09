// SAMPLE DATA. Tandem has no clients yet, so every name, number and file here is invented to make the
// interiors usable. The interface labels it as sample data; remove this folder when real data exists.
import { addDays, monthDay, seeded, today } from '../../lib/app/format';

export type Service = 'Website' | 'Social media' | 'Financial audit' | 'Operations';
export const services: Service[] = ['Website', 'Social media', 'Financial audit', 'Operations'];

export const team = [
  { id: 'amara', name: 'Amara Okafor', role: 'Managing partner', capacity: 20, load: { harbor: 3, juniper: 2, northgate: 3, fennel: 2, calder: 2, saffron: 3 } },
  { id: 'daniel', name: 'Daniel Reyes', role: 'Account lead', capacity: 36, load: { harbor: 8, juniper: 3, fennel: 3, calder: 9, saffron: 7 } },
  { id: 'mei', name: 'Mei Tanaka', role: 'Designer', capacity: 36, load: { harbor: 6, juniper: 8, fennel: 6, saffron: 6 } },
  { id: 'sofia', name: 'Sofia Lindqvist', role: 'Finance analyst', capacity: 32, load: { harbor: 7, northgate: 12, fennel: 4, calder: 6 } },
  { id: 'karim', name: 'Karim Haddad', role: 'Developer', capacity: 36, load: { harbor: 12, juniper: 10, saffron: 16 } },
  { id: 'priya', name: 'Priya Nair', role: 'Social and content', capacity: 36, load: { harbor: 8, juniper: 6, fennel: 10, saffron: 5 } },
] as const;
export type TeamId = (typeof team)[number]['id'];

export type Health = 'good' | 'watch' | 'risk';
export const clients = [
  { id: 'harbor', name: 'Harbor & Vine', kind: 'Restaurant', status: 'active', health: 'good', monthsWith: 11, retainer: 4200, services: ['Website', 'Social media', 'Financial audit', 'Operations'], owner: 'daniel', renewIn: 140,
    contacts: [{ name: 'Elena Marchetti', role: 'Owner' }, { name: 'Tomas Reid', role: 'General manager' }],
    note: 'Owner prefers a short weekly summary and one monthly call. Second location under discussion.' },
  { id: 'juniper', name: 'Juniper Row Bakery', kind: 'Bakery', status: 'active', health: 'good', monthsWith: 8, retainer: 2400, services: ['Website', 'Social media'], owner: 'daniel', renewIn: 95,
    contacts: [{ name: 'Nadia Boyce', role: 'Owner' }], note: 'Seasonal peaks around holidays. Wholesale enquiries are growing.' },
  { id: 'northgate', name: 'Northgate Dental', kind: 'Dental clinic', status: 'active', health: 'watch', monthsWith: 6, retainer: 3600, services: ['Financial audit', 'Operations', 'Website'], owner: 'amara', renewIn: 24,
    contacts: [{ name: 'Dr. Samir Patel', role: 'Principal dentist' }, { name: 'Joy Whitfield', role: 'Practice manager' }], note: 'Contract renews soon. Wants a clearer view of chair utilisation.' },
  { id: 'fennel', name: 'Fennel & Flint', kind: 'Boutique retail', status: 'active', health: 'good', monthsWith: 5, retainer: 2900, services: ['Social media', 'Financial audit'], owner: 'priya', renewIn: 170,
    contacts: [{ name: 'Rosa Delgado', role: 'Founder' }], note: 'Launching a new collection; launch posts are in review.' },
  { id: 'calder', name: 'Calder Auto Group', kind: 'Auto repair', status: 'active', health: 'watch', monthsWith: 4, retainer: 3100, services: ['Operations', 'Financial audit'], owner: 'daniel', renewIn: 210,
    contacts: [{ name: 'Marcus Calder', role: 'Owner' }, { name: 'Hui Zhang', role: 'Service manager' }], note: 'Last invoice is overdue. Process mapping is the current focus.' },
  { id: 'saffron', name: 'Saffron Table', kind: 'Restaurant', status: 'active', health: 'risk', monthsWith: 3, retainer: 3800, services: ['Website', 'Social media', 'Operations'], owner: 'daniel', renewIn: 260,
    contacts: [{ name: 'Idris Mbeki', role: 'Owner' }], note: 'Website is late waiting on photography. Overdue invoice. Needs a call this week.' },
  { id: 'willow', name: 'Willow Street Café', kind: 'Café', status: 'onboarding', health: 'good', monthsWith: 0, retainer: 1800, services: ['Financial audit'], owner: 'amara', renewIn: 365,
    contacts: [{ name: 'Beth Okoye', role: 'Owner' }], note: 'Kick-off booked. Waiting on twelve months of sales exports.' },
  { id: 'brightline', name: 'Brightline Fitness', kind: 'Gym', status: 'paused', health: 'watch', monthsWith: 14, retainer: 0, services: ['Website'], owner: 'amara', renewIn: -30,
    contacts: [{ name: 'Carl Jensen', role: 'Owner' }], note: 'Paused over winter. Check in after the new year.' },
] as const;
export type ClientId = (typeof clients)[number]['id'];
export const client = (id: string) => clients.find((c) => c.id === id)!;
export const person = (id: string) => team.find((t) => t.id === id)!;
export const activeClients = clients.filter((c) => c.status === 'active');

export type ProjectStatus = 'planned' | 'underway' | 'review' | 'done';
export const projects: { id: string; clientId: ClientId; name: string; service: Service; status: ProjectStatus; progress: number; start: number; due: number; owner: TeamId }[] = [
  { id: 'p1', clientId: 'harbor', name: 'Website refresh and online ordering', service: 'Website', status: 'underway', progress: 64, start: -40, due: 21, owner: 'karim' },
  { id: 'p2', clientId: 'harbor', name: 'Social media programme', service: 'Social media', status: 'underway', progress: 55, start: -60, due: 21, owner: 'priya' },
  { id: 'p3', clientId: 'harbor', name: 'Food and labour cost audit', service: 'Financial audit', status: 'review', progress: 88, start: -45, due: 6, owner: 'sofia' },
  { id: 'p4', clientId: 'harbor', name: 'Opening hours and ordering workflow', service: 'Operations', status: 'underway', progress: 38, start: -14, due: 35, owner: 'daniel' },
  { id: 'p5', clientId: 'juniper', name: 'Bakery site rebuild', service: 'Website', status: 'underway', progress: 30, start: -20, due: 45, owner: 'karim' },
  { id: 'p6', clientId: 'northgate', name: 'Practice margin audit', service: 'Financial audit', status: 'underway', progress: 72, start: -35, due: 10, owner: 'sofia' },
  { id: 'p7', clientId: 'fennel', name: 'Collection launch content', service: 'Social media', status: 'review', progress: 90, start: -25, due: 3, owner: 'priya' },
  { id: 'p8', clientId: 'calder', name: 'Workshop scheduling process', service: 'Operations', status: 'underway', progress: 25, start: -12, due: 28, owner: 'daniel' },
  { id: 'p9', clientId: 'saffron', name: 'Menu and reservations site', service: 'Website', status: 'underway', progress: 48, start: -50, due: -2, owner: 'karim' },
  { id: 'p10', clientId: 'saffron', name: 'Staff rota overhaul', service: 'Operations', status: 'planned', progress: 0, start: 7, due: 50, owner: 'daniel' },
  { id: 'p11', clientId: 'willow', name: 'Sales and margin baseline', service: 'Financial audit', status: 'planned', progress: 0, start: 4, due: 30, owner: 'sofia' },
  { id: 'p12', clientId: 'juniper', name: 'Autumn social programme', service: 'Social media', status: 'done', progress: 100, start: -90, due: -12, owner: 'priya' },
];
export const project = (id: string) => projects.find((p) => p.id === id)!;

export type TaskStatus = 'todo' | 'doing' | 'review' | 'blocked' | 'done';
export const tasks: { id: string; projectId: string; title: string; owner: TeamId; due: number; status: TaskStatus; high?: boolean }[] = [
  { id: 't1', projectId: 'p9', title: 'Get final menu photography from Saffron Table', owner: 'karim', due: -3, status: 'blocked', high: true },
  { id: 't2', projectId: 'p3', title: 'Send audit draft to Harbor & Vine for review', owner: 'sofia', due: 1, status: 'doing', high: true },
  { id: 't3', projectId: 'p7', title: 'Schedule launch posts for Fennel & Flint', owner: 'priya', due: 1, status: 'doing', high: true },
  { id: 't4', projectId: 'p1', title: 'Build online ordering checkout', owner: 'karim', due: 5, status: 'doing' },
  { id: 't5', projectId: 'p6', title: 'Reconcile Northgate supplier invoices', owner: 'sofia', due: -1, status: 'todo', high: true },
  { id: 't6', projectId: 'p8', title: 'Map the current booking flow at Calder Auto', owner: 'daniel', due: 4, status: 'doing' },
  { id: 't7', projectId: 'p5', title: 'Homepage design, round two', owner: 'mei', due: 6, status: 'doing' },
  { id: 't8', projectId: 'p2', title: 'Draft next month’s content calendar', owner: 'priya', due: 8, status: 'todo' },
  { id: 't9', projectId: 'p4', title: 'Interview the floor manager', owner: 'daniel', due: 3, status: 'todo' },
  { id: 't10', projectId: 'p9', title: 'Set up the reservation widget', owner: 'karim', due: 9, status: 'todo' },
  { id: 't11', projectId: 'p3', title: 'Cost-of-goods analysis', owner: 'sofia', due: -4, status: 'done' },
  { id: 't12', projectId: 'p1', title: 'Menu page copy review', owner: 'mei', due: 2, status: 'review' },
  { id: 't13', projectId: 'p7', title: 'Final caption approval', owner: 'priya', due: 0, status: 'review', high: true },
  { id: 't14', projectId: 'p6', title: 'Build the staffing cost model', owner: 'sofia', due: 7, status: 'todo' },
  { id: 't15', projectId: 'p10', title: 'Plan the rota overhaul kick-off', owner: 'daniel', due: 6, status: 'todo' },
  { id: 't16', projectId: 'p5', title: 'Write the photography brief', owner: 'mei', due: 12, status: 'todo' },
  { id: 't17', projectId: 'p8', title: 'Draft the intake SOP', owner: 'daniel', due: 10, status: 'todo' },
  { id: 't18', projectId: 'p9', title: 'QA the staging site', owner: 'karim', due: 14, status: 'todo' },
  { id: 't19', projectId: 'p1', title: 'Connect the payment provider', owner: 'karim', due: -6, status: 'done' },
];

export type DeliverableStatus = 'planned' | 'draft' | 'in-review' | 'awaiting-client' | 'delivered';
const firstOfNext = new Date(today.getFullYear(), today.getMonth() + 1, 1);
export const deliverables: { id: string; clientId: ClientId; projectId: string; title: string; due: Date; status: DeliverableStatus; note?: string }[] = [
  { id: 'd1', clientId: 'harbor', projectId: 'p4', title: 'Opening hours and ordering workflow guide', due: addDays(35), status: 'planned' },
  { id: 'd2', clientId: 'harbor', projectId: 'p3', title: 'Food and labour cost audit report', due: addDays(6), status: 'in-review', note: 'Draft is ready for your read-through.' },
  { id: 'd3', clientId: 'harbor', projectId: 'p1', title: 'Menu page copy', due: addDays(2), status: 'awaiting-client', note: 'We need your approval before it goes live.' },
  { id: 'd4', clientId: 'harbor', projectId: 'p2', title: 'Next month’s social calendar', due: addDays(8), status: 'draft' },
  { id: 'd5', clientId: 'harbor', projectId: 'p1', title: 'Online ordering go-live', due: addDays(21), status: 'planned' },
  { id: 'd6', clientId: 'harbor', projectId: 'p2', title: 'Monthly performance report', due: firstOfNext, status: 'planned' },
  { id: 'd7', clientId: 'harbor', projectId: 'p1', title: 'Photography shortlist', due: addDays(-9), status: 'delivered' },
  { id: 'd8', clientId: 'fennel', projectId: 'p7', title: 'Collection launch posts (twelve)', due: addDays(3), status: 'in-review' },
  { id: 'd9', clientId: 'saffron', projectId: 'p9', title: 'Menu and reservations site on staging', due: addDays(-2), status: 'draft', note: 'Late: waiting on photography.' },
  { id: 'd10', clientId: 'northgate', projectId: 'p6', title: 'Margin audit findings', due: addDays(10), status: 'draft' },
  { id: 'd11', clientId: 'juniper', projectId: 'p5', title: 'Homepage design options', due: addDays(6), status: 'draft' },
  { id: 'd12', clientId: 'calder', projectId: 'p8', title: 'Intake process map', due: addDays(4), status: 'draft' },
];

// ---- invoices: monthly retainers generated per client, plus a few extra fees ----
export type Invoice = { id: string; clientId: ClientId; issued: Date; due: Date; amount: number; paidOn: Date | null; memo: string };
export const invoices: Invoice[] = [];
let n = 3000;
activeClients.forEach((c, ci) => {
  for (let back = Math.min(5, c.monthsWith); back >= 1; back--) {
    const paidLate = c.id === 'saffron' && back === 1 ? null : c.id === 'calder' && back === 1 ? null : monthDay(3 + ((ci * 3 + back) % 9), back);
    const issued = monthDay(1, back);
    invoices.push({ id: `INV-${++n}`, clientId: c.id, issued, due: c.id === 'saffron' && back === 1 ? addDays(-12) : c.id === 'calder' && back === 1 ? addDays(-4) : monthDay(15, back), amount: c.retainer, paidOn: paidLate, memo: `Monthly retainer` });
  }
});
const paidThisMonth: Record<string, number> = { harbor: 3, juniper: 2, fennel: 6 };
activeClients.forEach((c) => {
  const day = paidThisMonth[c.id];
  invoices.push({ id: `INV-${++n}`, clientId: c.id, issued: monthDay(1), due: day ? monthDay(15) : addDays(c.id === 'northgate' ? 5 : c.id === 'saffron' ? 9 : 12), amount: c.retainer, paidOn: day ? monthDay(day) : null, memo: 'Monthly retainer' });
});
invoices.push({ id: `INV-${++n}`, clientId: 'harbor', issued: monthDay(2), due: monthDay(20), amount: 2800, paidOn: monthDay(5), memo: 'Audit milestone: cost analysis' });
invoices.push({ id: `INV-${++n}`, clientId: 'fennel', issued: monthDay(4), due: monthDay(18), amount: 1500, paidOn: monthDay(8), memo: 'Launch content package' });
invoices.sort((a, b) => b.issued.getTime() - a.issued.getTime() || (a.id < b.id ? 1 : -1));
export type InvoiceStatus = 'paid' | 'overdue' | 'open';
export const invoiceStatus = (i: Invoice): InvoiceStatus => (i.paidOn ? 'paid' : i.due < today ? 'overdue' : 'open');

// ---- expenses by month: a stable seeded spread around realistic shares ----
export const expenseCategories = ['Payroll', 'Contractors', 'Software', 'Ad spend (passed through)', 'Office and travel'] as const;
const base = [9800, 2100, 1150, 1400, 900];
export const expenses = Array.from({ length: 6 }, (_, k) => {
  const back = 5 - k; const rnd = seeded(40 + back);
  const share = back === 0 ? today.getDate() / new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() : 1;
  return { back, items: expenseCategories.map((cat, i) => ({ cat, amount: Math.round((base[i] * (0.92 + rnd() * 0.16) * (i === 0 ? 1 : share)) / 10) * 10 })) };
});

// ---- activity: newest first, hours ago ----
export const activity: { hoursAgo: number; who: TeamId | 'client'; text: string; clientId: ClientId; kind: 'file' | 'invoice' | 'task' | 'note' | 'request' }[] = [
  { hoursAgo: 1, who: 'sofia', text: 'attached the cost-of-goods workbook to the audit', clientId: 'harbor', kind: 'file' },
  { hoursAgo: 3, who: 'client', text: 'submitted a request: change Sunday opening hours on the site', clientId: 'harbor', kind: 'request' },
  { hoursAgo: 5, who: 'priya', text: 'moved the collection launch posts to review', clientId: 'fennel', kind: 'task' },
  { hoursAgo: 9, who: 'daniel', text: 'logged a call: photography is still missing', clientId: 'saffron', kind: 'note' },
  { hoursAgo: 22, who: 'karim', text: 'deployed the new homepage to staging', clientId: 'juniper', kind: 'task' },
  { hoursAgo: 30, who: 'amara', text: 'sent the renewal outline for review', clientId: 'northgate', kind: 'note' },
  { hoursAgo: 47, who: 'mei', text: 'shared two homepage directions', clientId: 'juniper', kind: 'file' },
  { hoursAgo: 70, who: 'sofia', text: 'sent a payment reminder', clientId: 'calder', kind: 'invoice' },
];

// ---- client KPIs: six months of sample series ----
export type Metric = { key: string; label: string; unit: '' | '%' | '$'; better: 'up' | 'down'; series: number[] };
const trend = (start: number, end: number, wobble: number, seed: number, round = 0) => {
  const r = seeded(seed); return Array.from({ length: 6 }, (_, i) => { const v = start + ((end - start) * i) / 5 + (r() - 0.5) * wobble; return round ? +v.toFixed(round) : Math.round(v); });
};
export const kpis: Record<string, Metric[]> = {
  harbor: [
    { key: 'visits', label: 'Website visits', unit: '', better: 'up', series: trend(5200, 7900, 500, 1) },
    { key: 'orders', label: 'Online orders', unit: '', better: 'up', series: trend(180, 410, 40, 2) },
    { key: 'reach', label: 'Social reach', unit: '', better: 'up', series: trend(14000, 26500, 2500, 3) },
    { key: 'food', label: 'Food cost', unit: '%', better: 'down', series: trend(34.5, 31.2, 0.8, 4, 1) },
    { key: 'labour', label: 'Labour cost', unit: '%', better: 'down', series: trend(33.8, 31.9, 0.8, 5, 1) },
    { key: 'resv', label: 'Online reservations', unit: '', better: 'up', series: trend(220, 340, 30, 6) },
  ],
  juniper: [
    { key: 'visits', label: 'Website visits', unit: '', better: 'up', series: trend(2100, 3300, 300, 11) },
    { key: 'orders', label: 'Preorders', unit: '', better: 'up', series: trend(60, 130, 18, 12) },
    { key: 'reach', label: 'Social reach', unit: '', better: 'up', series: trend(6000, 11000, 1500, 13) },
  ],
  northgate: [
    { key: 'margin', label: 'Practice margin', unit: '%', better: 'up', series: trend(14, 19.5, 1.2, 21, 1) },
    { key: 'util', label: 'Chair utilisation', unit: '%', better: 'up', series: trend(71, 78, 3, 22, 1) },
    { key: 'noshow', label: 'Missed appointments', unit: '%', better: 'down', series: trend(9, 6.5, 1, 23, 1) },
  ],
  fennel: [
    { key: 'reach', label: 'Social reach', unit: '', better: 'up', series: trend(8000, 19000, 2500, 31) },
    { key: 'visits', label: 'Website visits', unit: '', better: 'up', series: trend(1800, 2300, 300, 32) },
    { key: 'margin', label: 'Gross margin', unit: '%', better: 'up', series: trend(47, 51, 1.4, 33, 1) },
  ],
  calder: [
    { key: 'jobs', label: 'Jobs per week', unit: '', better: 'up', series: trend(64, 71, 4, 41) },
    { key: 'bay', label: 'Bay utilisation', unit: '%', better: 'up', series: trend(62, 66, 3, 42, 1) },
    { key: 'margin', label: 'Gross margin', unit: '%', better: 'up', series: trend(38, 39.5, 1.5, 43, 1) },
  ],
  saffron: [
    { key: 'visits', label: 'Website visits', unit: '', better: 'up', series: trend(2600, 2450, 250, 51) },
    { key: 'reach', label: 'Social reach', unit: '', better: 'up', series: trend(9000, 10400, 1500, 52) },
    { key: 'food', label: 'Food cost', unit: '%', better: 'down', series: trend(35, 36.2, 0.8, 53, 1) },
  ],
};

// ---- knowledge base ----
export const knowledge: { id: string; title: string; kind: 'SOP' | 'Template' | 'Guide'; owner: TeamId; updated: number; steps: string[] }[] = [
  { id: 'k1', title: 'Monthly client report', kind: 'SOP', owner: 'daniel', updated: -12, steps: ['Pull the six KPIs from the client’s sources on the first working day.', 'Write three plain sentences on what changed and why.', 'List what we did and what is next, each in one line.', 'Have a second person read it before it is shared.', 'Publish to the client portal and email the owner a link.'] },
  { id: 'k2', title: 'New client onboarding', kind: 'SOP', owner: 'amara', updated: -30, steps: ['Hold the kick-off call and record the single goal in the client’s own words.', 'Collect twelve months of sales and cost exports.', 'Create the client, projects and first invoice.', 'Invite the owner to the portal.', 'Book the first monthly review.'] },
  { id: 'k3', title: 'Chasing an overdue invoice', kind: 'SOP', owner: 'sofia', updated: -8, steps: ['Day 1 after due: friendly reminder with the invoice attached.', 'Day 7: call the owner, not the bookkeeper.', 'Day 14: pause new non-essential work and agree a date in writing.', 'Log every contact on the client record.'] },
  { id: 'k4', title: 'Audit findings report', kind: 'Template', owner: 'sofia', updated: -20, steps: ['Where money slips out, ranked by what it is worth.', 'The fix for each, in order.', 'What we will do, what the client will do.', 'How we will know it worked.'] },
  { id: 'k5', title: 'Social post approval', kind: 'Guide', owner: 'priya', updated: -15, steps: ['Draft the week’s posts in the content calendar.', 'Send for client approval in the portal with a two-day window.', 'Schedule approved posts. Hold anything unapproved.', 'Record reach and saves the following Monday.'] },
  { id: 'k6', title: 'Website launch checklist', kind: 'SOP', owner: 'karim', updated: -41, steps: ['Content signed off by the client.', 'Forms, ordering and payments tested end to end.', 'Redirects, analytics and backups in place.', 'Launch outside opening hours. Check again the next morning.'] },
  { id: 'k7', title: 'Proposal outline', kind: 'Template', owner: 'amara', updated: -50, steps: ['The problem in their words.', 'What we will fix first and why.', 'Fixed monthly fee and what it covers.', 'How we will report progress.'] },
];

// ---- automations ----
export type Step = { kind: 'trigger' | 'condition' | 'action'; label: string };
export const automations: { id: string; name: string; enabled: boolean; runs: number; steps: Step[] }[] = [
  { id: 'a1', name: 'Invoice reminders', enabled: true, runs: 14, steps: [{ kind: 'trigger', label: 'Invoice passes its due date' }, { kind: 'condition', label: 'Unpaid after 1 day' }, { kind: 'action', label: 'Email a friendly reminder' }, { kind: 'action', label: 'Add a task for the account lead' }] },
  { id: 'a2', name: 'Monthly report kickoff', enabled: true, runs: 6, steps: [{ kind: 'trigger', label: 'First working day of the month' }, { kind: 'action', label: 'Create a report task per client' }, { kind: 'action', label: 'Notify the account lead' }] },
  { id: 'a3', name: 'New request triage', enabled: true, runs: 31, steps: [{ kind: 'trigger', label: 'Client submits a request' }, { kind: 'condition', label: 'Marked urgent' }, { kind: 'action', label: 'Notify the account lead now' }, { kind: 'action', label: 'Add to the weekly triage list' }] },
  { id: 'a4', name: 'Blocked task nudge', enabled: false, runs: 3, steps: [{ kind: 'trigger', label: 'Task blocked for 3 days' }, { kind: 'action', label: 'Message the client contact' }] },
  { id: 'a5', name: 'Contract renewal alert', enabled: true, runs: 2, steps: [{ kind: 'trigger', label: 'Contract ends within 30 days' }, { kind: 'action', label: 'Add to the partner’s agenda' }] },
];
export const runLog: { hoursAgo: number; automation: string; ok: boolean; ms: number; note: string }[] = [
  { hoursAgo: 2, automation: 'New request triage', ok: true, ms: 640, note: 'Request from Harbor & Vine added to triage' },
  { hoursAgo: 26, automation: 'Invoice reminders', ok: true, ms: 910, note: 'Reminder sent to Calder Auto Group' },
  { hoursAgo: 27, automation: 'Invoice reminders', ok: false, ms: 1200, note: 'Saffron Table: no contact email on file' },
  { hoursAgo: 51, automation: 'Contract renewal alert', ok: true, ms: 380, note: 'Northgate Dental added to the partner’s agenda' },
  { hoursAgo: 120, automation: 'Monthly report kickoff', ok: true, ms: 1500, note: 'Six report tasks created' },
  { hoursAgo: 146, automation: 'New request triage', ok: true, ms: 590, note: 'Request from Juniper Row Bakery added to triage' },
];
export const integrations = [
  { id: 'accounting', name: 'Accounting', blurb: 'Pull invoices, payments and expenses straight in.' },
  { id: 'mail', name: 'Email and calendar', blurb: 'Send reminders and book client calls.' },
  { id: 'payments', name: 'Payments', blurb: 'Let clients pay invoices from the portal.' },
  { id: 'analytics', name: 'Website analytics', blurb: 'Feed visits and orders into client reports.' },
  { id: 'social', name: 'Social scheduling', blurb: 'Publish approved posts and read reach.' },
  { id: 'storage', name: 'File storage', blurb: 'Keep shared documents in one place.' },
];

// ---- Client Portal: the sample client is Harbor & Vine ----
export const portalClient = client('harbor');
export const portalReports = [0, 1, 2].map((back) => ({
  back,
  summary: [
    'Online orders passed four hundred for the first time, and food cost kept falling. The website refresh is the main reason visitors turned into orders.',
    'Reservations through the website grew, and the Sunday brunch posts reached the most people so far. Labour cost held steady while covers rose.',
    'We finished the cost-of-goods review and found three items priced below what they cost to make. The social programme reached more local followers.',
  ][back],
  did: [
    ['Launched the new menu pages', 'Posted eleven times across two channels', 'Finished the cost-of-goods analysis'],
    ['Added the online reservation form', 'Ran two weekend promotions', 'Interviewed the kitchen lead for the audit'],
    ['Started the website refresh', 'Rebuilt the weekly posting rhythm', 'Collected twelve months of sales exports'],
  ][back],
  next: [
    ['Go live with online ordering', 'Share the audit findings with you', 'Plan next month’s calendar'],
    ['Finish the menu pages', 'Draft audit findings', 'Test online ordering'],
    ['Design the menu pages', 'Start the audit', 'Agree the posting plan'],
  ][back],
}));
export const documents: { id: string; title: string; kind: 'Report' | 'Contract' | 'Brand' | 'Guide' | 'Audit'; shared: number; size: string }[] = [
  { id: 'doc1', title: 'Services agreement', kind: 'Contract', shared: -330, size: '240 KB' },
  { id: 'doc2', title: 'Brand and tone guide', kind: 'Brand', shared: -280, size: '1.8 MB' },
  { id: 'doc3', title: 'Audit findings (draft)', kind: 'Audit', shared: -1, size: '620 KB' },
  { id: 'doc4', title: 'Cost-of-goods workbook', kind: 'Audit', shared: -1, size: '410 KB' },
  { id: 'doc5', title: 'Menu photography shortlist', kind: 'Brand', shared: -9, size: '8.2 MB' },
  { id: 'doc6', title: 'Online ordering walkthrough', kind: 'Guide', shared: -6, size: '2.1 MB' },
  { id: 'doc7', title: 'Posting plan for the quarter', kind: 'Guide', shared: -22, size: '350 KB' },
  { id: 'doc8', title: 'Last month’s performance report', kind: 'Report', shared: -8, size: '540 KB' },
];
export const seedRequests = [
  { id: 'r1', kind: 'Change to the website', title: 'Change Sunday opening hours', body: 'We now open at 10:00 on Sundays instead of 11:00.', status: 'In progress', filed: addDays(0) },
  { id: 'r2', kind: 'Social media post', title: 'Post about our new tasting menu', body: 'Launches on the 20th. Photos are in the shared folder.', status: 'Scheduled', filed: addDays(-4) },
  { id: 'r3', kind: 'Question', title: 'Can we add a gift card page?', body: 'Customers keep asking at the till.', status: 'Answered', filed: addDays(-12) },
];
