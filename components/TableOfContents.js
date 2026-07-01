'use client';

import { useEffect, useState } from 'react';

/**
 * Renders the post's precomputed table of contents (toc_json from the
 * backend — see backend/src/utils/tableOfContents.js). Anchors already
 * match the `id` attributes rehype-slug assigns to the rendered MDX
 * headings (both sides use the same slugify algorithm).
 */
export default function TableOfContents({ toc }) {
  const [activeAnchor, setActiveAnchor] = useState(null);

  useEffect(() => {
    if (!toc || toc.length === 0) return;

    const headingEls = toc
      .map((item) => document.getElementById(item.anchor))
      .filter(Boolean);

    if (headingEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      { rootMargin: '-100px 0px -70% 0px' }
    );

    headingEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  if (!toc || toc.length === 0) return null;

  const minLevel = Math.min(...toc.map((item) => item.level));

  return (
    <nav aria-label="Table of contents" className="text-sm">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
        On this page
      </p>
      <ul className="space-y-2 border-l border-line">
        {toc.map((item) => (
          <li
            key={item.anchor}
            style={{ paddingLeft: `${(item.level - minLevel) * 0.75 + 0.75}rem` }}
          >
            <a
              href={`#${item.anchor}`}
              className={`-ml-px block border-l-2 pl-3 transition-colors ${
                activeAnchor === item.anchor
                  ? 'border-accent font-medium text-accent-dark'
                  : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
