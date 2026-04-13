import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto container px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Webby Journal
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Editorial-quality articles powered by{" "}
              <a
                href="https://www.npmjs.com/package/@webbycrown/webbyblog"
                className="font-medium text-teal-600 underline-offset-2 hover:underline dark:text-teal-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                @webbycrown/webbyblog
              </a>{" "}
              on Strapi and Next.js.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm">
            <div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">Explore</p>
              <ul className="mt-3 space-y-2 text-zinc-600 dark:text-zinc-400">
                <li>
                  <Link href="/" className="hover:text-teal-600 dark:hover:text-teal-400">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-teal-600 dark:hover:text-teal-400">
                    All posts
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/webbycrown/webbyblog#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-teal-600 dark:hover:text-teal-400"
                  >
                  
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
                </li>
              </ul>
            </div>
           
            <div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">Follow</p>
              <ul className="mt-3 space-y-2 text-zinc-600 dark:text-zinc-400">
                <li>
                  <a
                    href="https://github.com/webbycrown/webbyblog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-teal-600 dark:hover:text-teal-400"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
                      <path d="M12 2a10 10 0 0 0-3.162 19.49c.5.09.683-.216.683-.48 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.34-3.369-1.34-.455-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.005.07 1.533 1.03 1.533 1.03.893 1.53 2.343 1.088 2.914.832.09-.647.35-1.088.636-1.338-2.22-.252-4.555-1.11-4.555-4.943 0-1.092.39-1.984 1.03-2.683-.103-.252-.447-1.269.098-2.646 0 0 .84-.269 2.75 1.025A9.583 9.583 0 0 1 12 6.844a9.58 9.58 0 0 1 2.505.337c1.91-1.294 2.75-1.025 2.75-1.025.545 1.377.201 2.394.098 2.646.64.699 1.03 1.59 1.03 2.683 0 3.842-2.339 4.688-4.566 4.935.36.31.68.92.68 1.854 0 1.338-.012 2.418-.012 2.747 0 .267.18.574.688.477A10 10 0 0 0 12 2Z" />
                    </svg>
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.npmjs.com/package/@webbycrown/webbyblog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-teal-600 dark:hover:text-teal-400"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
                      <path d="M2 8h20v8h-10v-4h-2v4H2V8Zm2 2v4h2v-2h2v2h2v-4H4Zm10 0v4h2v-2h2v2h2v-4h-6Z" />
                    </svg>
                    npm
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@WebbyCrownSolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-teal-600 dark:hover:text-teal-400"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
                      <path d="M21.582 7.186a2.943 2.943 0 0 0-2.07-2.083C17.673 4.6 12 4.6 12 4.6s-5.673 0-7.512.503a2.943 2.943 0 0 0-2.07 2.083A30.69 30.69 0 0 0 2 12a30.69 30.69 0 0 0 .418 4.814 2.943 2.943 0 0 0 2.07 2.083C6.327 19.4 12 19.4 12 19.4s5.673 0 7.512-.503a2.943 2.943 0 0 0 2.07-2.083A30.69 30.69 0 0 0 22 12a30.69 30.69 0 0 0-.418-4.814ZM10 15.5v-7l6 3.5-6 3.5Z" />
                    </svg>
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-zinc-200 pt-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
          © {new Date().getFullYear()} Webby Journal. Built for demonstration.
        </p>
      </div>
    </footer>
  );
}
