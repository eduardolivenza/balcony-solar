// Shape of a text-only guide rendered by src/components/SimpleGuide.astro.
export interface SimpleGuideText {
  /** May use {year} (from src/lib/guides.ts). */
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  /** Same ids in every language. */
  sections: { id: string; h: string; p: string[]; link?: { path: string; label: string } }[];
  checklistHeading: string;
  checklist: string[];
  cta: string;
  sourcesHeading: string;
  sources: { href: string; label: string }[];
  /** Uses {date}. */
  updated: string;
}
