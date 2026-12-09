// Navigation for the two interiors. Descriptions are the one-line purpose of each module.
export type NavItem = { href: string; label: string; icon: string; blurb: string };
export type NavGroup = { title?: string; items: NavItem[] };

export const osNav: NavGroup[] = [
  { items: [{ href: '/os', label: 'Overview', icon: 'grid', blurb: 'Agency-wide overview, priorities, recent activity, upcoming deadlines and important notifications.' }] },
  { title: 'Workspace', items: [
    { href: '/os/clients', label: 'Clients', icon: 'clients', blurb: 'Relationships, contacts, contracts and client history.' },
    { href: '/os/projects', label: 'Projects', icon: 'layers', blurb: 'Tasks, deliverables, timelines and ownership.' },
    { href: '/os/finance', label: 'Finance', icon: 'coins', blurb: 'Transactions, invoices, expenses and profitability.' },
    { href: '/os/growth', label: 'Growth & Reports', icon: 'trend', blurb: 'Client KPIs, performance and business insights.' },
  ] },
  { title: 'Intelligence & operations', items: [
    { href: '/os/automations', label: 'Automations', icon: 'zap', blurb: 'Workflow builder and execution history.' },
    { href: '/os/assistant', label: 'AI Assistant', icon: 'sparkle', blurb: 'Ask questions and interact with agency data.' },
    { href: '/os/knowledge', label: 'Knowledge', icon: 'book', blurb: 'SOPs, templates and internal documentation.' },
    { href: '/os/team', label: 'Team', icon: 'team', blurb: 'Responsibilities, workload and internal coordination.' },
  ] },
  { items: [{ href: '/os/settings', label: 'Settings & Integrations', icon: 'settings', blurb: 'Workspace preferences, notifications and connected tools.' }] },
];

export const portalNav: NavGroup[] = [
  { items: [{ href: '/portal', label: 'Home', icon: 'home', blurb: 'Where things stand and what we need from you.' }] },
  { title: 'Your work', items: [
    { href: '/portal/projects', label: 'Projects', icon: 'layers', blurb: 'Progress on everything we are doing for you.' },
    { href: '/portal/deliverables', label: 'Deliverables', icon: 'flag', blurb: 'What is coming up, and what needs your review.' },
    { href: '/portal/reports', label: 'Reports', icon: 'bar', blurb: 'Your monthly performance reports.' },
  ] },
  { title: 'Money and paperwork', items: [
    { href: '/portal/invoices', label: 'Invoices', icon: 'file', blurb: 'Download invoices and financial reports.' },
    { href: '/portal/documents', label: 'Documents', icon: 'folder', blurb: 'Files shared with you by Tandem.' },
  ] },
  { items: [{ href: '/portal/requests', label: 'Requests', icon: 'send', blurb: 'Ask Tandem for something and follow it through.' }] },
];

export const flat = (groups: NavGroup[]) => groups.flatMap((g) => g.items);
