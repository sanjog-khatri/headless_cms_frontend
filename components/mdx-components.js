import Link from 'next/link';

/**
 * Heading anchors are assigned server-side by rehype-slug during MDX
 * compilation (see app/blog/[slug]/page.js), using the same slugify
 * algorithm as the backend's precomputed toc_json — so a TOC link always
 * scrolls to the right heading. Here we just add scroll-margin (so the
 * sticky header never covers a heading you've jumped to) and a hover
 * permalink for easy sharing of a specific section.
 */
function heading(Tag) {
  return function Heading({ id, children }) {
    return (
      <Tag id={id} className="anchor-offset group relative">
        {children}
        {id ? (
          <a
            href={`#${id}`}
            aria-label="Link to this section"
            className="ml-2 text-accent opacity-0 no-underline transition-opacity group-hover:opacity-100"
          >
            #
          </a>
        ) : null}
      </Tag>
    );
  };
}

/** Renders external links with rel="noopener" and a visual hint; internal links use next/link. */
function MdxLink({ href = '', children, ...rest }) {
  const isInternal = href.startsWith('/') || href.startsWith('#');
  if (isInternal) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export const mdxComponents = {
  h1: heading('h1'),
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  h5: heading('h5'),
  h6: heading('h6'),
  a: MdxLink,
};
