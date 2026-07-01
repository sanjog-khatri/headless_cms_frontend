import { API_URL } from './api';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  ''
);
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'My Blog';

/** The backend's on-the-fly, cached-per-slug OG image (1200x630 PNG). */
export function ogImageUrl(slug) {
  return `${API_URL}/api/seo/og/${encodeURIComponent(slug)}`;
}

export function postUrl(slug) {
  return `${SITE_URL}/blog/${slug}/`;
}

export function tagUrl(slug) {
  return `${SITE_URL}/tag/${slug}/`;
}

/**
 * Builds a Next.js `Metadata` object for a single post page: title,
 * meta description, canonical tag, and full Open Graph + Twitter card data
 * pointing at the backend's generated OG image.
 */
export function buildPostMetadata(post) {
  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt || undefined;
  const canonical = post.canonical_url || postUrl(post.slug);
  const image = post.og_image_url || ogImageUrl(post.slug);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: 'article',
      publishedTime: post.published_at || undefined,
      modifiedTime: post.updated_at || undefined,
      authors: post.author_name ? [post.author_name] : undefined,
      tags: Array.isArray(post.tags) ? post.tags.map((t) => t.name) : undefined,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Builds the JSON-LD object for a post, using whichever schema type the
 * editor chose in the CMS (Article or BlogPosting — see schema_type on the
 * posts table). Search engines use this to render rich results.
 */
export function buildArticleJsonLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': post.schema_type || 'BlogPosting',
    headline: post.title,
    description: post.meta_description || post.excerpt || undefined,
    image: post.og_image_url || ogImageUrl(post.slug),
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at || post.published_at || undefined,
    author: {
      '@type': 'Person',
      name: post.author_name || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': post.canonical_url || postUrl(post.slug),
    },
  };
}
