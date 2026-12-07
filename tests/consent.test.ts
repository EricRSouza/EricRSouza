import test from 'node:test';
import assert from 'node:assert/strict';
import { googleConsent, needsOptIn, parseChoice, parseCountry, storeChoice, tagsAllowed } from '../src/consent.ts';

test('advertising signals are never granted', () => {
  const { analytics_storage, ...ads } = googleConsent;
  assert.equal(analytics_storage, 'granted');
  assert.deepEqual(new Set(Object.values(ads)), new Set(['denied']));
});

test('stored choice round-trips; anything else, including the old format, asks again', () => {
  assert.equal(parseChoice(storeChoice(true)), true);
  assert.equal(parseChoice(storeChoice(false)), false);
  for (const raw of [null, '', 'true', '{"analytics":true,"ads":false}']) {
    assert.equal(parseChoice(raw), null, String(raw));
  }
});

test('country comes from the Cloudflare trace; Europe and unknown countries need opt-in', () => {
  assert.equal(parseCountry('fl=1\nh=example.com\nloc=BR\ntls=TLSv1.3\n'), 'BR');
  assert.equal(parseCountry('<!doctype html><title>404</title>'), null);
  for (const country of ['DE', 'GB', 'CH', 'NO', null]) assert.equal(needsOptIn(country), true, String(country));
  for (const country of ['BR', 'US']) assert.equal(needsOptIn(country), false, country);
});

test('tags load without asking outside opt-in countries, and a stored choice always wins', () => {
  assert.equal(tagsAllowed(null, false), true);
  assert.equal(tagsAllowed(null, true), false);
  assert.equal(tagsAllowed(true, true), true);
  assert.equal(tagsAllowed(false, false), false);
});
