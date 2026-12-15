import Container from "@/components/container";
import CopyArticleButton from "@/components/post/copy-article-button";
import { SITE_URL } from "@/utils/const";
import type { Post } from "@content";
import { IconBrandX, IconWorld } from "@tabler/icons-react";
import { DateTime } from "luxon";
import Image from "next/image";
import Link from "next/link";

type Props = {
  post: Post;
};

export default function PostHeader({ post }: Props) {
  return (
    <header className="py-20 text-center">
      <Container className="flex max-w-screen-lg flex-col">
        {/* title */}
        <h1 className="mx-4 mt-2 text-balance font-display text-4xl font-bold !leading-title md:text-6xl">
          {post.title}
        </h1>

        {/* meta */}
        <div
          data-nosnippet
          className="order-first flex flex-wrap items-center justify-center gap-2 opacity-40"
        >
          <time dateTime={post.date}>
            {DateTime.fromISO(post.date).toFormat("LLLL d, yyyy")}
          </time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-8 md:flex-row">
          {post.authorsData.map((author) => (
            <div key={author.name} className="flex flex-col items-center">
              <Image
                width={64}
                height={64}
                alt={author.name}
                src={author.image}
                className="aspect-square shrink-0 rounded-full object-cover"
              />
              <Link
                href={`/blog/author/${author.username}`}
                className="mt-2 font-medium hover:underline"
              >
                {author.name}
              </Link>
              <span className="opacity-60">{author.title}</span>

              {(author.twitter || author.website) && (
                <div className="mt-2 flex items-center gap-2">
                  {author.twitter && (
                    <a
                      href={`https://x.com/${author.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${author.name} on X`}
                      className="opacity-40 transition hover:opacity-100"
                    >
                      <IconBrandX size={18} />
                    </a>
                  )}
                  {author.website && (
                    <a
                      href={author.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${author.name}'s website`}
                      className="opacity-40 transition hover:opacity-100"
                    >
                      <IconWorld size={18} />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div data-nosnippet className="mt-8 flex justify-center">
          <CopyArticleButton
            slug={post.slug}
            pageUrl={`${SITE_URL}/blog/${post.slug}`}
            markdownUrl={`${SITE_URL}/blog/${post.slug}.md`}
          />
        </div>
      </Container>
    </header>
  );
}
