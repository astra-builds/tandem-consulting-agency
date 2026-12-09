export const phases = [
  { name: 'Diagnose', line: 'We trace the route from first enquiry to final payment.',
    we: 'Read your numbers, follow a sale from first contact to payment, and talk to the people doing the work.',
    leave: 'A written list of where money is slipping, with the evidence for each.' },
  { name: 'Plan', line: 'We rank each fix by likely value, effort and risk.',
    we: 'Estimate value and effort from your own figures, and say what we would leave alone.',
    leave: 'An order of work you can read in a few minutes.' },
  { name: 'Build', line: 'We work alongside your team to put the changes in place.',
    we: 'Rewrite the follow-up, fix the tracking, connect the systems, rework the process.',
    leave: 'Changes running in the business, with someone owning each one.' },
  { name: 'Compound', line: 'Keep what moves the numbers. Rework what doesn’t.',
    we: 'Check results against the figures we started with and choose the next move.',
    leave: 'A habit of finding the next gain, in your hands.' },
] as const;

export const holdUsTo = [
  { title: 'Plain language', body: 'You will understand every finding without a translator.' },
  { title: 'Evidence beside every claim', body: 'If we say money is leaking, we show you where we saw it.' },
  { title: 'An order, with reasons', body: 'You will know what comes first and why.' },
  { title: 'An honest no', body: 'If something is not worth fixing or buying, we will say so.' },
] as const;
