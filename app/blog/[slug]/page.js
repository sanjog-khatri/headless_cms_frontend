import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

import { getAllPosts, getPostBySlug } from '../../../lib/api';
import { buildPostMetadata, buildArticleJsonLd } from '../../../lib/seo';
import { rehypeHeadingIds } from '../../../lib/rehype-heading-ids';
import { mdxComponents } from '../../../components/mdx-components';
import MetaStrip from '../../../components/MetaStrip';
import TagBadge from '../../../components/TagBadge';
import TableOfContents from '../../../components/TableOfContents';
import RelatedPosts from '../../../components/RelatedPosts';
import JsonLd from '../../../components/JsonLd';

export const dynamic = 'error'; // fully static: every post is prebuilt, none rendered on demand
export const dynamicParams = false; // 404 for any slug not in generateStaticParams

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return {};
  return buildPostMetadata(post);
}

export default async function PostPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHeadingIds],
      },
    },
  });

  const toc = Array.isArray(post.toc_json) ? post.toc_json : [];
  const tags = Array.isArray(post.tags) ? post.tags : [];

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <JsonLd data={buildArticleJsonLd(post)} />

      <article className="lg:grid lg:grid-cols-[1fr_15rem] lg:gap-12">
        <div className="max-w-2xl">
          <header className="mb-8">
            <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {post.title}
            </h1>
            <MetaStrip post={post} className="mt-4" />
            {tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <TagBadge key={tag.id} tag={tag} />
                ))}
              </div>
            ) : null}
          </header>

          <div className="prose prose-lg">{content}</div>

          <RelatedPosts posts={post.related} />
        </div>

        {toc.length > 0 ? (
          <aside className="mt-12 lg:mt-0">
            <div className="lg:sticky lg:top-24">
              <TableOfContents toc={toc} />
            </div>
          </aside>
        ) : null}
      </article>
    </div>
  );
}
