import Link from 'next/link';

export default function TagBadge({ tag }) {
  return (
    <Link
      href={`/tag/${tag.slug}/`}
      className="inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-xs text-ink-soft transition-colors hover:border-accent hover:text-accent-dark"
    >
      #{tag.name}
    </Link>
  );
}
