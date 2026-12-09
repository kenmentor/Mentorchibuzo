import PostEditor from "../PostEditor";

export const metadata = { title: { absolute: "New post: Mentor Chibuzo" } };

const NewPostPage = () => (
  <main className="px-5 pb-24 pt-32 md:px-10 md:pt-40">
    <div className="mx-auto w-full max-w-[860px]">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
        Admin
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">New post</h1>
      <div className="mt-6">
        <PostEditor />
      </div>
    </div>
  </main>
);

export default NewPostPage;
