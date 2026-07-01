/**
 * Thin API client for the headless CMS backend.
 *
 * Server-side (build time): uses node:http/https directly so Next.js's
 * patched fetch never intercepts the call. This is important because
 * Next.js 14 with output:'export' has quirks with cache:'no-store' that
 * cause fetch to fail on localhost during static generation.
 *
 * Client-side (browser): uses window.fetch for the load-more and search
 * features, which run after hydration and are never involved in static export.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

/* ---- server-side HTTP helper (node:http / node:https) ---- */

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const mod = parsed.protocol === 'https:' ? require('https') : require('http');
    const options = {
      hostname: parsed.hostname,
      port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
      path: parsed.pathname + parsed.search,
      method: 'GET',
      headers: { Accept: 'application/json' },
    };
    const req = mod.request(options, (res) => {
      let raw = '';
      res.on('data', (chunk) => { raw += chunk; });
      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        try { resolve(JSON.parse(raw)); }
        catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.setTimeout(8000, () => { req.destroy(new Error('timeout')); });
    req.end();
  });
}

/* ---- universal helper ---- */

async function apiFetch(path, fallback) {
  const url = `${API_URL}${path}`;
  try {
    // On the server (build time), use node:http to bypass Next.js's patched fetch.
    if (typeof window === 'undefined') {
      return await httpGet(url);
    }
    // In the browser, use plain fetch.
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      console.warn(`[api] ${path} -> HTTP ${res.status}`);
      return fallback;
    }
    return await res.json();
  } catch (err) {
    console.warn(`[api] ${path} -> ${err.message}`);
    return fallback;
  }
}

/**
 * Fetches one page of the published post feed.
 */
export async function getPosts({ cursor, limit = 10, tag, search } = {}) {
  const qs = new URLSearchParams();
  if (cursor) qs.set('cursor', cursor);
  if (limit)  qs.set('limit', String(limit));
  if (tag)    qs.set('tag', tag);
  if (search) qs.set('search', search);
  const data = await apiFetch(`/api/posts?${qs.toString()}`, { posts: [], nextCursor: null });
  return data || { posts: [], nextCursor: null };
}

/** Fetches every published post across all cursor pages — used at build time for sitemap. */
export async function getAllPosts() {
  const all = [];
  let cursor = null;
  while (true) {
    const { posts, nextCursor } = await getPosts({ cursor, limit: 50 });
    all.push(...posts);
    if (!nextCursor || posts.length === 0) break;
    cursor = nextCursor;
  }
  return all;
}

/** Fetches a single post by slug — includes tags, toc_json, and related. */
export async function getPostBySlug(slug) {
  return apiFetch(`/api/posts/${encodeURIComponent(slug)}`, null);
}

/** Fetches every tag with its published-post count. */
export async function getTags() {
  const data = await apiFetch('/api/tags', []);
  return data || [];
}

export { API_URL };
