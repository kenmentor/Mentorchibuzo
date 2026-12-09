import BlogList from "../../components/blog/BlogList";
import { getAllPosts } from "../../lib/posts";

export const metadata = {
  title: { absolute: "Blog: Mentor Chibuzo" },
  description:
    "Notes on shipping AI, hardware, and frontend work, by Mentor Chibuzo.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog: Mentor Chibuzo",
    description: "Notes on shipping AI, hardware, and frontend work.",
    url: "/blog",
    type: "website",
    images: ["/images/stefie.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog: Mentor Chibuzo",
    description: "Notes on shipping AI, hardware, and frontend work.",
    images: ["/images/stefie.png"],
  },
};

const BlogPage = async () => {
  const posts = await getAllPosts();
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Mentor Chibuzo Blog",
    url: `${site}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `${site}/blog/${p.slug}`,
      ...(p.date ? { datePublished: p.date } : {}),
      author: { "@type": "Person", name: "Mentor Chibuzo" },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogList posts={posts} />
    </>
  );
};

export default BlogPage;
