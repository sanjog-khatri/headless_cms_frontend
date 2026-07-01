/**
 * Mirrors backend/src/utils/slugify.js exactly. The backend precomputes
 * heading anchors into toc_json using this exact algorithm; rehype-slug
 * (which assigns the actual `id` attributes when we render the MDX) is
 * configured to use this same function, so a TOC link always lands on the
 * right heading.
 */
export function slugify(input) {
  return String(input)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
