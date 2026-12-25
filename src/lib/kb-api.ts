import { connection } from "next/server";
import { cache } from "react";

// The knowledge base's articles are written in ByDefault and read here from
// its Publishing API (Publishing → API in the Upstash project). Pages cache
// them for an hour; ByDefault's webhook (/api/kb/revalidate) refreshes them
// the moment an article is published, changed or taken down. Kept apart
// from lib/kb so the edge image routes don't bundle the blog's posts.

const API_URL = "https://www.bydefault.so";
const API_KEY = process.env.BYDEFAULT_API_KEY;

export const KB_TAG = "kb";

// Next.js doesn't cache a response over 2 MB, counted after base64 adds a
// third. The list carries every article's full text, so a page of 100 went
// over it and each request read the whole list again.
const PAGE_SIZE = 25;

export type KbAuthor = { name: string; avatarUrl: string | null };

export type KbArticle = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content: string;
  url: string | null;
  authors: KbAuthor[];
  topic: { id: string; name: string } | null;
  // When the article first went live. The API's updatedAt is left out on
  // purpose: it moves on every republish, typo fixes included, so the
  // "Last updated" date comes from lib/kb-updates instead.
  publishedAt: string;
};

// null when there is nothing at that path.
async function get<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API_URL}/api/v1/${path}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
    next: { revalidate: 3600, tags: [KB_TAG] },
    // well inside the 60 seconds a page gets at build time
    signal: AbortSignal.timeout(20_000),
  });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(
      `ByDefault API ${response.status} on ${path}: ${await response.text()}`,
    );
  }
  return response.json();
}

// ByDefault is down or slow. A deploy still builds: the pages that needed
// the articles render on their first visit instead, and a page already
// cached keeps its copy until the API answers again.
async function unavailable(error: unknown): Promise<never> {
  console.error(error);
  if (process.env.NEXT_PHASE === "phase-production-build") {
    await connection();
  }
  throw error;
}

// Every article live in ByDefault, newest first. Without a key there is
// nothing to read, so the knowledge base is empty rather than broken.
export const getApiArticles = cache(async (): Promise<KbArticle[]> => {
  if (!API_KEY) {
    return [];
  }
  try {
    const articles: KbArticle[] = [];
    for (let offset = 0; ; offset += PAGE_SIZE) {
      const page = await get<{ articles: KbArticle[]; hasMore: boolean }>(
        `articles?limit=${PAGE_SIZE}&offset=${offset}`,
      );
      if (!page) {
        throw new Error("ByDefault API 404 on the article list");
      }
      articles.push(...page.articles);
      if (!page.hasMore) {
        return articles;
      }
    }
  } catch (error) {
    return unavailable(error);
  }
});

// One article on its own, so a single page doesn't wait for the whole list.
export const getApiArticle = cache(
  async (slug: string): Promise<KbArticle | null> => {
    if (!API_KEY) {
      return null;
    }
    try {
      const found = await get<{ article: KbArticle }>(
        `articles/${encodeURIComponent(slug)}`,
      );
      return found?.article ?? null;
    } catch (error) {
      return unavailable(error);
    }
  },
);
