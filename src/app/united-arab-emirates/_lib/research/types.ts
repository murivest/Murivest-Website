/* ————————————————————————————————————————————————
   MURIVEST UAE — RESEARCH LIBRARY TYPES
   Structured, renderable article model. Content files
   (articles-a.ts … articles-j.ts) export RawArticle[]
   records; the renderer maps blocks to institutional
   layout components.
   ———————————————————————————————————————————————— */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "facts"; title?: string; items: { label: string; value: string }[] }
  | { type: "table"; title?: string; head: string[]; rows: string[][] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "note"; text: string };

export type ArticleCategory =
  | "Market Intelligence"
  | "RERA & Regulation"
  | "Land Department & Fees"
  | "Developers & Communities"
  | "Areas & Locations"
  | "Ownership & Titles"
  | "Finance & Mortgages"
  | "Guides";

export const CATEGORY_ORDER: ArticleCategory[] = [
  "Market Intelligence",
  "RERA & Regulation",
  "Land Department & Fees",
  "Developers & Communities",
  "Areas & Locations",
  "Ownership & Titles",
  "Finance & Mortgages",
  "Guides",
];

export const CATEGORY_DESCRIPTIONS: Record<ArticleCategory, string> = {
  "Market Intelligence":
    "Dubai and UAE market performance, transaction records and the numbers that move capital — sourced to the Dubai Land Department and official statistics.",
  "RERA & Regulation":
    "The Real Estate Regulatory Agency's framework: the Smart Rental Index, escrow protection, broker licensing and the rules that keep the market auditable.",
  "Land Department & Fees":
    "Dubai Land Department processes, transfer fees, trustee centres and title registration — the machinery beneath every valid transaction.",
  "Developers & Communities":
    "Master developers and their territories — Emaar, Nakheel, Meraas and the communities they build — read through an institutional lens.",
  "Areas & Locations":
    "District-by-district intelligence across Dubai and the Emirates: what drives demand, what drives yield, what drives risk.",
  "Ownership & Titles":
    "Freehold decrees, title deeds, Golden Visa eligibility and the legal architecture of owning property in the UAE.",
  "Finance & Mortgages":
    "Financing discipline: loan-to-value rules, rate environments, yields net of costs and the mathematics of leverage.",
  Guides:
    "Step-by-step process guides for buyers, sellers and tenants — costs, documentation and the order in which things must happen.",
};

/* One research article as authored by the content build (articles-a … articles-j). */
export type RawArticle = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  keywords: string[];
  date: string;
  readMinutes: number;
  body: Block[];
};
