import { SITE_URL } from "@/lib/site-url";

export { SITE_URL };

export const SITE_NAME = "Islamabad Evenings";

export const PRIMARY_KEYWORD = "Islamabad Nightlife & Rooftop Entertainment";

export const SITE_CONTENT = {
  heroBadge: "Capital Nights · 2026",
  heroIntro: "Islamabad's refined evening entertainment hub with resources on call girls, escorts services, rooftop dining, and lounge culture.",
  aboutTitle: "Islamabad Evening Scene",
  aboutTopic: "Islamabad nightlife",
  articlesTitle: "Capital City Articles",
  articlesDesc: "Reads on Islamabad rooftops, lounges, and escorts services.",
  resourcesTitle: "Islamabad Resource Hub",
  citiesTitle: "Islamabad & Twin Cities",
  citiesDesc: "Evening entertainment resources in Islamabad, Rawalpindi, and beyond.",
  faqDesc: "FAQ about Islamabad nightlife and escorts services.",
  brandAccent: "Islamabad",
  brandRest: "Evenings",
} as const;

export const SEO = {
  title: "Islamabad Nightlife | Rooftop Lounges & Evening Events",
  description: "Islamabad evening guide — Margalla-view rooftops, upscale lounges, live acoustic nights, and escorts services in the capital.",
  keywords: [
    "Islamabad Nightlife & Rooftop Entertainment",
    "call girls & escorts services",
    "nightlife Pakistan",
    "Karachi nightlife",
    "Lahore night entertainment",
    "Islamabad clubs",
  ],
  locale: "en_PK",
};

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#articles", label: "Articles" },
  { href: "#resources", label: "Resources" },
  { href: "#cities", label: "Cities" },
  { href: "#faq", label: "FAQ" },
] as const;

export const CITIES = [
  {
    name: "Karachi",
    description:
      "Pakistan's largest metropolis offers the country's most diverse nightlife — rooftop lounges along the sea, live bands, and premium clubs in Clifton and DHA.",
  },
  {
    name: "Lahore",
    description:
      "Historic charm meets modern entertainment. Food streets alive past midnight, cultural concerts, and trendy lounges in Gulberg make Lahore unforgettable after dark.",
  },
  {
    name: "Islamabad",
    description:
      "The capital's hillside venues serve up Margalla-view rooftop dining, acoustic live sessions, and refined lounge experiences for every taste.",
  },
  {
    name: "Rawalpindi",
    description:
      "Rawalpindi's bustling street food culture and growing café scene give visitors an authentic, local flavor of Pakistani night entertainment.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is the best night entertainment in Pakistan?",
    answer:
      "It depends on the city. Karachi is known for clubs and beachside lounges, Lahore for food streets and cultural events, and Islamabad for upscale rooftop venues. Live music and late-night dining are popular everywhere.",
  },
  {
    question: "Which cities have the best nightlife?",
    answer:
      "Karachi, Lahore, and Islamabad lead Pakistan's nightlife scene. Each offers a distinct experience — from high-energy dance floors to quiet rooftop dinners under the stars.",
  },
  {
    question: "What time does nightlife start in Pakistan?",
    answer:
      "Most venues open around 8–9 PM and stay active until midnight or later on weekends. Food streets in Lahore and Karachi often get busiest after 10 PM.",
  },
  {
    question: "Is night entertainment in Pakistan safe for visitors?",
    answer:
      "Major cities have well-established entertainment districts. Stick to reputable venues, travel in groups, and use ride-hailing apps for a safe and enjoyable evening out.",
  },
] as const;
