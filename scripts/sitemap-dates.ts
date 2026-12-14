import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buyerOffer } from '../src/content/buyer-offers';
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
export function sourceDate(file: string, git: GitReader = readGit, fallback?: string): string | undefined {
  try {
    const shallow = git(['rev-parse', '--is-shallow-repository']) !== 'false';
    if (git(['status', '--porcelain', '--', file])) return;
    if (shallow) return fallback;
    const date = git(['log', '-1', '--format=%cs', '--', file]);
    return isContentDate(date) ? date : undefined;
  } catch {
    return fallback;
  }
}

export function sitemapEntries(git: GitReader = readGit) {
  const dates = new Map<string, string | undefined>();
  const fromSource = (file: string) => {
    if (!dates.has(file)) dates.set(file, sourceDate(file, git, bakedDate(file)));
    return dates.get(file);
  };
  return [
    ...existingRoutes.map(({ path, file }) => {
      // A restaurant edit in the shared template says nothing about the grocery page.
      // Only publish a date when we can trace it to the page's content.
      if (buyerOffer(path)) return { path, modified: fromSource('src/content/buyer-offers.ts') };
      if (path === '/services/payment-processing') return { path, modified: fromSource('src/content/payment-processing.ts') };
      const sharedTemplate = file === 'src/pages/IndustryPageTemplate.tsx' || file === 'src/pages/ServicesPage.tsx';
      return { path, modified: sharedTemplate ? undefined : fromSource(file) };
    }),
    ...newRoutes.map(path => {
      const guide = guides.find(page => guidePath(page.slug) === path);
      // Existing editorial dates remain available even in builds without .git.
      const reviewed = guide ? guideReviewed(guide) : undefined;
      return { path, modified: reviewed && isContentDate(reviewed) ? reviewed : fromSource('src/content/guides.ts') };
    }),
  ];
}
