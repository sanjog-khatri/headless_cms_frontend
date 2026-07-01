import { notFound } from 'next/navigation';
import { getPosts, getTags } from '../../../lib/api';
import { tagUrl, SITE_NAME } from '../../../lib/seo';
import LoadMorePosts from '../../../components/LoadMorePosts';

export const dynamic = 'error';
export const dynamicParams = false;

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({ params }) {
  const tags = await getTags();
  const tag = tags.find((t) => t.slug === params.slug);
  if (!tag) return {};

  const title = `Posts tagged “${tag.name}”`;
  const description =
    tag.description || `Every ${SITE_NAME} post tagged "${tag.name}" (${tag.post_count} posts).`;

  return {
    title,
    description,
    alternates: { canonical: tagUrl(tag.slug) },
    openGraph: { title, description, url: tagUrl(tag.slug) },
  };
}

export default async function TagPage({ params }) {
  const tags = await getTags();
  const tag = tags.find((t) => t.slug === params.slug);
  if (!tag) notFound();

  const { posts, nextCursor } = await getPosts({ tag: tag.slug, limit: 10 });

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Tag</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">{tag.name}</h1>
        {tag.description ? <p className="mt-3 max-w-xl text-ink-soft">{tag.description}</p> : null}
        <p className="mt-2 font-mono text-xs text-ink-faint">
          {tag.post_count} post{Number(tag.post_count) === 1 ? '' : 's'}
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="rounded-md border border-line bg-card px-5 py-8 text-center text-ink-soft">
          No published posts with this tag yet.
        </p>
      ) : (
        <LoadMorePosts initialPosts={posts} initialCursor={nextCursor} tag={tag.slug} />
      )}
    </div>
  );
}
