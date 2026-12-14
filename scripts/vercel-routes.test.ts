import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { publicRoutes, staticFile } from './seo-routes';
import { SITE } from '../src/content/guides';

const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  trailingSlash: boolean;
  redirects: { source: string; destination: string; permanent: boolean; has?: unknown[] }[];
  rewrites: { source: string; destination: string }[];
};
const dist = process.env.DIST ?? ['.scratch-dist', 'dist'].find(path => existsSync(join(path, 'sitemap.xml')));

// Vercel treats a named :param* as zero or more path segments and supports
// custom regex groups such as /(.*). Fail closed for other named parameters.
function routePattern(source: string) {
  const wildcard = source.match(/^(.*)\/:[a-zA-Z_][\w]*\*$/);
  const pattern = wildcard ? wildcard[1] + '(?:/[^/]+)*' : source;
  assert.ok(!/\/:[a-zA-Z_]/.test(pattern), `Unsupported Vercel route: ${source}`);
  return new RegExp(`^${pattern === '/' ? '' : pattern}/?$`, 'i');
}

const rewrites = config.rewrites.map(rewrite => ({ ...rewrite, pattern: routePattern(rewrite.source) }));

test('HTML aliases redirect to clean public paths without catching canonical or API requests', () => {
  assert.equal(config.trailingSlash, false);
  // Only the path-only HTML redirects, with named, constrained segments.
  const redirects = config.redirects.filter(r => !r.has && r.source.endsWith('.html')).map(rule => {
    assert.equal(rule.permanent, true);
    const source = rule.source.slice(0, -5).replace(/:(\w+)\(([^)]+)\)/g, '(?<$1>$2)');
    return { ...rule, pattern: new RegExp('^' + source + '\\.html$') };
  });
  for (const path of publicRoutes) {
    const file = staticFile(path);
    const matches = redirects.filter(rule => rule.pattern.test(file));
    assert.equal(matches.length, 1, file);
    const { pattern, destination } = matches[0];
    const groups = pattern.exec(file)!.groups;
    assert.equal(destination.replace(/:(\w+)/g, (_, key) => groups![key]), path, file);
  }
  for (const path of [...publicRoutes, '/404.html', '/api/contact', '/api/widget', '/api/booking/book']) {
    assert.ok(!redirects.some(rule => rule.pattern.test(path)), path);
  }
});

test('unknown public paths have no matching rewrite', () => {
  for (const path of ['/zzz-not-a-page', '/guides/not-a-guide', '/services/not-a-service']) {
    assert.ok(!rewrites.some(({ pattern }) => pattern.test(path)), path);
  }
});

test('canonical routes and the dashboard resolve to their public HTML', () => {
  for (const path of [...publicRoutes, '/dashboard']) {
    const match = rewrites.find(({ pattern }) => pattern.test(path));
    assert.equal(match?.destination ?? path, staticFile(path), path);
  }
});

test('built sitemap routes resolve to existing public HTML', { skip: !dist && 'Build artifacts are required' }, () => {
  const sitemap = readFileSync(join(dist!, 'sitemap.xml'), 'utf8');
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
    const url = new URL(loc);
    assert.equal(url.origin, SITE);
    return url.pathname;
  });
  assert.deepEqual(paths.sort(), [...publicRoutes].sort());
  for (const path of paths) {
    const destination = rewrites.find(({ pattern }) => pattern.test(path))?.destination ?? path;
    assert.ok(existsSync(join(dist!, destination)), `Missing HTML for ${path}`);
  }
});
