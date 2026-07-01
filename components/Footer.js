import { SITE_NAME } from '../lib/seo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 py-8 font-mono text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {SITE_NAME}. Built with Next.js, statically exported.
        </p>
        <nav className="flex gap-4">
          <a href="/rss.xml" className="hover:text-accent-dark">
            rss.xml
          </a>
          <a href="/sitemap.xml" className="hover:text-accent-dark">
            sitemap.xml
          </a>
        </nav>
      </div>
    </footer>
  );
}
