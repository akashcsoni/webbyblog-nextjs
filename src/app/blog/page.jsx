import Link from "next/link";
import BlogFilters from "@/components/blog/BlogFilters";
import PostCard from "@/components/blog/PostCard";
import { filterPosts, getCategories, getPosts } from "@/lib/webbyblog";

export const metadata = {
  title: "Blog",
  description: "Browse articles, filter by category, and search the archive.",
};

export default async function BlogPage({ searchParams }) {
  const sp = await searchParams;
  const category = typeof sp?.category === "string" ? sp.category : "";
  const q = typeof sp?.q === "string" ? sp.q : "";
  const pageFromQuery = Number(typeof sp?.page === "string" ? sp.page : "1");
  const safePageFromQuery = Number.isFinite(pageFromQuery) && pageFromQuery > 0 ? Math.floor(pageFromQuery) : 1;
  const pageSize = 9;

  const [allPosts, categories] = await Promise.all([getPosts(), getCategories()]);
  const filteredPosts = filterPosts(allPosts, { categorySlug: category || undefined, query: q });
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const currentPage = Math.min(safePageFromQuery, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const posts = filteredPosts.slice(pageStart, pageStart + pageSize);

  const buildPageHref = (nextPage) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (q) params.set("q", q);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  return (
    <div className="mx-auto container px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">Blog</h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            {allPosts.length} articles in the library. Refine with category and search—shareable URLs preserve your filters.
          </p>
        </header>

        <div className="mt-8">
          <BlogFilters
            key={`${category}-${q}`}
            categories={categories}
            initialCategory={category}
            initialQuery={q}
          />
        </div>

        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400" role="status">
          Showing <span className="font-semibold text-zinc-800 dark:text-zinc-200">{filteredPosts.length}</span> result
          {filteredPosts.length === 1 ? "" : "s"}
          {category ? (
            <>
              {" "}
              in <span className="font-medium text-zinc-700 dark:text-zinc-300">{category}</span>
            </>
          ) : null}
          {q ? (
            <>
              {" "}
              for “<span className="font-medium text-zinc-700 dark:text-zinc-300">{q}</span>”
            </>
          ) : null}
        </p>

        {filteredPosts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
            <p className="text-lg font-medium text-zinc-800 dark:text-zinc-200">No posts match your filters.</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Try another category or clear the search query.</p>
          </div>
        ) : (
          <ul className="mt-10 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        )}
        {totalPages > 1 ? (
          <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Blog pagination">
            <Link
              href={buildPageHref(Math.max(1, currentPage - 1))}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                currentPage === 1
                  ? "pointer-events-none border-zinc-200 text-zinc-400 dark:border-zinc-700 dark:text-zinc-600"
                  : "border-zinc-300 text-zinc-700 hover:border-teal-400 hover:text-teal-700 dark:border-zinc-600 dark:text-zinc-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
              }`}
            >
              Previous
            </Link>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={buildPageHref(p)}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  p === currentPage
                    ? "border-teal-500 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-zinc-950"
                    : "border-zinc-300 text-zinc-700 hover:border-teal-400 hover:text-teal-700 dark:border-zinc-600 dark:text-zinc-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
                }`}
              >
                {p}
              </Link>
            ))}
            <Link
              href={buildPageHref(Math.min(totalPages, currentPage + 1))}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                currentPage === totalPages
                  ? "pointer-events-none border-zinc-200 text-zinc-400 dark:border-zinc-700 dark:text-zinc-600"
                  : "border-zinc-300 text-zinc-700 hover:border-teal-400 hover:text-teal-700 dark:border-zinc-600 dark:text-zinc-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
              }`}
            >
              Next
            </Link>
          </nav>
        ) : null}
      </div>
  );
}
