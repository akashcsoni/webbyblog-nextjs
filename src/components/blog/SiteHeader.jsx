import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto container grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-sm"
            aria-hidden
          >
            W
          </span>
          <span className="hidden sm:inline">Webby Journal</span>
        </Link>

        <nav
          className="mx-auto hidden items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400 md:flex"
          aria-label="Main"
        >
          <Link
            href="/"
            className="rounded-lg px-3 py-2 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="rounded-lg px-3 py-2 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Blog
          </Link>
          <form action="/blog" method="get" className="ml-2 hidden sm:block">
            <label htmlFor="header-search" className="sr-only">
              Search posts
            </label>
            <div className="relative">
              <svg
                aria-hidden
                viewBox="0 0 20 20"
                fill="none"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              >
                <path
                  d="M9 14a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm4.5-1.5L17 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                id="header-search"
                name="q"
                type="search"
                placeholder="Search posts..."
                className="w-44 rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-sm text-zinc-800 shadow-sm outline-none transition focus:w-56 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-teal-500 dark:focus:bg-zinc-950 dark:focus:ring-teal-900"
              />
            </div>
          </form>
        </nav>

        <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
          <a
            href="https://github.com/webbycrown/webbyblog"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
              <path d="M12 2a10 10 0 0 0-3.162 19.49c.5.09.683-.216.683-.48 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.34-3.369-1.34-.455-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.005.07 1.533 1.03 1.533 1.03.893 1.53 2.343 1.088 2.914.832.09-.647.35-1.088.636-1.338-2.22-.252-4.555-1.11-4.555-4.943 0-1.092.39-1.984 1.03-2.683-.103-.252-.447-1.269.098-2.646 0 0 .84-.269 2.75 1.025A9.583 9.583 0 0 1 12 6.844a9.58 9.58 0 0 1 2.505.337c1.91-1.294 2.75-1.025 2.75-1.025.545 1.377.201 2.394.098 2.646.64.699 1.03 1.59 1.03 2.683 0 3.842-2.339 4.688-4.566 4.935.36.31.68.92.68 1.854 0 1.338-.012 2.418-.012 2.747 0 .267.18.574.688.477A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
          <a
            href="https://www.npmjs.com/package/@webbycrown/webbyblog"
            target="_blank"
            rel="noreferrer"
            aria-label="npm"
            className="rounded-lg p-2 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
              <path d="M2 8h20v8h-10v-4h-2v4H2V8Zm2 2v4h2v-2h2v2h2v-4H4Zm10 0v4h2v-2h2v2h2v-4h-6Z" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@WebbyCrownSolutions"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="rounded-lg p-2 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
              <path d="M21.582 7.186a2.943 2.943 0 0 0-2.07-2.083C17.673 4.6 12 4.6 12 4.6s-5.673 0-7.512.503a2.943 2.943 0 0 0-2.07 2.083A30.69 30.69 0 0 0 2 12a30.69 30.69 0 0 0 .418 4.814 2.943 2.943 0 0 0 2.07 2.083C6.327 19.4 12 19.4 12 19.4s5.673 0 7.512-.503a2.943 2.943 0 0 0 2.07-2.083A30.69 30.69 0 0 0 22 12a30.69 30.69 0 0 0-.418-4.814ZM10 15.5v-7l6 3.5-6 3.5Z" />
            </svg>
          </a>
          <a
            href="https://www.webbycrown.com/guides/webbyblog-plugin"
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition hover:border-teal-300 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-teal-600"
          >
            <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 fill-none stroke-current">
              <path
                d="M5.5 3.5h6l3 3v10H5.5v-13Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M11.5 3.5v3h3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Documentation
            <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 fill-none stroke-current">
              <path
                d="M7 13 13 7M8 7h5v5"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
