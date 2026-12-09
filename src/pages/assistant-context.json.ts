// A plain-text snapshot of the sample agency data. The assistant function reads it so the model
// answers from the same numbers the Overview shows. SAMPLE DATA ONLY; replace with real data behind a login.
import type { APIRoute } from 'astro';
import { activeClients, client, clients, deliverables, invoices, invoiceStatus, person, project, projects, tasks, team } from '../content/demo';
import { attention, overdueInvoices, openInvoices, outstanding, profitability, receivedLastMonth, receivedThisMonth, workload } from '../lib/app/derive';
import { diffDays, fmtShort, iso, money, today } from '../lib/app/format';

export const GET: APIRoute = () => {
  const L: string[] = [];
  L.push(`Today is ${iso(today)}. All figures are in US dollars.`);
  L.push(`\nTEAM (${team.length} people)`);
  for (const t of team) { const w = workload(t.id); L.push(`- ${t.name}, ${t.role}: ${w.hours} of ${t.capacity} client hours a week (${w.pct}%)`); }
  L.push(`\nCLIENTS (${activeClients.length} active)`);
  for (const c of clients) L.push(`- ${c.name} (${c.kind}), status ${c.status}, health ${c.health}, retainer ${money(c.retainer)}/month, owner ${person(c.owner).name}, services: ${c.services.join(', ')}. Note: ${c.note}`);
  L.push(`\nPROJECTS`);
  for (const p of projects) L.push(`- ${p.name} for ${client(p.clientId).name}: ${p.status}, ${p.progress}% done, due ${iso(new Date(today.getTime() + p.due * 86_400_000))}, led by ${person(p.owner).name}`);
  L.push(`\nTASKS NEEDING ATTENTION`);
  for (const t of attention) L.push(`- ${t.title} (${client(project(t.projectId).clientId).name}, ${person(t.owner).name}, ${t.status === 'blocked' ? 'blocked' : t.due < 0 ? `${-t.due} days late` : 'due soon'})`);
  L.push(`\nOPEN TASKS`);
  for (const t of tasks.filter((x) => x.status !== 'done')) L.push(`- ${t.title}: ${t.status}, due ${iso(new Date(today.getTime() + t.due * 86_400_000))}, ${person(t.owner).name}`);
  L.push(`\nDELIVERABLES NOT YET DELIVERED`);
  for (const d of deliverables.filter((x) => x.status !== 'delivered')) L.push(`- ${d.title} for ${client(d.clientId).name}: ${d.status}, due ${iso(d.due)} (${diffDays(d.due) < 0 ? `${-diffDays(d.due)} days late` : `in ${diffDays(d.due)} days`})`);
  L.push(`\nMONEY`);
  L.push(`- Received this month: ${money(receivedThisMonth)}; all of last month: ${money(receivedLastMonth)}; outstanding: ${money(outstanding)}`);
  for (const i of overdueInvoices) L.push(`- OVERDUE ${i.id}: ${client(i.clientId).name} owes ${money(i.amount)}, due ${iso(i.due)}`);
  for (const i of openInvoices) L.push(`- Open ${i.id}: ${client(i.clientId).name} ${money(i.amount)}, due ${iso(i.due)}`);
  L.push(`- Paid invoices on record: ${invoices.filter((i) => invoiceStatus(i) === 'paid').length}`);
  L.push(`\nPROFIT MARGIN BY CLIENT (retainer vs team time at a sample $38/hour)`);
  for (const m of profitability()) L.push(`- ${m.client.name}: ${m.margin}%`);
  return new Response(JSON.stringify({ context: L.join('\n') }), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' } });
};
