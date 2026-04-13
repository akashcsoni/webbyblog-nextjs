import PostCard from "./PostCard";

export default function FeaturedPosts({ posts, title = "All blog posts", description = "Explore the complete library in a clean responsive grid." }) {
  if (!posts?.length) return null;

  return (
    <section className="space-y-6" aria-labelledby="featured-heading">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="featured-heading"
            className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {title}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {posts.length} article{posts.length === 1 ? "" : "s"}
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
