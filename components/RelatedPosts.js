import Link from 'next/link';
import { formatDate } from '../lib/format';

export default function RelatedPosts({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-10">
      <h2
        id="related-heading"
        className="font-mono text-xs uppercase tracking-widest text-ink-faint"
      >
        Related posts
      </h2>
      <ul className="mt-5 grid gap-6 sm:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}/`} className="group block">
              <h3 className="font-display text-base font-medium leading-snug text-ink group-hover:text-accent-dark">
                {post.title}
              </h3>
              {post.published_at ? (
                <p className="mt-1 font-mono text-xs text-ink-faint">
                  {formatDate(post.published_at)}
                </p>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
