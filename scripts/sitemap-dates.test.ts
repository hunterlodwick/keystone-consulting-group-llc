import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guidePath, guideReviewed, guides } from '../src/content/guides';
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

test('a local content edit cannot inherit a stale fallback date', () => {
  const fallback = '2026-11-30';
  for (const shallow of ['true', 'false']) {
    const dirty = (args: string[]) => args[0] === 'rev-parse' ? shallow : ' M page.tsx';
    assert.equal(sourceDate('page.tsx', dirty, fallback), undefined);
  }
  assert.equal(sourceDate('page.tsx', () => { throw new Error('no git'); }, fallback), fallback);
  assert.equal(sourceDate('page.tsx', args => args[0] === 'rev-parse' ? 'true' : '', fallback), fallback);
});

test('an edit to one buyer offer does not date unrelated services and industries', () => {
  const entries = sitemapEntries();
  for (const path of ['/grocery', '/services/bpo']) {
    assert.equal(entries.find(entry => entry.path === path)!.modified, undefined);
  }
});

test('buyer-offer and payment-processing routes keep baked dates in shallow or git-less builds', () => {
  const readers = [
    () => { throw new Error('no git'); },
    (args: string[]) => args[0] === 'rev-parse' ? 'true' : '',
  ];
  for (const git of readers) {
    const entries = sitemapEntries(git);
    const datesByPath = new Map(entries.map(entry => [entry.path, entry.modified]));
    for (const path of ['/restaurants', '/services/consulting', '/services/web-design', '/services/consumer-financing', '/services/payment-processing']) {
      const modified = datesByPath.get(path);
      assert.ok(modified && isContentDate(modified), `Expected baked date for ${path}, got ${modified}`);
    }
  }
});

test('editorial dates survive without relying on the build day', () => {
  const entries = sitemapEntries();
  const datesByPath = new Map(entries.map(entry => [entry.path, entry.modified]));
  for (const guide of guides) {
    const path = guidePath(guide.slug);
    assert.equal(datesByPath.get(path), guideReviewed(guide), path);
  }
  assert.ok(new Set(entries.map(entry => entry.modified).filter(Boolean)).size > 1);
});
