// Things owners say. "check" is where we would look first, not a diagnosis.
export const symptoms = [
  { id: 'cash', says: 'We are busy, but the bank account does not show it.', check: 'Pricing, discounting, job costing and work that never gets billed.', note: 'we are busy but the bank account does not show it' },
  { id: 'close', says: 'Enquiries come in. Too few become customers.', check: 'Speed of reply, follow-up, how quotes are written and who owns them.', note: 'too few enquiries become customers' },
  { id: 'spend', says: 'We spend on marketing and cannot say what came back.', check: 'Tracking from first click to paid invoice, channel by channel.', note: 'we cannot say what our marketing spend brings back' },
  { id: 'repeat', says: 'Customers buy once, then we never hear from them.', check: 'What happens after the sale, and whether anyone asks them back.', note: 'customers buy once and do not come back' },
  { id: 'owner', says: 'Everything still runs through me.', check: 'Handovers, repeated manual work and decisions only one person can make.', note: 'too much of the business runs through one person' },
  { id: 'margin', says: 'Sales are up. Profit is not.', check: 'Margin by product and customer, and the costs that grew with the sales.', note: 'sales are up but profit is not' },
] as const;
