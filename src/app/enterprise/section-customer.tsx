import Bg from "@/components/bg";
import { getBlogLogo } from "@/components/blog/blog-logos";
import Container from "@/components/container";
import PageHeaderDesc from "@/components/page-header-desc";
import PageHeaderTitle from "@/components/page-header-title";
import SectionViewTracker from "@/components/section-view-tracker";
import cx from "@/utils/cx";
import { allCustomers } from "@content";
import Link from "next/link";

const featuredCustomers = ["nous-research", "supabase", "zapier", "paul-smith"];

export default function SectionCustomer() {
  return (
    <section
      id="success-stories"
      className="relative scroll-mt-20 py-10 md:py-24"
    >
      <Bg className="opacity-20" />
      <SectionViewTracker section="enterprise_customer" />

      <Container>
        <div>
          <PageHeaderTitle as="h2">Enterprise Success Stories</PageHeaderTitle>
          <PageHeaderDesc className="mt-2">
            See how teams use Upstash for AI inference, edge functions, rate
            limiting, and online shopping.
          </PageHeaderDesc>
        </div>

        <div
          className={cx(
            "mt-10 grid gap-4 rounded-2xl md:mt-20 md:grid-cols-7 md:gap-6 md:rounded-4xl",
          )}
        >
          {featuredCustomers.map((slug) => {
            const customer = allCustomers.find((story) => story.slug === slug);
            if (!customer || customer.draft || customer.no_article) {
              return null;
            }

            const Logo = getBlogLogo(slug);
            return (
              <Link
                key={slug}
                href={`/customers/${slug}`}
                className={cx(
                  "group flex flex-col items-center justify-center gap-7 text-center md:col-span-3",
                  "rounded-2xl px-10 py-8 md:rounded-4xl md:px-16 md:py-10",
                  "bg-white shadow-sm transition hover:shadow-xl focus-visible:outline-2 focus-visible:outline-primary",
                  "md:first:col-span-4 md:last:col-span-4",
                  "dark:bg-bg-mute dark:hover:bg-white/10",
                )}
              >
                <Logo
                  className="h-8 max-w-[150px] text-primary"
                  role="img"
                  aria-label={customer.company_name}
                />
                <figure>
                  <blockquote className="text-balance md:text-xl">
                    <p>“{customer.highlight}”</p>
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-semibold">
                      {customer.user_name}
                    </span>
                    {customer.user_title}
                  </figcaption>
                </figure>
                <span className="text-sm font-medium text-primary-text group-hover:underline">
                  Read story <span aria-hidden>→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
