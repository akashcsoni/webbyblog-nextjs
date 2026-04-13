import { Geist, Geist_Mono } from "next/font/google";
import DemoModeBanner from "@/components/blog/DemoModeBanner";
import SiteFooter from "@/components/blog/SiteFooter";
import SiteHeader from "@/components/blog/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Webby Journal — Blog demo",
    template: "%s — Webby Journal",
  },
  description:
    "A modern magazine-style blog demo powered by Next.js and the @webbycrown/webbyblog Strapi plugin.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Webby Journal",
  },
  icons: {
    icon: [{ url: "/WebbyBlog.png", type: "image/png", sizes: "32x32" }],
    shortcut: ["/WebbyBlog.png"],
    apple: [{ url: "/WebbyBlog.png", type: "image/png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/WebbyBlog.png?v=2" />
        <link rel="shortcut icon" href="/WebbyBlog.png?v=2" />
        <link rel="apple-touch-icon" href="/WebbyBlog.png?v=2" />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50" suppressHydrationWarning>
        <SiteHeader />
        <DemoModeBanner />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
