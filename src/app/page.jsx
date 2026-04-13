import Link from "next/link";
import FeaturedPosts from "@/components/blog/FeaturedPosts";
import { filterPosts, getCategories, getPosts } from "@/lib/webbyblog";

export default async function Home({ searchParams }) {
  const sp = await searchParams;
  const category = typeof sp?.category === "string" ? sp.category : "";
  const pageFromQuery = Number(typeof sp?.page === "string" ? sp.page : "1");
  const safePageFromQuery = Number.isFinite(pageFromQuery) && pageFromQuery > 0 ? Math.floor(pageFromQuery) : 1;
  const pageSize = 6;
  const [allPosts, categories] = await Promise.all([getPosts(), getCategories()]);
  const filteredPosts = filterPosts(allPosts, { categorySlug: category || undefined });
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const currentPage = Math.min(safePageFromQuery, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const featured = filteredPosts.slice(pageStart, pageStart + pageSize);

  const buildPageHref = (nextPage) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `/?${qs}` : "/";
  };

  return (
    <>
      <section className="relative overflow-hidden border-y border-zinc-200/80 bg-gradient-to-br from-white via-zinc-50 to-teal-50/50 dark:border-zinc-800 dark:from-zinc-950 dark:via-zinc-950 dark:to-teal-950/20">
        <div className="mx-auto container px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="relative rounded-3xl border border-zinc-200/80 bg-white/60 px-6 py-12 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl dark:bg-cyan-600/10"
              aria-hidden
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/70 bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-teal-700 dark:border-teal-900/50 dark:bg-teal-950/40 dark:text-teal-300">
                  Next.js x WebbyBlog
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                  Production UI
                </p>

                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
                  Build and scale a modern blog that feels truly editorial.
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                  A polished publishing experience powered by{" "}
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">@webbycrown/webbyblog</span> with
                  category discovery, smart search, SEO-ready pages, and reusable components.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-teal-500 hover:to-cyan-500"
                  >
                    Explore all articles
                  </Link>
                  <Link
                    href="/blog?q=tutorial"
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:border-teal-400 hover:text-teal-800 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-teal-500"
                  >
                    Search tutorials
                  </Link>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  <li className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-900">
                    SEO optimized pages
                  </li>
                  <li className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-900">
                    Category filtering
                  </li>
                  <li className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-900">
                    Lightning-fast Next.js
                  </li>
                </ul>
              </div>

              <aside className="lg:col-span-5">
                <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Publishing at a glance</p>
                  <dl className="mt-5 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/60">
                      <dt className="text-xs uppercase tracking-wide text-zinc-500">Total Posts</dt>
                      <dd className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-100">{filteredPosts.length}</dd>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/60">
                      <dt className="text-xs uppercase tracking-wide text-zinc-500">Categories</dt>
                      <dd className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-100">{categories.length}</dd>
                    </div>
                    <div className="col-span-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 p-4 text-white">
                      <dt className="text-xs uppercase tracking-wide text-white/80">Featured Today</dt>
                      <dd className="mt-1 line-clamp-2 text-base font-semibold">{featured[0]?.title || "Fresh stories live now"}</dd>
                    </div>
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto container px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section className="mt-14" aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Browse by topic
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div>
              <Link
                href="/"
                scroll={false}
                className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium transition ${
                  !category
                    ? "border-teal-500 bg-teal-600 text-white shadow-sm hover:bg-teal-500 dark:border-teal-400 dark:bg-teal-500 dark:text-zinc-950"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-teal-300 hover:text-teal-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-teal-600 dark:hover:text-teal-300"
                }`}
              >
                All
              </Link>
            </div>
            {categories.map((c) => (
              <div key={c.slug}>
                <Link
                  href={`/?category=${encodeURIComponent(c.slug)}`}
                  scroll={false}
                  className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium transition ${category === c.slug
                      ? "border-teal-500 bg-teal-600 text-white shadow-sm hover:bg-teal-500 dark:border-teal-400 dark:bg-teal-500 dark:text-zinc-950"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-teal-300 hover:text-teal-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-teal-600 dark:hover:text-teal-300"
                    }`}
                >
                  {c.name}
                </Link>
              </div>
            ))}
            {category ? (
              <div className="ml-auto flex justify-end">
                <Link
                  href="/"
                  scroll={false}
                  className="flex items-center justify-center whitespace-nowrap rounded-full border border-teal-300 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700 transition hover:border-teal-500 hover:bg-teal-100 dark:border-teal-700 dark:bg-zinc-900 dark:text-teal-300 dark:hover:border-teal-500 dark:hover:bg-zinc-800"
                >
                  Clear filter
                </Link>
              </div>

            ) : null}
          </div>

        </section>

        <div className="mt-16">
          <FeaturedPosts
            posts={featured}
            title={category ? `Posts in ${category}` : "All blog posts"}
            description={
              category
                ? "Filtered results in the same clean, responsive grid layout."
                : "Explore the complete library in a clean responsive grid."
            }
          />
        </div>

        {totalPages > 1 ? (
          <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
            <Link
              href={buildPageHref(Math.max(1, currentPage - 1))}
              scroll={false}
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
                scroll={false}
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
              scroll={false}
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

        <section className="mt-20 rounded-3xl border border-zinc-200 bg-zinc-900 px-8 py-12 text-center dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-2xl font-bold tracking-tight text-white">Own the full stack</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
            Enable the plugin in Strapi, seed demo content, and point this frontend at your API. Same UI, real CMS workflows.
          </p>
          <a
            href="https://github.com/webbycrown/webbyblog"
            className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            WebbyBlog on GitHub
          </a>
        </section>
      </div>
    </>
  );
}
