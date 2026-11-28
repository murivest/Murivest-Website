/* ————————————————————————————————————————————————
   MURIVEST UAE — RESEARCH LIBRARY AGGREGATOR
   Merges the nine content clusters into one indexed
   library with category, chronological and related
   article helpers. All content is static — no database.
   ———————————————————————————————————————————————— */

import { ARTICLES_A } from "./articles-a";
import { ARTICLES_B } from "./articles-b";
import { ARTICLES_C } from "./articles-c";
import { ARTICLES_D } from "./articles-d";
import { ARTICLES_E } from "./articles-e";
import { ARTICLES_F } from "./articles-f";
import { ARTICLES_G } from "./articles-g";
import { ARTICLES_H } from "./articles-h";
import { ARTICLES_I } from "./articles-i";
import { EXTENSIONS_X1 } from "./extensions-x1";
import { EXTENSIONS_X2 } from "./extensions-x2";
import { EXTENSIONS_X3 } from "./extensions-x3";
import { EXTENSIONS_X4 } from "./extensions-x4";
import { EXTENSIONS_X5 } from "./extensions-x5";
import { EXTENSIONS_X6 } from "./extensions-x6";
import { EXTENSIONS_X7 } from "./extensions-x7";
import { EXTENSIONS_X8 } from "./extensions-x8";
import { EXTENSIONS_X9 } from "./extensions-x9";
import { EXTENSIONS_X10 } from "./extensions-x10";
import { CATEGORY_ORDER, type ArticleCategory, type Block, type RawArticle } from "./types";

export type { RawArticle, Block, ArticleCategory } from "./types";
export { CATEGORY_ORDER, CATEGORY_DESCRIPTIONS } from "./types";

const CLUSTERS = [
  ARTICLES_A,
  ARTICLES_B,
  ARTICLES_C,
  ARTICLES_D,
  ARTICLES_E,
  ARTICLES_F,
  ARTICLES_G,
  ARTICLES_H,
  ARTICLES_I,
];

/* Continuation content (extensions-x1 … extensions-x10) — inserted before
   each article's FAQ so the reading flow stays: analysis, deepening
   sections, questions, disclosure note. */
const EXTENSIONS: Record<string, Block[]> = {
  ...EXTENSIONS_X1,
  ...EXTENSIONS_X2,
  ...EXTENSIONS_X3,
  ...EXTENSIONS_X4,
  ...EXTENSIONS_X5,
  ...EXTENSIONS_X6,
  ...EXTENSIONS_X7,
  ...EXTENSIONS_X8,
  ...EXTENSIONS_X9,
  ...EXTENSIONS_X10,
};

export function bodyWordCount(body: Block[]): number {
  return body.reduce((n, b) => {
    if (b.type === "p" || b.type === "h2" || b.type === "h3" || b.type === "note") return n + b.text.split(/\s+/).length;
    if (b.type === "list") return n + b.items.join(" ").split(/\s+/).length;
    if (b.type === "facts") return n + b.items.reduce((k, i) => k + i.value.split(/\s+/).length, 0);
    if (b.type === "table") return n + b.rows.flat().join(" ").split(/\s+/).length;
    if (b.type === "faq") return n + b.items.reduce((k, i) => k + (i.q + " " + i.a).split(/\s+/).length, 0);
    return n;
  }, 0);
}

function withExtension(a: RawArticle): RawArticle {
  const ext = EXTENSIONS[a.slug];
  if (!ext || ext.length === 0) return a;
  const faqIdx = a.body.map((b) => b.type).lastIndexOf("faq");
  const at = faqIdx === -1 ? a.body.length : faqIdx;
  const body = [...a.body.slice(0, at), ...ext, ...a.body.slice(at)];
  const w = bodyWordCount(body);
  return { ...a, body, readMinutes: Math.max(3, Math.round(w / 200)) };
}

export const ARTICLES: RawArticle[] = CLUSTERS.flat()
  .map(withExtension)
  .sort(
    (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)
  );

export function getArticle(slug: string): RawArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticleSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}

export function getCategoryCounts(): { category: ArticleCategory; count: number }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    count: ARTICLES.filter((a) => a.category === category).length,
  }));
}

export function getByCategory(category: ArticleCategory): RawArticle[] {
  return ARTICLES.filter((a) => a.category === category);
}

/** Latest N articles, optionally excluding one. */
export function getLatest(n: number, excludeSlug?: string): RawArticle[] {
  return ARTICLES.filter((a) => a.slug !== excludeSlug).slice(0, n);
}

/** Related articles: same category first, then most recent others. */
export function getRelated(slug: string, n = 3): RawArticle[] {
  const current = getArticle(slug);
  if (!current) return getLatest(n);
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== slug && a.category === current.category
  );
  const others = ARTICLES.filter(
    (a) => a.slug !== slug && a.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, n);
}

/** Format an ISO date for display: 24 November 2026. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

export const LIBRARY_STATS = {
  total: ARTICLES.length,
  categories: CATEGORY_ORDER.length,
  words: ARTICLES.reduce((acc, a) => acc + bodyWordCount(a.body), 0),
};
