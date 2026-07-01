import { getPosts } from '../../lib/api';
import { SITE_URL, SITE_NAME, postUrl } from '../../lib/seo';

export const dynamic = 'force-static';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function itemXml(post) {
  const link = postUrl(post.slug);
  return [
    '  <item>',
    `    <title>${escapeXml(post.title)}</title>`,
    `    <link>${link}</link>`,
    `    <guid isPermaLink="true">${link}</guid>`,
    `    <description>${escapeXml(post.excerpt || '')}</description>`,
    post.published_at ? `    <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>` : '',
    '  </item>',
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Builds its own RSS 2.0 feed from the live post list, at this site's own
 * domain — the canonical location feed readers and search engines expect.
 * (The backend also serves a fuller-content version at
 * /api/seo/rss.xml directly from the CMS, for headless API consumers.)
 */
export async function GET() {
  const { posts } = await getPosts({ limit: 30 });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapeXml(SITE_NAME)}</title>`,
    `    <link>${SITE_URL}</link>`,
    `    <description>${escapeXml(SITE_NAME)} — latest posts</description>`,
    '    <language>en-us</language>',
    ...posts.map(itemXml),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
