export type Lane = 'first' | 'next' | 'wait';
export const lanes: { id: Lane; title: string; why: string }[] = [
  { id: 'first', title: 'Act first', why: 'Near to revenue, with a practical route to change.' },
  { id: 'next', title: 'Prepare next', why: 'Promising value, once the groundwork is in place.' },
  { id: 'wait', title: 'Hold for now', why: 'High effort, with little evidence of a return yet.' },
];
export const jobs: { lane: Lane; name: string; reason: string }[] = [
  { lane: 'first', name: 'Open quotes without a next step', reason: 'A buyer has already shown intent.' },
  { lane: 'first', name: 'Completed work awaiting an invoice', reason: 'The value has been delivered; billing can follow.' },
  { lane: 'next', name: 'Prices not checked against margin', reason: 'Start with a clear view of delivery costs.' },
  { lane: 'next', name: 'Past customers with no follow-up plan', reason: 'First bring customer records together.' },
  { lane: 'wait', name: 'A full website rebuild', reason: 'Improve the pages already generating enquiries first.' },
  { lane: 'wait', name: 'A new social media channel', reason: 'Confirm your buyers use it before adding the work.' },
];
