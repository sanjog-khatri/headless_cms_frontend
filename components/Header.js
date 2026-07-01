import Link from 'next/link';
import SearchBox from './SearchBox';
import { SITE_NAME } from '../lib/seo';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg font-bold text-ink">{SITE_NAME}</span>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
            /blog
          </span>
        </Link>

        <SearchBox />
      </div>
    </header>
  );
}
