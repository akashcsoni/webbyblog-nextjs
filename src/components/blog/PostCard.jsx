import Image from "next/image";
import Link from "next/link";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function PostCard({ post, featured = false }) {
  const href = `/blog/${post.slug}`;
  const img = post.featured_image?.url;
  const isExternalImage = typeof img === "string" && /^https?:\/\//.test(img);

  return (
    <article
      className={`group flex flex-col h-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition hover:border-teal-200/80 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-teal-800/60 ${
        featured ? "md:flex-row md:items-stretch" : ""
      }`}
    >
      <Link
        href={href}
        className={
          featured
            ? "relative aspect-[16/10] w-full shrink-0 md:aspect-auto md:w-[46%]"
            : "relative aspect-[16/10] w-full overflow-hidden"
        }
      >
        {img ? (
          <Image
            src={img}
            alt={post.title ? `${post.title} cover` : "Article cover image"}
            fill
            unoptimized={isExternalImage}
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
            sizes={featured ? "(max-width: 768px) 100vw, 46vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800" />
        )}
        <span className="sr-only">{post.title}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal-600 dark:text-teal-400">
          {post.category?.name ? (
            <span className="rounded-full bg-teal-50 px-2 py-0.5 dark:bg-teal-950/50">
              {post.category.name}
            </span>
          ) : null}
          <time dateTime={post.publishedAt || undefined}>{formatDate(post.publishedAt)}</time>
        </div>
        <h2
          className={`font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 ${
            featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          }`}
        >
          <Link href={href} className="hover:text-teal-700 dark:hover:text-teal-300">
            {post.title}
          </Link>
        </h2>
        {post.excerpt ? (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {post.excerpt}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {(post.tags || []).slice(0, 3).map((t) => (
            <span
              key={t.slug || t.name}
              className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {t.name}
            </span>
          ))}
        </div>
        <Link
          href={href}
          className="mt-4 inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
        >
          Read article
          <span className="ml-1 transition group-hover:translate-x-0.5" aria-hidden>
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
