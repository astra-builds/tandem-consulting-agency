export type Lane = 'first' | 'next' | 'wait';
export const lanes: { id: Lane; title: string; why: string }[] = [
  { id: 'first', title: 'Fix first', why: 'Close to money and quick to change.' },
  { id: 'next', title: 'Fix next', why: 'Worth more, but needs groundwork.' },
  { id: 'wait', title: 'Leave for now', why: 'Costs a lot before it returns anything.' },
];
export const jobs: { lane: Lane; name: string; reason: string }[] = [
  { lane: 'first', name: 'Quotes nobody follows up', reason: 'The buyer has already asked.' },
  { lane: 'first', name: 'Invoices sent late', reason: 'The work is already done.' },
  { lane: 'next', name: 'Prices that were never tested', reason: 'Needs margin figures first.' },
  { lane: 'next', name: 'No path back for past customers', reason: 'Needs a clean customer list.' },
  { lane: 'wait', name: 'A full website rebuild', reason: 'Fix the pages that get enquiries before all of them.' },
  { lane: 'wait', name: 'Another social media channel', reason: 'Nothing yet shows buyers are there.' },
];
