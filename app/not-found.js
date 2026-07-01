import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The post or page you&rsquo;re looking for was moved, renamed, or never published.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1 font-mono text-sm text-accent-dark underline-offset-4 hover:underline"
      >
        ← Back to all posts
      </Link>
    </div>
  );
}
