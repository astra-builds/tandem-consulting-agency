// The visitor's note: composed in the browser, never sent without a destination.
export interface Brief {
  symptoms: string[];
  business: string;
  problem: string;
  goal: string;
  name: string;
  email: string;
}

export const fields = ['business', 'problem', 'goal', 'name', 'email'] as const;
export const emptyBrief = (): Brief => ({ symptoms: [], business: '', problem: '', goal: '', name: '', email: '' });
const KEY = 'tc-brief';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

export function load(store?: Store): Brief {
  try {
    const saved = JSON.parse((store ?? sessionStorage).getItem(KEY) ?? 'null');
    const brief = emptyBrief();
    if (!saved || typeof saved !== 'object') return brief;
    for (const f of fields) if (typeof saved[f] === 'string') brief[f] = saved[f];
    if (Array.isArray(saved.symptoms)) brief.symptoms = saved.symptoms.filter((s: unknown) => typeof s === 'string');
    return brief;
  } catch {
    return emptyBrief();
  }
}

export function save(brief: Brief, store?: Store): void {
  try {
    (store ?? sessionStorage).setItem(KEY, JSON.stringify(brief));
  } catch {
    /* private windows may refuse storage; the page still works */
  }
}

const sentence = (text: string) => {
  const t = text.trim();
  return !t || /[.!?]$/.test(t) ? t : `${t}.`;
};

export function composeNote(brief: Brief, notes: Record<string, string>): string {
  const parts: string[] = [];
  const intro = [
    brief.name.trim() && sentence(`I'm ${brief.name.trim()}`),
    brief.business.trim() && sentence(`I run ${brief.business.trim()}`),
  ].filter(Boolean).join(' ');
  if (intro) parts.push(intro);
  const picked = brief.symptoms.map((id) => notes[id]).filter(Boolean);
  if (picked.length) parts.push(`What sounds familiar:\n${picked.map((n) => `- ${n[0].toUpperCase()}${n.slice(1)}`).join('\n')}`);
  if (brief.problem.trim()) parts.push(sentence(`What bothers me most is ${brief.problem.trim()}`));
  if (brief.goal.trim()) parts.push(sentence(`If we fixed it, ${brief.goal.trim()}`));
  if (!parts.length) return '';
  if (brief.email.trim()) parts.push(`You can reach me at ${brief.email.trim()}`);
  return ['Hello,', ...parts].join('\n\n');
}

export type Delivery = 'endpoint' | 'email' | 'manual';
export const deliveryMode = (config: { enquiryEndpoint: string; enquiryEmail: string }): Delivery =>
  config.enquiryEndpoint ? 'endpoint' : config.enquiryEmail ? 'email' : 'manual';

export const mailtoHref = (address: string, note: string) =>
  `mailto:${address}?subject=${encodeURIComponent('About my business')}&body=${encodeURIComponent(note)}`;

export const whatsappLink = (international: string, note: string) =>
  `https://wa.me/${international}?text=${encodeURIComponent(note)}`;
