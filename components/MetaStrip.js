import { formatDate, toDateTimeAttr } from '../lib/format';

/**
 * The one signature element of this design: every post's computed SEO
 * metadata (reading time, publish date, tag count) rendered as a plain,
 * monospace status readout — like a build log, not a decoration. It exists
 * because this CMS's whole pitch is that this metadata is computed
 * automatically; surfacing it as a visible design element makes that
 * concrete instead of hiding it behind the scenes.
 */
export default function MetaStrip({ post, className = '' }) {
  const tagCount = Array.isArray(post.tags) ? post.tags.length : 0;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wide text-ink-faint ${className}`}
    >
      {post.reading_time_minutes ? <span>{post.reading_time_minutes} min read</span> : null}
      {post.published_at ? (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={toDateTimeAttr(post.published_at)}>
            {formatDate(post.published_at)}
          </time>
        </>
      ) : null}
      {tagCount > 0 ? (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {tagCount} tag{tagCount > 1 ? 's' : ''}
          </span>
        </>
      ) : null}
    </div>
  );
}
