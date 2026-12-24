import type { MarkdownInstance } from 'astro';

type Fields = { title: string; date: string; published: boolean; summary?: string };
const files = import.meta.glob<MarkdownInstance<Fields>>('../content/{ai,travel,science}/*.md', { eager: true });

export const posts = Object.entries(files)
  .filter(([, article]) => article.frontmatter.published === true)
  .map(([path, article]) => {
    const { title, summary = '', date } = article.frontmatter;
    const match = path.match(/\/(ai|travel|science)\/([a-z0-9-]+)\.md$/);
    if (!match || typeof title !== 'string' || !title.trim() ||
        typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new Error('Check title, quoted date or file name: ' + path);
    }
    const [, section, slug] = match;
    return { title, summary, date, section, slug, article, url: '/' + section + '/' + slug + '/' };
  })
  .sort((a,b) => b.date.localeCompare(a.date));
