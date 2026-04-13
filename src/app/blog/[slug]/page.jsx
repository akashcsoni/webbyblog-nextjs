import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlockRenderer from "@/components/blog/BlockRenderer";
import PostCard from "@/components/blog/PostCard";
import { getPosts, getPostBySlug } from "@/lib/webbyblog";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function strapiOrigin() {
  const raw = process.env.NEXT_PUBLIC_STRAPI_URL?.trim();
  return raw ? raw.replace(/\/$/, "") : "";
}

function RichTextFallback({ text }) {
  if (!text) return null;
  const chunks = String(text)
    .split(/\n\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <div className="space-y-4">
      {chunks.map((para, i) => (
        <p key={i} className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
          {para}
        </p>
      ))}
    </div>
  );
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug })).filter((entry) => Boolean(entry.slug));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt || undefined;
  const ogImage = post.featured_image?.url;

  return {
    title,
    description,
    keywords: post.meta_keywords
      ? String(post.meta_keywords)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt || undefined,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const all = await getPosts();
  const related = all.filter((p) => p.slug !== post.slug && p.category?.slug === post.category?.slug).slice(0, 3);
  const fallbackRelated = related.length ? related : all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const origin = strapiOrigin();
  const featuredImageUrl = post.featured_image?.url;
  const isExternalFeaturedImage = typeof featuredImageUrl === "string" && /^https?:\/\//.test(featuredImageUrl);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description || post.excerpt,
    datePublished: post.publishedAt,
    image: post.featured_image?.url,
    keywords: post.meta_keywords,
    author: { "@type": "Organization", name: "Webby Journal" },
  };

  return (
    <>
      <article>
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

          <nav className="text-sm text-zinc-500 dark:text-zinc-400">
            <Link href="/" className="hover:text-teal-600 dark:hover:text-teal-400">
              Home
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <Link href="/blog" className="hover:text-teal-600 dark:hover:text-teal-400">
              Blog
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-zinc-800 dark:text-zinc-200">{post.title}</span>
          </nav>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              {post.category ? (
                <Link
                  href={`/blog?category=${encodeURIComponent(post.category.slug)}`}
                  className="rounded-full bg-teal-50 px-2 py-0.5 transition hover:bg-teal-100 dark:bg-teal-950/50 dark:hover:bg-teal-900/40"
                >
                  {post.category.name}
                </Link>
              ) : null}
              <time dateTime={post.publishedAt || undefined}>{formatDate(post.publishedAt)}</time>
              {post.views ? <span className="text-zinc-400 dark:text-zinc-500">{post.views.toLocaleString()} views</span> : null}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
            ) : null}
          </header>

          {featuredImageUrl ? (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <Image
                src={featuredImageUrl}
                alt={post.title ? `${post.title} featured image` : "Featured image"}
                fill
                priority
                unoptimized={isExternalFeaturedImage}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>
          ) : null}

          <div className="prose-article mt-12">
            {post.blocks?.length ? (
              <BlockRenderer blocks={post.blocks} strapiOrigin={origin} />
            ) : (
              <RichTextFallback text={post.content} />
            )}
          </div>

          {(post.tags || []).length > 0 ? (
            <footer className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Tags</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t.slug || t.name}>
                    <Link
                      href={`/blog?q=${encodeURIComponent(t.name)}`}
                      className="rounded-lg bg-zinc-100 px-3 py-1 text-sm text-zinc-700 transition hover:bg-teal-100 hover:text-teal-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-teal-950/50 dark:hover:text-teal-200"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </footer>
          ) : null}
        </div>
      </article>

      {fallbackRelated.length > 0 ? (
        <section className="border-t border-zinc-200 bg-zinc-50 py-14 dark:border-zinc-800 dark:bg-zinc-950/50">
          <div className="mx-auto container px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Continue reading</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackRelated.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
