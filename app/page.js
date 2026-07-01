import { getPosts } from '../lib/api';
import LoadMorePosts from '../components/LoadMorePosts';
import { SITE_NAME } from '../lib/seo';

// Fully static: this page is rendered once at build time, not per-request.
export const dynamic = 'error';

export default async function HomePage() {
  const { posts, nextCursor } = await getPosts({ limit: 10 });

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <header className="mb-10">
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">{SITE_NAME}</h1>
        <p className="mt-3 max-w-xl text-ink-soft">
          Engineering notes on building products and the content-SEO mechanics that help
          people actually find them.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="rounded-md border border-line bg-card px-5 py-8 text-center text-ink-soft">
          No posts published yet — once the CMS publishes something, it shows up here
          automatically.
        </p>
      ) : (
        <LoadMorePosts initialPosts={posts} initialCursor={nextCursor} />
      )}
    </div>
  );
}
