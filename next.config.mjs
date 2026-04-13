import { URL } from "node:url";

function buildRemotePatterns() {
  const patterns = [
    {
      protocol: "https",
      hostname: "images.unsplash.com",
      pathname: "/**",
    },
    {
      protocol: "https",
      hostname: "webbycommerce-strapi.webbydemo.in",
      pathname: "/**",
    },
  ];
  const raw = process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!raw) return patterns;
  try {
    const u = new URL(raw);
    patterns.push({
      protocol: u.protocol.replace(":", ""),
      hostname: u.hostname,
      pathname: "/**",
    });
  } catch {
    // ignore invalid URL at build time
  }
  return patterns;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: buildRemotePatterns(),
  },
};

export default nextConfig;
