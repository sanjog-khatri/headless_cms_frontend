import { visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';
import { slugify } from './slugify';

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

/**
 * Assigns `id` attributes to rendered headings using the exact same
 * slugify + collision-suffix algorithm as the backend's
 * utils/tableOfContents.js (slug, then -2, -3... on repeat). We deliberately
 * don't use rehype-slug here — it's hard-wired to github-slugger, which
 * doesn't strip accents/punctuation the same way our backend does, so its
 * anchors would silently drift from the precomputed toc_json and break
 * every "jump to section" link.
 */
export function rehypeHeadingIds() {
  return (tree) => {
    const seenAnchors = new Map();

    visit(tree, 'element', (node) => {
      if (!HEADING_TAGS.has(node.tagName)) return;

      const text = toString(node);
      let anchor = slugify(text) || 'section';

      if (seenAnchors.has(anchor)) {
        const count = seenAnchors.get(anchor) + 1;
        seenAnchors.set(anchor, count);
        anchor = `${anchor}-${count}`;
      } else {
        seenAnchors.set(anchor, 1);
      }

      node.properties = node.properties || {};
      node.properties.id = anchor;
    });
  };
}
