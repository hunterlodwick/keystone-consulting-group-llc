import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides, guidePath, guideReviewed } from '../src/content/guides';
import { existingRoutes, newRoutes } from './seo-routes';

export function isContentDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}


const bakedDates: Record<string, string> = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'sitemap-source-dates.json'), 'utf8')
);
const bakedDate = (file: string) => {
  const date = bakedDates[file];
  return date && isContentDate(date) ? date : undefined;
};

type GitReader = (args: string[]) => string;
const readGit: GitReader = args => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

// A shallow checkout can report its boundary commit as a file's last change.
// Missing history, untracked files and local edits therefore get no git date.
export function sourceDate(file: string, git: GitReader = readGit): string | undefined {
  try {
    if (git(['rev-parse', '--is-shallow-repository']) !== 'false') return;
    if (git(['status', '--porcelain', '--', file])) return;
    const date = git(['log', '-1', '--format=%cs', '--', file]);
    return isContentDate(date) ? date : undefined;
  } catch {
    return undefined;
  }
}

export function sitemapEntries() {
  const dates = new Map<string, string | undefined>();
  const fromSource = (file: string) => {
    if (!dates.has(file)) dates.set(file, sourceDate(file) ?? bakedDate(file));
    return dates.get(file);
  };
  return [
    ...existingRoutes.map(({ path, file }) => ({ path, modified: fromSource(file) })),
    ...newRoutes.map(path => {
      const guide = guides.find(page => guidePath(page.slug) === path);
      // Existing editorial dates remain available even in builds without .git.
      const reviewed = guide ? guideReviewed(guide) : undefined;
      return { path, modified: reviewed && isContentDate(reviewed) ? reviewed : fromSource('src/content/guides.ts') };
    }),
  ];
}
