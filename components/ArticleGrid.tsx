import { GUEST_POST_LINKS, TOTAL_LINK_COUNT } from "@/lib/guest-posts";
import { SITE_CONTENT } from "@/lib/constants";

export function ArticleGrid() {
  return (
    <section
      id="articles"
      className="border-b border-white/5 bg-night-900/30 py-20"
      aria-labelledby="articles-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="articles-heading"
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              {SITE_CONTENT.articlesTitle}
            </h2>
            <p className="mt-4 text-gray-400">
              Hand-picked reads about night entertainment, call girls and
              escorts services across Pakistan — sourced from trusted platforms
              and community publishers.
            </p>
          </div>
          <a
            href="#resources"
            className="shrink-0 text-sm font-medium text-night-accent transition hover:text-night-gold"
          >
            View all {TOTAL_LINK_COUNT} resources →
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GUEST_POST_LINKS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-night-900/50 transition hover:border-night-accent/25 hover:bg-night-900"
              itemScope
              itemType="https://schema.org/Article"
            >
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 inline-block w-fit rounded-full bg-night-accent/10 px-3 py-1 text-xs font-medium text-night-accent">
                  {post.category}
                </span>
                <h3
                  className="font-display text-lg font-semibold leading-snug"
                  itemProp="headline"
                >
                  <a
                    href={post.url}
                    className="text-white transition hover:text-night-accent"
                    itemProp="url"
                  >
                    {post.title}
                  </a>
                </h3>
                <p
                  className="mt-3 flex-1 text-sm leading-relaxed text-gray-400"
                  itemProp="description"
                >
                  {post.excerpt}
                </p>
                <p className="mt-5 border-t border-white/5 pt-4 text-xs text-gray-500">
                  Published on{" "}
                  <span itemProp="publisher">{post.site}</span>
                </p>
              </div>
              <div className="border-t border-white/5 px-6 py-4">
                <a
                  href={post.url}
                  className="text-sm font-medium text-night-accent transition hover:text-night-gold"
                  rel="bookmark"
                >
                  {post.anchor} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
