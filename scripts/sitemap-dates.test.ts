import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isContentDate, sourceDate, sitemapEntries } from './sitemap-dates';

test('source dates use file history and preserve different change dates', () => {
  const git = (args: string[]) => args[0] === 'rev-parse' ? 'false' : args[0] === 'status' ? '' : args.at(-1) === 'a.tsx' ? '2026-10-01' : '2026-11-09';
  assert.equal(sourceDate('a.tsx', git), '2026-10-01');
  assert.equal(sourceDate('b.tsx', git), '2026-11-09');
});

test('missing, shallow, dirty, untracked and empty histories omit dates', () => {
  assert.equal(sourceDate('a', () => { throw new Error('git unavailable'); }), undefined);
  assert.equal(sourceDate('a', () => 'true'), undefined);
  for (const status of [' M a', '?? a', '']) {
    assert.equal(sourceDate('a', args => args[0] === 'rev-parse' ? 'false' : args[0] === 'status' ? status : ''), undefined);
  }
});

test('only actual calendar dates are accepted', () => {
  for (const value of ['2026-02-30', '2026-13-01', 'today', '2026-1-1', '']) assert.equal(isContentDate(value), false);
  assert.equal(isContentDate('2024-02-29'), true);
});

test('editorial dates survive without relying on the build day', () => {
  const entries = sitemapEntries();
  assert.equal(entries.find(entry => entry.path === '/guides/payment-processing')?.modified, '2026-10-28');
  assert.equal(entries.find(entry => entry.path === '/guides/dual-pricing-laws')?.modified, '2026-12-07');
  assert.equal(entries.find(entry => entry.path === '/guides/connecticut-dual-pricing')?.modified, '2026-12-07');
  assert.ok(new Set(entries.map(entry => entry.modified).filter(Boolean)).size > 1);
});
