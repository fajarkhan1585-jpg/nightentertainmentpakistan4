import { FAQ_ITEMS, PRIMARY_KEYWORD, SEO, SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  ACTIVE_CATEGORIES,
  GUEST_POST_LINKS,
  LAST_UPDATED,
  LINKS_BY_CATEGORY,
  TOTAL_LINK_COUNT,
} from "@/lib/guest-posts";

export function JsonLd() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SEO.description,
    inLanguage: "en-PK",
    dateModified: LAST_UPDATED,
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: SEO.title,
    description: SEO.description,
    url: SITE_URL,
    inLanguage: "en-PK",
    dateModified: LAST_UPDATED,
    about: { "@type": "Thing", name: PRIMARY_KEYWORD },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TOTAL_LINK_COUNT,
      itemListElement: GUEST_POST_LINKS.map((link) => ({
        "@type": "ListItem",
        position: link.id,
        name: link.title,
        url: link.url,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: `${SITE_URL}/#resources`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const categoryListSchemas = ACTIVE_CATEGORIES.map((category) => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category} — Call Girls & Escorts Services Resources`,
    numberOfItems: LINKS_BY_CATEGORY[category].length,
    itemListElement: LINKS_BY_CATEGORY[category].map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.title,
      url: link.url,
    })),
  }));

  const schemas = [
    websiteSchema,
    collectionPageSchema,
    breadcrumbSchema,
    faqSchema,
    ...categoryListSchemas,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
