import { GUEST_POST_LINKS, TOTAL_LINK_COUNT } from "@/lib/guest-posts";
import { SITE_NAME } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();
  const footerLinks = GUEST_POST_LINKS.slice(0, 12);

  return (
    <footer className="border-t border-white/10 bg-night-950 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-lg font-bold text-white">
              {SITE_NAME}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {TOTAL_LINK_COUNT} curated resources on night entertainment,
              call girls and escorts services across Pakistan.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {[
                { href: "#about", label: "About" },
                { href: "#articles", label: "Articles" },
                { href: "#resources", label: "All Resources" },
                { href: "#cities", label: "Cities" },
                { href: "#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:text-night-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Featured Resources
            </h2>
            <ul className="mt-4 columns-1 gap-x-6 space-y-2 sm:columns-2">
              {footerLinks.map((link) => (
                <li key={link.id} className="break-inside-avoid">
                  <a
                    href={link.url}
                    className="text-sm text-gray-400 transition hover:text-night-accent"
                  >
                    {link.anchor}
                  </a>
                </li>
              ))}
            </ul>
            {TOTAL_LINK_COUNT > 12 && (
              <a
                href="#resources"
                className="mt-4 inline-block text-xs text-gray-500 transition hover:text-night-accent"
              >
                View all {TOTAL_LINK_COUNT} resources →
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © {year} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
