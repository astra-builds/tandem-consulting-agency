// Things owners say. "check" is where we would look first, not a diagnosis.
export const symptoms = [
  { id: 'cash', says: 'Revenue is steady, but cash flow is difficult to predict.', check: 'Pricing, discounting, job costing and work that never gets billed.', note: 'cash flow is difficult to predict' },
  { id: 'close', says: 'We receive enquiries, but many do not progress to a sale.', check: 'Speed of reply, follow-up, how quotes are written and who owns them.', note: 'many enquiries do not progress to a sale' },
  { id: 'spend', says: 'We spend on marketing and cannot say what came back.', check: 'Tracking from first click to paid invoice, channel by channel.', note: 'we cannot say what our marketing spend brings back' },
  { id: 'repeat', says: 'Repeat business is inconsistent, and follow-up is ad hoc.', check: 'What happens after the sale, and whether anyone asks them back.', note: 'repeat business and follow-up are inconsistent' },
  { id: 'owner', says: 'Routine decisions and approvals still depend on me.', check: 'Handovers, repeated manual work and decisions only one person can make.', note: 'routine decisions and approvals depend on one person' },
  { id: 'margin', says: 'Sales are up. Profit is not.', check: 'Margin by product and customer, and the costs that grew with the sales.', note: 'sales are up but profit is not' },
] as const;
