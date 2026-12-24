// Skema isi situs. File di content/ memakai tipe ini lewat JSDoc, jadi editor memberi autocomplete
// dan `npm run typecheck` menandai field yang salah ketik.

/** case:<slug proyek> | xp:<id role> | file:/files/x.pdf | url:https://… */
export type ProofRef = `case:${string}` | `xp:${string}` | `file:${string}` | `url:${string}`;
/** 'YYYY-MM' */
export type YearMonth = `${number}-${string}`;

export interface Stat { value: string; label: string; note: string; proof?: ProofRef }
export interface ContactIntent { label: string; subject: string; body: string }
export interface Profile {
  name: string; fullName: string; role: string; intro: string;
  location: string; timeZone: string; availability: string; photo: string;
  aboutPhoto?: { src: string; caption: string };
  bio: string[]; stats: Stat[];
  contacts: { email: string; phone?: string; linkedin?: string; github?: string; instagram?: string };
  contactIntents: ContactIntent[];
  cvVersions: Record<'marketing' | 'tech', { label: string; title: string; summary: string }>;
  languages?: string[];
}

export interface ExperienceItem {
  id: string; company: string; short?: string; role: string; type: 'work' | 'org';
  period: string; start: YearMonth; end: YearMonth | null; location: string;
  points: string[]; tags?: string[]; photo?: string; photoCaption?: string;
}
export interface ExperienceGroup { id: string; title: string; subtitle: string; items: ExperienceItem[] }

export interface Chart {
  title: string; data: [string, number][];
  prefix?: string; suffix?: string; decimals?: number; format?: 'compact'; note?: string;
}
export interface CaseStudy {
  role: string; summary: string; challenge?: string;
  contributions?: string[]; results?: { value: string; label: string }[];
  charts?: Chart[]; gallery?: { src: string; caption: string }[]; links?: { label: string; href: string }[];
}
export interface Project {
  slug: string; kind: 'marketing' | 'tech'; title: string; category: string; year: string; result: string;
  description: string; cover?: string; live?: string; stack?: string[]; caseStudy: CaseStudy;
}

export interface Tool { icon?: string; name: string; note: string; kind?: 'code' }
export interface Skills { groups: { id: 'marketing' | 'tech' | 'soft'; title: string; items: string[] }[]; tools: Tool[] }

export interface Education { school: string; degree: string; period: string }
export interface Certificate { title: string; issuer: string; year: string; file?: string; link?: string }
export interface Achievement { title: string; issuer: string; year: string; proof?: ProofRef }
export interface ServiceTrack { focus: 'marketing' | 'tech'; label: string; lead: string; items: { title: string; text: string; proof: ProofRef }[] }

export interface Settings { siteUrl: string; vercelAnalytics?: boolean }
