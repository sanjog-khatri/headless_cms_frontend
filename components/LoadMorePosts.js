'use client';

import { useState } from 'react';
import PostCard from './PostCard';
import { getPosts } from '../lib/api';

/**
 * The first page of posts is rendered statically by the server component
 * that uses this (so it's there instantly, with zero JS, for crawlers and
 * first paint). This component only takes over for page 2 onward, fetching
 * directly from the backend's cursor-paginated feed.
 */
export default function LoadMorePosts({ initialPosts, initialCursor, tag }) {
  const [posts, setPosts] = useState(initialPosts);
  const [cursor, setCursor] = useState(initialCursor);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function loadMore() {
    setLoading(true);
    setError(false);
    try {
      const data = await getPosts({ cursor, tag, limit: 10 });
      setPosts((prev) => [...prev, ...data.posts]);
      setCursor(data.nextCursor);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {cursor ? (
        <div className="pt-8 text-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="rounded-md border border-line px-5 py-2 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:border-accent hover:text-accent-dark disabled:opacity-50"
          >
            {loading ? 'Loading…' : 'Load more posts'}
          </button>
          {error ? (
            <p className="mt-2 text-xs text-ink-faint">
              Couldn&rsquo;t reach the backend. Try again.
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
