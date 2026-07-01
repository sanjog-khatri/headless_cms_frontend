/**
 * Renders a <script type="application/ld+json"> tag from a plain object.
 * Used for the Article/BlogPosting schema search engines read to power
 * rich results (byline, published date, etc. in search listings).
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
