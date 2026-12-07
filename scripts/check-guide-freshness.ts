import { DateTime } from 'luxon';
import { guidePath, guideReviewed, guides } from '../src/content/guides';

const today = DateTime.now().setZone('America/Phoenix').startOf('day');
const cutoff = today.minus({ days: 45 }).toISODate()!;
const overdue = guides.filter(guide => guideReviewed(guide) < cutoff);

if (overdue.length) {
  console.warn(`${overdue.length} guides were last reviewed more than 45 days ago (America/Phoenix):`);
  for (const guide of overdue) {
    console.warn(`  ${guideReviewed(guide)}  ${guidePath(guide.slug)}`);
  }
} else {
  console.log('All guides were reviewed within the past 45 days (America/Phoenix).');
}
