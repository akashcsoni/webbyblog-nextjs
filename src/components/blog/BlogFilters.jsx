"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

export default function BlogFilters({ categories, initialCategory = "", initialQuery = "" }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const apply = useCallback(() => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/blog?${qs}` : "/blog");
    });
  }, [category, query, router]);

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label htmlFor="blog-search" className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Search
          </label>
          <input
            id="blog-search"
            type="search"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && apply()}
            placeholder="Titles, excerpts, tags…"
            className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-teal-500/0 transition placeholder:text-zinc-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-teal-500"
            autoComplete="off"
          />
        </div>
        <div className="w-full lg:max-w-xs">
          <label htmlFor="blog-category" className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Category
          </label>
          <div className="relative mt-1.5">
            <select
              id="blog-category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 pr-11 text-sm font-medium text-zinc-900 outline-none ring-teal-500/0 transition hover:border-zinc-300 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-500 dark:focus:border-teal-500"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-500 dark:text-zinc-400">
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M6 8l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
        <div className="flex gap-2 lg:shrink-0">
          <button
            type="button"
            onClick={apply}
            disabled={isPending}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-teal-500 hover:to-cyan-500 disabled:opacity-60 lg:flex-none"
          >
            {isPending ? "…" : "Apply"}
          </button>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("");
              startTransition(() => router.push("/blog"));
            }}
            className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
