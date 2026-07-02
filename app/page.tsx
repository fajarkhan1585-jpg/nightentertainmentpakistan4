import {
  ACTIVE_CATEGORIES,
  GUEST_POST_LINKS,
  LAST_UPDATED,
  LINKS_BY_CATEGORY,
  TOTAL_LINK_COUNT,
} from "@/lib/guest-posts";
import { CITIES, FAQ_ITEMS, PRIMARY_KEYWORD, SITE_CONTENT } from "@/lib/constants";
import { ArticleGrid } from "@/components/ArticleGrid";
import { ResourceDirectory } from "@/components/ResourceDirectory";

export default function HomePage() {
  const introLinks = GUEST_POST_LINKS.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="hero-glow relative border-b border-white/5 pt-28"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-night-purple/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <p className="mb-4 inline-block rounded-full border border-night-accent/30 bg-night-accent/10 px-4 py-1.5 text-sm font-medium text-night-accent">
            {SITE_CONTENT.heroBadge} · Updated {LAST_UPDATED}
          </p>
          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">{PRIMARY_KEYWORD}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            Your complete guide to {SITE_CONTENT.aboutTopic} — featuring{" "}
            {TOTAL_LINK_COUNT} curated resources on call girls, escorts
            services, clubs, and evening culture in Karachi, Lahore, and
            Islamabad.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Total Resources", value: String(TOTAL_LINK_COUNT) },
              { label: "Categories", value: String(ACTIVE_CATEGORIES.length) },
              { label: "Cities Covered", value: "3+" },
              { label: "Last Updated", value: LAST_UPDATED },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-night-900/40 px-4 py-3"
              >
                <dt className="text-xs text-gray-500">{stat.label}</dt>
                <dd className="mt-1 font-display text-lg font-bold text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#articles"
              className="rounded-full bg-night-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-night-accent/90"
            >
              Featured Articles
            </a>
            <a
              href="#resources"
              className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              Browse All Resources
            </a>
          </div>
        </div>
      </section>

      {/* About with inline contextual links */}
      <section
        id="about"
        className="section-glow border-b border-white/5 py-20"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2
              id="about-heading"
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              {SITE_CONTENT.aboutTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-400">
              <p>
                Pakistan&apos;s after-dark culture spans everything from rooftop
                lounges and live music venues to professional{" "}
                <strong className="text-gray-200">
                  call girls and escorts services
                </strong>{" "}
                in major cities. Whether you are in Karachi, Lahore, or
                Islamabad, the night entertainment scene offers diverse
                options for every preference.
              </p>
              <p>
                We maintain a living directory of {TOTAL_LINK_COUNT} external
                resources — podcasts, community profiles, presentations, and
                service listings — all related to{" "}
                <strong className="text-gray-200">
                  {SITE_CONTENT.aboutTopic}
                </strong>
                . Each resource is verified and categorized so you can find
                exactly what you need.
              </p>
              {introLinks.length > 0 && (
                <p>
                  Popular starting points include{" "}
                  {introLinks.map((link, i) => (
                    <span key={link.id}>
                      {i > 0 && (i === introLinks.length - 1 ? ", and " : ", ")}
                      <a
                        href={link.url}
                        className="font-medium text-night-accent underline decoration-night-accent/40 underline-offset-2 transition hover:decoration-night-accent"
                      >
                        {link.anchor}
                      </a>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <ArticleGrid />
      <ResourceDirectory />

      {/* Cities with category-specific link samples */}
      <section
        id="cities"
        className="section-glow border-b border-white/5 py-20"
        aria-labelledby="cities-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2
            id="cities-heading"
            className="font-display text-3xl font-bold text-white sm:text-4xl"
          >
            {SITE_CONTENT.citiesTitle}
          </h2>
          <p className="mt-4 max-w-xl text-gray-400">
            Explore call girls and escorts services resources organized by
            Pakistan&apos;s top entertainment cities.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {CITIES.map((city) => {
              const cityLinks =
                LINKS_BY_CATEGORY[city.name] ??
                GUEST_POST_LINKS.filter((l) =>
                  l.url.toLowerCase().includes(city.name.toLowerCase())
                ).slice(0, 3);

              return (
                <article
                  key={city.name}
                  className="rounded-2xl border border-white/10 bg-night-800/40 p-8"
                >
                  <h3 className="font-display text-xl font-bold text-white">
                    {city.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {city.description}
                  </p>
                  {cityLinks.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-white/5 pt-5">
                      {cityLinks.map((link) => (
                        <li key={link.id}>
                          <a
                            href={link.url}
                            className="text-sm text-night-accent underline decoration-night-accent/30 underline-offset-2 transition hover:decoration-night-accent"
                          >
                            {link.anchor}
                          </a>
                        </li>
                      ))}
                      {(LINKS_BY_CATEGORY[city.name]?.length ?? 0) > 3 && (
                        <li>
                          <a
                            href={`#resources-${city.name.toLowerCase()}`}
                            className="text-xs text-gray-500 transition hover:text-gray-300"
                          >
                            View all {city.name} resources →
                          </a>
                        </li>
                      )}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            id="faq-heading"
            className="text-center font-display text-3xl font-bold text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-center text-gray-400">
            Common questions about night entertainment and escorts services in
            Pakistan.
          </p>
          <div className="mt-12 space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-white/10 bg-night-900/40 open:border-night-accent/30"
              >
                <summary className="cursor-pointer list-none px-6 py-5 font-medium text-white [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span
                      className="shrink-0 text-night-accent transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <div className="border-t border-white/5 px-6 pb-5 pt-2">
                  <p className="text-sm leading-relaxed text-gray-400">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
