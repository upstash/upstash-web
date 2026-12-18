const SITE_URL = process.env.SITE_URL || "https://upstash.com";

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateIndexSitemap: true,
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    // Knowledge base articles are in /kb/sitemap.xml (src/app/kb/sitemap.ts),
    // with lastmod set to each article's "Last updated" date.
    if (path === "/kb/sitemap.xml" || /^\/kb\/(?!topics$)[^/]+$/.test(path)) {
      return null;
    }

    if (path === "/") {
      return { loc: path, changefreq: "daily", priority: 1.0, lastmod: new Date().toISOString() };
    }

    if (["/pricing", "/redis", "/enterprise", "/contact", "/about"].includes(path)) {
      return { loc: path, changefreq: "weekly", priority: 0.9, lastmod: new Date().toISOString() };
    }

    if (path === "/blog") {
      return { loc: path, changefreq: "daily", priority: 0.8, lastmod: new Date().toISOString() };
    }

    if (path.startsWith("/blog/") && !path.startsWith("/blog/tag/") && !path.startsWith("/blog/author/")) {
      return { loc: path, changefreq: "monthly", priority: 0.6, lastmod: new Date().toISOString() };
    }

    if (path.startsWith("/blog/tag/") || path.startsWith("/blog/author/")) {
      return { loc: path, changefreq: "weekly", priority: 0.3, lastmod: new Date().toISOString() };
    }

    if (path.startsWith("/customers")) {
      return { loc: path, changefreq: "monthly", priority: 0.7, lastmod: new Date().toISOString() };
    }

    if (path.startsWith("/examples")) {
      return { loc: path, changefreq: "weekly", priority: 0.5, lastmod: new Date().toISOString() };
    }

    return { loc: path, changefreq: config.changefreq, priority: config.priority, lastmod: new Date().toISOString() };
  },
  robotsTxtOptions: {
    additionalSitemaps: ["https://upstash.com/docs/sitemap.xml", `${SITE_URL}/kb/sitemap.xml`],
    policies: [
      { userAgent: "Twitterbot", allow: "/" },
      {
        userAgent: "*",
        // The docs ask endpoint takes its question as a query string, which
        // "/*?" would block for every agent fetch tool that honours robots.txt.
        allow: ["/", "/docs/ask"],
        disallow: [
          "/*?",
          "/*%",
          "/v1*",
          "/v2*",
          "/help/",
          "/oss/",
          "/api/",
          "/tags/",
          "/devops/",
        ],
      },
    ],
  },
};
