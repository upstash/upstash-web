import type { Post } from "@content";
import type { KbArticle } from "./kb-api";

// Only use editorial dates. A deploy or a formatting commit is not a revision.
export function articleDates(article: Post | KbArticle) {
  let published = Date.parse(article.publishedAt ?? "");
  if (!Number.isFinite(published) && "date" in article) {
    published = Date.parse(article.date);
  }
  if (!Number.isFinite(published)) return {};

  const updated = Date.parse(
    ("date" in article ? article.updated : article.updatedAt) ?? "",
  );
  const datePublished = new Date(published).toISOString();
  const dateModified =
    updated > published ? new Date(updated).toISOString() : datePublished;
  return { datePublished, dateModified };
}

export function markdownDates(article: Post | KbArticle, index = false) {
  const { datePublished, dateModified } = articleDates(article);
  if (!datePublished || !dateModified) return [];
  const day = datePublished.slice(0, 10);
  const updated = dateModified.slice(0, 10);
  const revised = dateModified !== datePublished;
  const sameDay = revised && day === updated;
  const lines = [`**Date:** ${sameDay ? datePublished : day}`];
  if (revised) lines.push(`**Updated:** ${sameDay ? dateModified : updated}`);
  return lines.map((line) => (index ? `${line}  ` : `> ${line}`));
}
