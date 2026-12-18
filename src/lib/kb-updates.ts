// The day each knowledge base article's content last changed in a way that
// matters to a reader: a new section, a rewrite, changed facts, code or
// numbers. An article that is not listed shows its publish date as
// "Last updated".
//
// ByDefault can't tell a typo fix from a rewrite (its updatedAt moves on
// every republish), so this list is the only thing that moves the date. Add
// or change an entry, keyed by the article's slug, in the same change as a
// meaningful content update, set to the day that update went live. Leave it
// alone for typos, wording and style tweaks, republishes and redeploys.
// Never set it to a day the content didn't change.
export const KB_CONTENT_UPDATES: Record<
  string,
  `${number}-${number}-${number}`
> = {};
