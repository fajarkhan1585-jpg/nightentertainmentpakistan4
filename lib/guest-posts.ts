import { OUTBOUND_URLS } from "@/lib/links-urls";

export type GuestPostLink = {
  id: number;
  title: string;
  anchor: string;
  url: string;
  excerpt: string;
  category: string;
  site: string;
};

export const LINK_CATEGORIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Podcast",
  "Reading",
  "Community",
  "Presentation",
  "Services",
] as const;

export type LinkCategory = (typeof LINK_CATEGORIES)[number];

const ANCHOR_VARIANTS = [
  "call girls & escorts services",
  "Call Girls & Escorts Services",
  "call girls and escorts services",
  "Call Girls and Escorts Services",
  "premium call girls & escorts services",
  "trusted call girls & escorts services",
  "VIP call girls & escorts services",
  "call girls & escorts services in Pakistan",
  "Call Girls & Escorts Services in Pakistan",
  "call girls & escorts services in Karachi",
  "call girls & escorts services in Lahore",
  "call girls & escorts services in Islamabad",
  "best call girls & escorts services",
  "top call girls & escorts services",
  "verified call girls & escorts services",
] as const;

function getSiteName(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const map: Record<string, string> = {
      "open.firstory.me": "Firstory",
      "app.thestorygraph.com": "StoryGraph",
      "weareindy.com": "Indy",
      "sites.google.com": "Google Sites",
      "services.tochat.be": "ToChat",
      "pechakucha.com": "Pechakucha",
      "addyp.com": "Addyp",
      "topmate.io": "Topmate",
    };
    return map[host] ?? host;
  } catch {
    return "External";
  }
}

function getCategory(url: string): LinkCategory {
  const lower = url.toLowerCase();
  if (lower.includes("karachi")) return "Karachi";
  if (lower.includes("lahore")) return "Lahore";
  if (lower.includes("islamabad")) return "Islamabad";
  if (lower.includes("firstory")) return "Podcast";
  if (lower.includes("storygraph")) return "Reading";
  if (lower.includes("weareindy")) return "Community";
  if (lower.includes("pechakucha")) return "Presentation";
  return "Services";
}

function categoryToSlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function getCategorySlug(category: string): string {
  return `resources-${categoryToSlug(category)}`;
}

function getTitle(url: string, index: number): string {
  const lower = url.toLowerCase();
  if (lower.includes("karachicallgirls") || lower.includes("karachi"))
    return "Call Girls & Escorts Services in Karachi";
  if (lower.includes("lahore") || lower.includes("escortsinlahore"))
    return "Call Girls & Escorts Services in Lahore";
  if (lower.includes("islamabad") || lower.includes("escortsinislamabad"))
    return "Call Girls & Escorts Services in Islamabad";
  if (lower.includes("firstory.me/user"))
    return "Night Entertainment Podcast — Call Girls & Escorts Services";
  if (lower.includes("storygraph"))
    return "Featured Reading — Call Girls & Escorts Services";
  if (lower.includes("weareindy.com/community"))
    return "Community Profile — Call Girls & Escorts Services";
  if (lower.includes("weareindy.com/app"))
    return "Project Overview — Call Girls & Escorts Services";
  if (lower.includes("sites.google.com"))
    return "Call Girls in Lahore — Escorts Services Guide";
  if (lower.includes("tochat.be"))
    return "WhatsApp Business — Call Girls & Escorts Services";
  if (lower.includes("pechakucha.com/presentations"))
    return "Presentation — Call Girls & Escorts Services in Lahore";
  if (lower.includes("pechakucha.com/communities"))
    return "Community — Call Girls & Escorts Services in Lahore";
  if (lower.includes("addyp.com"))
    return "Lahore Bahria Town — Call Girls & Escorts Services";
  if (lower.includes("topmate.io"))
    return "Topmate — Call Girls & Escorts Services";
  return `Call Girls & Escorts Services — Resource ${index + 1}`;
}

function getExcerpt(category: LinkCategory): string {
  const excerpts: Record<LinkCategory, string> = {
    Karachi:
      "Explore trusted call girls and escorts services available across Karachi for premium night entertainment.",
    Lahore:
      "Discover VIP call girls and escorts services in Lahore — discreet, professional, and available 24/7.",
    Islamabad:
      "Find reliable call girls and escorts services in Islamabad for elite companionship and evening entertainment.",
    Podcast:
      "Listen and learn more about call girls and escorts services through curated night entertainment content.",
    Reading:
      "A featured reading pick covering call girls and escorts services in Pakistan's major cities.",
    Community:
      "Join the community discussion around call girls and escorts services in Pakistan.",
    Presentation:
      "An in-depth presentation on call girls and escorts services and night entertainment options.",
    Services:
      "Premium call girls and escorts services — professional, discreet, and available across Pakistan.",
  };
  return excerpts[category];
}

function buildLink(url: string, index: number): GuestPostLink {
  const category = getCategory(url);
  return {
    id: index + 1,
    title: getTitle(url, index),
    anchor: ANCHOR_VARIANTS[index % ANCHOR_VARIANTS.length],
    url,
    excerpt: getExcerpt(category),
    category,
    site: getSiteName(url),
  };
}

const uniqueUrls = [...new Set(OUTBOUND_URLS)];

export const GUEST_POST_LINKS: GuestPostLink[] = uniqueUrls.map(buildLink);

export const LINKS_BY_CATEGORY = LINK_CATEGORIES.reduce(
  (acc, category) => {
    const links = GUEST_POST_LINKS.filter((link) => link.category === category);
    if (links.length > 0) acc[category] = links;
    return acc;
  },
  {} as Record<string, GuestPostLink[]>
);

export const ACTIVE_CATEGORIES = LINK_CATEGORIES.filter(
  (cat) => (LINKS_BY_CATEGORY[cat]?.length ?? 0) > 0
);

export const TOTAL_LINK_COUNT = GUEST_POST_LINKS.length;

export const LAST_UPDATED = "2026-06-24";
