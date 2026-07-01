import Link from 'next/link';
import MetaStrip from './MetaStrip';

export default function PostCard({ post }) {
  return (
    <article className="group border-b border-line py-8 first:pt-0">
      <Link href={`/blog/${post.slug}/`} className="block">
        <h2 className="font-display text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-accent-dark sm:text-[1.65rem]">
          {post.title}
        </h2>
      </Link>

      <MetaStrip post={post} className="mt-3" />

      {post.excerpt ? (
        <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>
      ) : null}

      <Link
        href={`/blog/${post.slug}/`}
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent-dark underline-offset-4 hover:underline"
      >
        Read post <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
