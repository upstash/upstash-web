import { getKbArticles, kbLastUpdated } from "@/lib/kb";
import { SITE_URL } from "@/utils/const";
import type { MetadataRoute } from "next";

// /kb/sitemap.xml: every article, with lastmod the same "Last updated" date
// as its page and its JSON-LD dateModified. Served from here rather than by
// next-sitemap so it reads the same dates, and so it follows ByDefault's
// webhook like the pages do instead of waiting for a deploy. next-sitemap
// leaves the articles out and lists this file in the sitemap index.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getKbArticles();
  return articles.map((article) => ({
    url: `${SITE_URL}/kb/${article.slug}`,
    lastModified: kbLastUpdated(article),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
}
