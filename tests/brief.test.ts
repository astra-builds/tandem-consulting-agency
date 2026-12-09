import test from 'node:test';
import assert from 'node:assert/strict';
import { composeNote, deliveryMode, emptyBrief, load, mailtoHref, save, whatsappLink } from '../src/lib/brief.ts';

const notes = { cash: 'we are busy but the bank account does not show it' };
const memory = () => {
  const data = new Map<string, string>();
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
};

test('an empty brief produces no note', () => {
  assert.equal(composeNote(emptyBrief(), notes), '');
});

test('an email address alone is not a note', () => {
  assert.equal(composeNote({ ...emptyBrief(), email: 'a@b.co' }, notes), '');
});

test('composes what the visitor entered, with tidy punctuation', () => {
  const note = composeNote({ ...emptyBrief(), name: 'Sam', business: 'a bakery', symptoms: ['cash', 'unknown'], problem: 'slow weeks!', email: 'sam@example.com' }, notes);
  assert.equal(note, "Hello,\n\nI'm Sam. I run a bakery.\n\nWhat sounds familiar:\n- We are busy but the bank account does not show it\n\nWhat bothers me most is slow weeks!\n\nYou can reach me at sam@example.com");
});

test('delivery follows whatever is configured', () => {
  assert.equal(deliveryMode({ enquiryEndpoint: '', enquiryEmail: '' }), 'manual');
  assert.equal(deliveryMode({ enquiryEndpoint: '', enquiryEmail: 'x@y.z' }), 'email');
  assert.equal(deliveryMode({ enquiryEndpoint: '/send', enquiryEmail: 'x@y.z' }), 'endpoint');
});

test('mail links encode the note', () => {
  assert.equal(mailtoHref('x@y.z', 'a & b'), 'mailto:x@y.z?subject=About%20my%20business&body=a%20%26%20b');
});

test('storage round-trips and survives bad or refused data', () => {
  const store = memory();
  save({ ...emptyBrief(), business: 'a clinic', symptoms: ['cash'] }, store);
  assert.deepEqual(load(store), { ...emptyBrief(), business: 'a clinic', symptoms: ['cash'] });
  assert.deepEqual(load({ getItem: () => '{not json', setItem: () => {} }), emptyBrief());
  assert.deepEqual(load({ getItem: () => '{"symptoms":5,"name":7}', setItem: () => {} }), emptyBrief());
  assert.doesNotThrow(() => save(emptyBrief(), { getItem: () => null, setItem: () => { throw new Error('full'); } }));
});

test('whatsappLink targets the number and encodes the note', () => {
  assert.equal(whatsappLink('8801830466360', 'hi & bye'), 'https://wa.me/8801830466360?text=hi%20%26%20bye');
});
