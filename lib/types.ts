export type Lang = "en" | "id";

/** A piece of copy that exists in both languages. */
export type Localized = {
  en: string;
  id: string;
};

export type Collaborator = {
  label: Localized;
  description: Localized;
};

export type Iteration = {
  title: Localized;
  body: Localized;
};

export type Sketch = {
  label: Localized;
};

export type Project = {
  slug: string;
  num: string;
  kind: Localized;
  title: string;
  metaShort: string;
  tags: string[];
  tagline: Localized;
  blurb: Localized;
  heroSlotLabel: string;
  gridSlotLabel: string;
  externalLink: { href: string; label: Localized };
  meta: {
    role: Localized;
    company: string;
    period: string;
    scope: Localized;
  };
  overview: Localized;
  role: Localized;
  team: Collaborator[];
  explore: Localized;
  sketches: Sketch[];
  iterations: Iteration[];
  handoff: Localized;
  deliverables: Localized[];
  reflection: Localized;
};

export type ProcessStep = {
  number: string;
  title: Localized;
  description: Localized;
};

export type TimelineEntry = {
  dates: Localized;
  role: Localized;
  description: Localized;
};

export type SkillGroup = {
  category: Localized;
  content: Localized;
};

export type Exploration = {
  slotLabel: Localized;
  title: Localized;
  description: Localized;
};

export type WritingPost = {
  date: string;
  title: Localized;
  excerpt: Localized;
  readTime: string;
  href: string;
};
