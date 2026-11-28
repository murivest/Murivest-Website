/**
 * Shared types for the Sanity-driven careers page.
 * Used by the server route (GROQ fetch) and the client component (props).
 */

/** A single inline text span inside a portable-text block. */
export interface SanityTextChild {
  _type?: string;
  _key?: string;
  text?: string;
  marks?: string[];
}

/** Link annotation attached to a text span. */
export interface SanityMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

/** One portable-text block (paragraph, heading, list item, ...). */
export interface SanityBlock {
  _type?: string;
  _key?: string;
  style?: string;
  listItem?: 'bullet' | 'number' | string;
  level?: number;
  children?: SanityTextChild[];
  markDefs?: SanityMarkDef[];
}

/** Shape of the careers GROQ projection consumed by the page. */
export interface Career {
  _id: string;
  title: string;
  employmentType?: string;
  location?: string;
  summary?: string;
  compensation?: string;
  compensationNotes?: string;
  earningOpportunities?: string;
  responsibilities?: string[];
  requirements?: string[];
  aboutTheRole?: SanityBlock[] | null;
}
