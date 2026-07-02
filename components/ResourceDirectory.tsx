import {
  ACTIVE_CATEGORIES,
  getCategorySlug,
  GUEST_POST_LINKS,
  LINKS_BY_CATEGORY,
  TOTAL_LINK_COUNT,
} from "@/lib/guest-posts";
import { SITE_CONTENT } from "@/lib/constants";

export function ResourceDirectory() {
  return (
    <section
      id="resources"
      className="border-b border-white/5 bg-night-950 py-20"
      aria-labelledby="resources-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2
            id="resources-heading"
            className="font-display text-3xl font-bold text-white sm:text-4xl"
          >
            {SITE_CONTENT.resourcesTitle}
          </h2>
          <p className="mt-4 leading-relaxed text-gray-400">
            Browse our full collection of {TOTAL_LINK_COUNT} curated resources
            about call girls and escorts services across Pakistan — organized
            by city and topic for easy navigation.
          </p>
        </div>

        {/* Category jump nav — internal anchors help crawlers map page structure */}
        <nav
          className="mt-10 flex flex-wrap gap-2"
          aria-label="Resource categories"
        >
          {ACTIVE_CATEGORIES.map((category) => (
            <a
              key={category}
              href={`#${getCategorySlug(category)}`}
              className="rounded-full border border-white/10 bg-night-900/60 px-4 py-2 text-sm text-gray-300 transition hover:border-night-accent/40 hover:text-white"
            >
              {category}{" "}
              <span className="text-gray-500">
                ({LINKS_BY_CATEGORY[category].length})
              </span>
            </a>
          ))}
        </nav>

        {/* Categorized link blocks */}
        <div className="mt-14 space-y-16">
          {ACTIVE_CATEGORIES.map((category) => {
            const links = LINKS_BY_CATEGORY[category];
            return (
              <section
                key={category}
                id={getCategorySlug(category)}
                aria-labelledby={`heading-${getCategorySlug(category)}`}
              >
                <h3
                  id={`heading-${getCategorySlug(category)}`}
                  className="font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {category} Resources
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {links.length} resource{links.length !== 1 ? "s" : ""} in
                  this category
                </p>

                <ul className="mt-6 divide-y divide-white/5 rounded-2xl border border-white/10 bg-night-900/40">
                  {links.map((link) => (
                    <li key={link.id} className="px-5 py-4 sm:px-6">
                      <article>
                        <h4 className="text-base font-semibold text-white">
                          <a
                            href={link.url}
                            className="transition hover:text-night-accent"
                          >
                            {link.title}
                          </a>
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-400">
                          {link.excerpt}
                        </p>
                        <p className="mt-2.5 text-sm">
                          <a
                            href={link.url}
                            className="font-medium text-night-accent underline decoration-night-accent/30 underline-offset-2 transition hover:decoration-night-accent"
                          >
                            {link.anchor}
                          </a>
                          <span className="ml-2 text-xs text-gray-600">
                            · {link.site}
                          </span>
                        </p>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Flat index — maximum crawl exposure, plain HTML list */}
        <nav
          className="mt-20 rounded-2xl border border-white/10 bg-night-900/30 p-6 sm:p-8"
          aria-label="Full site index of all external resources"
        >
          <h3 className="font-display text-lg font-semibold text-white">
            Full Site Index
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Alphabetical listing of all {TOTAL_LINK_COUNT} external resources
            referenced on this page.
          </p>
          <ol className="mt-6 columns-1 gap-x-8 space-y-2 text-sm sm:columns-2 lg:columns-3">
            {GUEST_POST_LINKS.map((link) => (
              <li key={`index-${link.id}`} className="break-inside-avoid">
                <a
                  href={link.url}
                  className="text-gray-400 underline decoration-white/10 underline-offset-2 transition hover:text-night-accent hover:decoration-night-accent/40"
                >
                  {link.anchor}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
