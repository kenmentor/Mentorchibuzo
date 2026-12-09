import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "../../../components/CodeBlock";
import { getAllSlugs, getPostBySlug, formatDate } from "../../../lib/posts";

export const dynamicParams = true;

export const generateStaticParams = async () => {
  try {
    const slugs = await getAllSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
};

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not found: Mentor Chibuzo" };
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: `${post.title}: Mentor Chibuzo` },
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url,
      publishedTime: post.date,
      authors: ["Mentor Chibuzo"],
      tags: post.tags,
      images: post.cover ? [`${site}${post.cover}`] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.cover ? [`${site}${post.cover}`] : [],
    },
  };
};

const BlogPostPage = async ({ params }) => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const { getAllPosts } = await import("../../../lib/posts");
  const posts = await getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  const prev = posts[idx - 1];
  const next = posts[idx + 1];

  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: "Mentor Chibuzo", url: site },
    ...(post.cover
      ? { image: [`${site}${post.cover}`] }
      : {}),
  };

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto w-full max-w-[680px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          All posts
        </Link>

        <header>
          <p className="mt-8 font-mono text-xs text-white/40">
            <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
            {post.readMinutes} min read · {post.tags.join(" · ")}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 leading-relaxed text-white-50 md:text-lg">
            {post.excerpt}
          </p>
        </header>

        {post.cover && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <img
              src={post.cover}
              alt={post.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>
        )}

        <hr className="my-10 border-white/10" />

        <div className="blog-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              pre: ({ children }) => <>{children}</>,
              code({ className, children }) {
                const match = /language-(\w+)/.exec(className || "");
                if (!match) return <code className={className}>{children}</code>;
                return <CodeBlock lang={match[1]} code={String(children)} />;
              },
              table: ({ children }) => (
                <div className="my-6 overflow-x-auto rounded-xl border border-black-50">
                  <table className="w-full min-w-[520px] border-collapse text-sm md:text-base">
                    {children}
                  </table>
                </div>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <hr className="my-10 border-white/10" />

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
          <div>
            {prev && (
              <Link
                href={`/blog/${prev.slug}`}
                className="block text-white hover:underline"
              >
                <span className="flex items-center gap-1.5 font-mono text-xs text-white/40">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                  </svg>
                  Newer
                </span>
                <span className="font-bold">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="block text-white hover:underline"
              >
                <span className="flex items-center gap-1.5 font-mono text-xs text-white/40 sm:justify-end">
                  Older
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
                <span className="font-bold">{next.title}</span>
              </Link>
            )}
          </div>
        </div>
      </article>
    </main>
  );
};

export default BlogPostPage;
