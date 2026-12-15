import { articleDates } from "@/lib/article-dates";
import { allPosts } from "@content";
import { notFoundMarkdown } from "@/lib/not-found-markdown";
import { renderPost } from "@/lib/blog-markdown";
import { SITE_URL } from "@/utils/const";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, props: { params: Promise<{ slug: string }> }): Promise<Response> {
  const params = await props.params;
  const post = allPosts.find((p) => p.slug === params.slug && !p.draft);

  if (!post) {
    return new Response(notFoundMarkdown(), {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
    });
  }

  const body = renderPost(post);
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const markdownUrl = `${canonicalUrl}.md`;
  const { datePublished, dateModified } = articleDates(post);

  const headers: Record<string, string> = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    Link: `<${markdownUrl}>; rel="alternate"; type="text/markdown", <${canonicalUrl}>; rel="canonical"`,
    "X-Post-Word-Count": String(post.wordCount),
    "X-Post-Reading-Time-Minutes": String(post.readingTimeMinutes),
    "X-Markdown-Tokens": String(Math.max(1, Math.ceil(body.length / 4))),
  };
  if (datePublished) headers["X-Post-Published"] = datePublished;
  if (
    post.updated &&
    dateModified &&
    Date.parse(post.updated) === Date.parse(dateModified)
  ) {
    headers["X-Post-Updated"] = dateModified;
  }

  return new Response(body, { headers });
}
