import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guideBySlug, guidePath, guideReviewed } from '../src/content/guides';
import { guideMetadata } from '../src/content/guide-seo';
import { sources } from '../src/content/guide-sources';

const slugs = ['surcharge-notice', 'ai-crm-integration', 'fluid-pay-vs-stripe', 'fluid-pay-vs-square'];

for (const slug of slugs) {
  test(`${slug} has a sourced, dated answer and a search title`, () => {
    const guide = guideBySlug(slug);
    assert.ok(guide);
    if (slug === 'ai-crm-integration') {
      assert.equal(guide.title, 'What should I check before connecting an AI agent to my CRM?');
      assert.ok(guide.checklist?.length);
    } else assert.match(guide.seoTitle ?? '', /\b2026\b/);
    const { title } = guideMetadata(guidePath(slug));
    assert.ok(title.length >= 50 && title.length <= (slug === 'ai-crm-integration' ? 66 : 65), title);
    assert.ok(guide.verdict?.trim());
    assert.match(guide.answer, /Keystone Consulting Group \(KCG\)/);
    assert.equal(guideReviewed(guide), '2026-12-07');
    assert.ok(guide.faq.length >= 4 && guide.faq.length <= 6);
    assert.ok(new Set(guide.sources).size >= 5);
    assert.doesNotMatch(JSON.stringify(guide), /[\u2013\u2014]/);

    const tables = guide.tables ?? [];
    assert.ok(tables.some(table => table.rows.length >= 4));
    const sourceIds = [...guide.sources, ...guide.sections.flatMap(section => section.sources ?? [])];
    for (const table of tables) {
      assert.ok(table.title);
      assert.equal(table.rowSources?.length, table.rows.length);
      for (const [index, row] of table.rows.entries()) {
        assert.equal(row.length, table.headings.length);
        const rowSources = table.rowSources?.[index];
        assert.ok(rowSources?.length);
        sourceIds.push(...rowSources);
      }
    }

    for (const id of sourceIds) {
      assert.ok(Object.hasOwn(sources, id), id);
      assert.ok(guide.sources.includes(id), id);
    }
    for (const related of guide.related) assert.ok(guideBySlug(related), related);
  });
}
