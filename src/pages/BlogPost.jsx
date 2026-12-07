import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { posts, getPost, formatDate } from "../data/posts";
import { useSeo } from "../hooks/useSeo";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  useSeo(
    post
      ? {
          title: `${post.title} — Mentor Chibuzo`,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          image: post.cover,
          date: post.date,
          tags: post.tags,
        }
      : {
          title: "Not found — Mentor Chibuzo",
          description: "That article doesn't exist.",
          path: "/blog",
        }
  );

  if (!post) {
    return (
      <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto w-full max-w-[680px]">
          <h1 className="text-3xl font-bold text-white">Not found</h1>
          <p className="mt-3 text-white-50">That article doesn't exist.</p>
          <Link
            to="/blog"
            className="mt-6 inline-block text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
          >
            ← All posts
          </Link>
        </div>
      </main>
    );
  }

  const idx = posts.findIndex((p) => p.slug === slug);
  const prev = posts[idx - 1];
  const next = posts[idx + 1];

  return (
    <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <article className="mx-auto w-full max-w-[680px]">
        <Link
          to="/blog"
          className="text-sm text-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          ← All posts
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

        <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <img
            src={post.cover}
            alt=""
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>

        <hr className="my-10 border-white/10" />

        <div className="blog-body">
          <ReactMarkdown
            components={{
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
                to={`/blog/${prev.slug}`}
                className="block text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="block font-mono text-xs text-white/40">
                  ← Newer
                </span>
                <span className="font-bold">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link
                to={`/blog/${next.slug}`}
                className="block text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="block font-mono text-xs text-white/40">
                  Older →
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

export default BlogPost;
