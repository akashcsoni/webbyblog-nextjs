import blogSeed from "@/data/blog-seed-data.json";

const DEMO_COVER_IMAGES = [
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
  "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=1200&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
];

export const REVALIDATE_SECONDS = 60;

function toTime(value) {
  const t = Date.parse(value || "");
  return Number.isFinite(t) ? t : 0;
}

function latestPostTime(post) {
  return Math.max(toTime(post?.publishedAt), toTime(post?.createdAt), toTime(post?.updatedAt));
}

function sortByLatestDesc(posts) {
  return posts.slice().sort((a, b) => latestPostTime(b) - latestPostTime(a));
}

function getStrapiOrigin() {
  const raw = process.env.NEXT_PUBLIC_STRAPI_URL?.trim();
  if (!raw) return "";
  return raw.replace(/\/$/, "");
}

function getStrapiApiBase() {
  const origin = getStrapiOrigin();
  if (!origin) return "";
  return `${origin}/api`;
}

function getStrapiToken() {
  return process.env.STRAPI_API_TOKEN?.trim() || process.env.NEXT_PUBLIC_STRAPI_API_TOKEN?.trim() || "";
}

function buildDemoPosts() {
  const catByName = Object.fromEntries(
    blogSeed.categories.map((c, i) => [
      c.name,
      { id: i + 1, documentId: `cat-${c.slug}`, ...c },
    ])
  );
  const tagByName = Object.fromEntries(
    blogSeed.tags.map((t, i) => [
      t.name,
      { id: i + 1, documentId: `tag-${t.slug}`, ...t },
    ])
  );

  return blogSeed.posts.map((post, idx) => ({
    id: idx + 1,
    documentId: `demo-${post.slug}`,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    publishedAt: post.publishedAt,
    meta_title: post.meta_title,
    meta_description: post.meta_description,
    meta_keywords: post.meta_keywords,
    views: Math.floor(800 + idx * 137),
    category: catByName[post.category] || null,
    tags: (post.tags || []).map((name) => tagByName[name]).filter(Boolean),
    featured_image: { url: DEMO_COVER_IMAGES[idx % DEMO_COVER_IMAGES.length] },
    blocks: post.blocks || [],
  }));
}

let demoCache;

function getDemoPosts() {
  if (!demoCache) demoCache = buildDemoPosts();
  return demoCache;
}

function unwrapData(json) {
  if (!json || typeof json !== "object") return null;
  if ("data" in json) return json.data;
  return json;
}

function flattenEntity(entry) {
  if (!entry || typeof entry !== "object") return null;
  if (entry.attributes && typeof entry.attributes === "object") {
    return {
      id: entry.id,
      documentId: entry.documentId,
      ...entry.attributes,
    };
  }
  return entry;
}

export function resolveMediaUrl(strapiOrigin, media) {
  if (!media) return null;
  const nested = media.data?.attributes || media.data || media;
  const url =
    nested?.url ||
    nested?.formats?.large?.url ||
    nested?.formats?.medium?.url ||
    nested?.formats?.small?.url;
  if (!url) return null;
  if (url.startsWith("http")) return url;
  if (!strapiOrigin) return url;
  return `${strapiOrigin}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function normalizePost(raw, strapiOrigin = "") {
  const p = flattenEntity(raw);
  if (!p) return null;

  const category = p.category?.data ? flattenEntity(p.category.data) : p.category ? flattenEntity(p.category) : null;
  const tagsSource = Array.isArray(p.tags?.data) ? p.tags.data : Array.isArray(p.tags) ? p.tags : [];
  const tags = Array.isArray(tagsSource)
    ? tagsSource.map((t) => flattenEntity(t)).filter(Boolean)
    : [];

  let featured = p.featured_image;
  if (featured?.data !== undefined) {
    featured = featured.data;
  }
  const imageUrl = resolveMediaUrl(strapiOrigin, featured);

  return {
    id: p.id ?? p.documentId,
    documentId: p.documentId,
    title: p.title ?? "",
    slug: p.slug ?? "",
    excerpt: p.excerpt ?? "",
    content: p.content ?? "",
    publishedAt: p.publishedAt ?? p.published_at ?? null,
    createdAt: p.createdAt ?? null,
    updatedAt: p.updatedAt ?? null,
    meta_title: p.meta_title ?? null,
    meta_description: p.meta_description ?? null,
    meta_keywords: p.meta_keywords ?? null,
    views: typeof p.views === "number" ? p.views : 0,
    category,
    tags,
    featured_image: imageUrl ? { url: imageUrl } : null,
    blocks: Array.isArray(p.blocks) ? p.blocks : [],
  };
}

async function fetchJson(url) {
  const token = getStrapiToken();
  const res = await fetch(url, {
    next: { revalidate: REVALIDATE_SECONDS },
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

export function isDemoMode() {
  return !getStrapiApiBase();
}

export async function getPosts() {
  const base = getStrapiApiBase();
  if (!base) {
    return sortByLatestDesc(getDemoPosts());
  }

  const origin = getStrapiOrigin();
  const params = new URLSearchParams({
    "populate[featured_image]": "*",
    "populate[category]": "*",
    "populate[tags]": "*",
    "populate[blocks][populate]": "*",
    "sort[0]": "publishedAt:desc",
    "pagination[pageSize]": "100",
  });
  const url = `${base}/blog-posts?${params.toString()}`;
  try {
    const json = await fetchJson(url);
    const list = unwrapData(json);
    const arr = Array.isArray(list) ? list : [];
    return arr
      .map((item) => normalizePost(item, origin))
      .filter(Boolean)
      .sort((a, b) => latestPostTime(b) - latestPostTime(a));
  } catch {
    return sortByLatestDesc(getDemoPosts());
  }
}

export async function getPostBySlug(slug) {
  const base = getStrapiApiBase();
  if (!base) {
    return getDemoPosts().find((p) => p.slug === slug) || null;
  }

  const origin = getStrapiOrigin();
  const params = new URLSearchParams({
    "filters[slug][$eq]": slug,
    "populate[featured_image]": "*",
    "populate[category]": "*",
    "populate[tags]": "*",
    "populate[blocks][populate]": "*",
    "pagination[pageSize]": "1",
  });
  const url = `${base}/blog-posts?${params.toString()}`;
  try {
    const json = await fetchJson(url);
    const data = unwrapData(json);
    const first = Array.isArray(data) ? data[0] : data;
    if (!first) return null;
    return normalizePost(first, origin);
  } catch {
    return getDemoPosts().find((p) => p.slug === slug) || null;
  }
}

export async function getCategories() {
  const base = getStrapiApiBase();
  if (!base) {
    return blogSeed.categories.map((c, i) => ({
      id: i + 1,
      documentId: `cat-${c.slug}`,
      ...c,
    }));
  }

  const url = `${base}/blog-categories?sort[0]=name:asc&pagination[pageSize]=100`;
  try {
    const json = await fetchJson(url);
    const list = unwrapData(json);
    const arr = Array.isArray(list) ? list : [];
    return arr.map((item) => flattenEntity(item)).filter(Boolean);
  } catch {
    return blogSeed.categories.map((c, i) => ({
      id: i + 1,
      documentId: `cat-${c.slug}`,
      ...c,
    }));
  }
}

export function filterPosts(posts, { categorySlug, query }) {
  let list = posts;
  if (categorySlug) {
    list = list.filter((p) => p.category?.slug === categorySlug);
  }
  const q = query?.trim().toLowerCase();
  if (q) {
    list = list.filter((p) => {
      const inTitle = p.title?.toLowerCase().includes(q);
      const inExcerpt = p.excerpt?.toLowerCase().includes(q);
      const inTags = p.tags?.some((t) => t.name?.toLowerCase().includes(q));
      return inTitle || inExcerpt || inTags;
    });
  }
  return list;
}

export function getAllSlugsFromDemo() {
  return getDemoPosts().map((p) => p.slug);
}
