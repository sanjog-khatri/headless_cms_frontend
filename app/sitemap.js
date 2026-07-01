import { getAllPosts, getTags } from '../lib/api';
import { SITE_URL } from '../lib/seo';

/**
 * Next.js's built-in sitemap convention — this becomes a static
 * /sitemap.xml file at build time, generated from whatever was published
 * in the CMS as of the last build. (The backend also serves its own
 * /api/seo/sitemap.xml directly, for headless API consumers — this is the
 * canonical one search engines should be pointed at, since it lives on the
 * site's actual domain.)
 */
export default async function sitemap() {
  const [posts, tags] = await Promise.all([getAllPosts(), getTags()]);

  const homeEntry = { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1.0 };

  const postEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: post.updated_at || post.published_at || undefined,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const tagEntries = tags.map((tag) => ({
    url: `${SITE_URL}/tag/${tag.slug}/`,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [homeEntry, ...postEntries, ...tagEntries];
}
