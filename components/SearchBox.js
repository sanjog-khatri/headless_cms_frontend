'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function SearchBox() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const qs = new URLSearchParams({ search: query.trim(), limit: '6' });
        const res = await fetch(`${API_URL}/api/posts?${qs.toString()}`);
        const data = await res.json();
        setResults(Array.isArray(data.posts) ? data.posts : []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-full max-w-xs">
      <label htmlFor="site-search" className="sr-only">
        Search posts
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setOpen(true)}
        placeholder="Search posts…"
        className="w-full rounded-md border border-line bg-card px-3 py-1.5 font-body text-sm text-ink placeholder:text-ink-faint focus:border-accent"
      />

      {open && query.trim() ? (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-96 overflow-y-auto rounded-md border border-line bg-card shadow-lg">
          {loading ? (
            <p className="px-4 py-3 font-mono text-xs uppercase tracking-wide text-ink-faint">
              Searching…
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-ink-soft">
              No posts match &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <ul>
              {results.map((post) => (
                <li key={post.id} className="border-b border-line last:border-0">
                  <Link
                    href={`/blog/${post.slug}/`}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 hover:bg-paper"
                  >
                    <span className="block font-display text-sm font-medium text-ink">
                      {post.title}
                    </span>
                    {post.excerpt ? (
                      <span className="mt-1 block truncate text-xs text-ink-soft">
                        {post.excerpt}
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
