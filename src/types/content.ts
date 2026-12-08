// Shapes of all site content. The content itself lives in src/data/content.ts.
// Type-only file with no imports, so plain Node can load content.ts too.

type Month = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12";

/** Month and year as "YYYY-MM", e.g. "2025-02". */
export type YearMonth = `${number}-${Month}`;

/** A time span. `end` is "present" while it is still going on. */
export type Period = {
  readonly start: YearMonth;
  readonly end: YearMonth | "present";
};

/** A big number with its label, e.g. { value: "7,021", label: "text chunks indexed" }. */
export type Stat = {
  readonly value: string;
  readonly label: string;
  /** Featured project the number belongs to (hero stats show its name). */
  readonly projectId?: string;
  /** How the number was measured, e.g. "20% held-out test set" (shown in More projects). */
  readonly method?: string;
};

/** A square photo with its real pixel size (the validator checks it). */
export type Photo = {
  /** Path under public/, e.g. "/images/about/arif-khan.webp". */
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
};

export type SiteMeta = {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly language: string;
};

/** One navbar link. `id` is the section's anchor id (lowercase slug). */
export type NavItem = { readonly id: string; readonly label: string };

/** A file under public/ that the browser downloads. */
export type CvLink = { readonly href: string; readonly fileName: string };

export type Profile = {
  readonly name: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly location: string;
  /** Shown after the location, e.g. "UTC+5". */
  readonly timezone: string;
  readonly availability: string;
  /** About section: 2-4 short paragraphs (130 words at most). */
  readonly about: readonly string[];
  /** Portrait for the About section, shown as a circle. */
  readonly photo: Photo;
  /** Heading of the contact section. */
  readonly contactHeading: string;
  /** 1-2 sentences for the contact section. */
  readonly contactMessage: string;
  /** Year the person started building AI/ML projects. */
  readonly buildingSince: number;
  readonly email: string;
  readonly links: {
    readonly github: string;
    readonly linkedin: string;
    readonly cv: CvLink;
  };
  /** Headline numbers for the hero section. */
  readonly stats: readonly Stat[];
  /** Featured project ids shown as tabs in the hero "How it works" card, in order (1-3). */
  readonly heroProjects: readonly string[];
};

export type ProjectImage = {
  /** Path under public/, e.g. "/images/projects/neuroai/01-mri-viewer.webp". */
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  /** Real pixel size of the file; the validator checks it. */
  readonly width: number;
  readonly height: number;
};

export type ProjectVideo = {
  readonly youtubeId: string;
  readonly title: string;
};

/** A private repo cannot have a URL (`url?: never` makes that a type error). */
export type ProjectRepo =
  | { readonly visibility: "public"; readonly url: string }
  | { readonly visibility: "private"; readonly note: string; readonly url?: never };

/**
 * featured = the main case studies, other = smaller complete projects,
 * learning = practice repositories.
 */
export type ProjectTier = "featured" | "other" | "learning";

export type Project = {
  /** Lowercase URL slug, unique. Also the image folder name. */
  readonly id: string;
  readonly title: string;
  /** Short name for tight places (hero stat chips). Falls back to the title. */
  readonly shortTitle?: string;
  readonly subtitle: string;
  readonly tier: ProjectTier;
  /** Sort order inside the tier. */
  readonly order: number;
  /** 1-2 sentences for cards. */
  readonly summary: string;
  /** Why the project exists. Required for featured and other. */
  readonly problem?: string;
  /** The person's role. Required for featured and other. */
  readonly role?: string;
  /** Required for featured. Leave out when the real dates are unknown. */
  readonly period?: Period;
  readonly metrics: readonly Stat[];
  readonly highlights: readonly string[];
  /** Ordered steps, for the diagram in the project detail view. */
  readonly architecture?: readonly string[];
  readonly tech: readonly string[];
  readonly images: readonly ProjectImage[];
  /** Index in `images` of the cover (home row and video poster). Default 0. */
  readonly coverIndex?: number;
  readonly video?: ProjectVideo;
  readonly repo: ProjectRepo;
  readonly demoUrl?: string;
};

/** One design choice and the reason for it (case-study page). */
export type Decision = {
  readonly title: string;
  /** 1-3 sentences, at most 300 characters. */
  readonly why: string;
};

/** Case-study-only text for a featured project (src/data/caseStudies.ts, keyed by project id). */
export type CaseStudyDetails = {
  /** Shown in "At a glance", e.g. "In production" or "Completed". */
  readonly status: string;
  /** One shared line under the Results heading (e.g. what Dice means). */
  readonly resultsNote?: string;
  /** One-line meaning of a result, keyed by the metric's exact `label`. */
  readonly definitions?: Readonly<Record<string, string>>;
  /** 2-3 items. */
  readonly decisions?: readonly Decision[];
  /** 1-2 items. */
  readonly improvements?: readonly string[];
};

export type Experience = {
  readonly role: string;
  readonly organization: string;
  readonly location: string;
  readonly employmentType: string;
  readonly period: Period;
  readonly highlights: readonly string[];
  readonly tech: readonly string[];
};

export type Education = {
  readonly degree: string;
  readonly institution: string;
  readonly period: Period;
  readonly grade: string;
};

export type TimelineItem = {
  readonly year: number;
  readonly title: string;
  readonly description: string;
};

export type SkillGroup = {
  readonly name: string;
  readonly items: readonly string[];
};

export type SiteContent = {
  readonly site: SiteMeta;
  readonly profile: Profile;
  readonly navigation: readonly NavItem[];
  readonly projects: readonly Project[];
  readonly experience: readonly Experience[];
  readonly education: readonly Education[];
  readonly timeline: readonly TimelineItem[];
  readonly skills: readonly SkillGroup[];
};
