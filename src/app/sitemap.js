import { getAllSlugsFromDemo, getPosts, isDemoMode } from "@/lib/webbyblog";

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

  const staticRoutes = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
  ];

  let posts = [];
  try {
    posts = await getPosts();
  } catch {
    posts = [];
  }

  const postRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.publishedAt ? new Date(p.publishedAt) : new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  if (!postRoutes.length && isDemoMode()) {
    const slugs = getAllSlugsFromDemo();
    return [
      ...staticRoutes,
      ...slugs.map((slug) => ({
        url: `${base}/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
    ];
  }

  return [...staticRoutes, ...postRoutes];
}
