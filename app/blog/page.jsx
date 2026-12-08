import BlogList from "../../components/blog/BlogList";
import { getAllPosts } from "../../lib/posts";

export const metadata = {
  title: "Blog — Mentor Chibuzo",
  description:
    "Notes on shipping AI, hardware, and frontend work — by Mentor Chibuzo.",
  openGraph: {
    title: "Blog — Mentor Chibuzo",
    description: "Notes on shipping AI, hardware, and frontend work.",
    type: "website",
  },
};

const BlogPage = async () => {
  const posts = await getAllPosts();
  return <BlogList posts={posts} />;
};

export default BlogPage;
