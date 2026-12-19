import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Lang = 'en' | 'bg';
export type PageId = 'about' | 'democide';

export type SiteSettings = {
  brandName: string;
  brandMark: string;
  archiveUrl: string;
  aboutSourceUrl: string;
  democideSourceUrl: string;
  sponsorName: string;
  sponsorUrl: string;
  sponsorLabel: string;
  footerLanguages: string;
};

export type UiCopy = {
  entryId: string;
  language: Lang;
  languageName: string;
  project: string;
  languageLabel: string;
  skipToContent: string;
  navAria: string;
  navDemocide: string;
  navAbout: string;
  footer: string;
};

export type HomepageCopy = {
  entryId: string;
  language: Lang;
  title: string;
  eyebrow: string;
  heading: string;
  headingAccent: string;
  intro: string;
  visit: string;
  learn: string;
  artTop: string;
  artTitle: string;
  artMiddle: string;
  artLast: string;
  artLeft: string;
  artRight: string;
  aboutLabel: string;
  aboutTitle: string;
  aboutText: string;
  nextLabel: string;
  nextTitle: string;
  nextIntro: string;
  step1Title: string;
  step1Text: string;
  step2Title: string;
  step2Text: string;
  step3Title: string;
  step3Text: string;
  sourceLabel: string;
  sourceTitle: string;
  sourceText: string;
  sourceButton: string;
};

export type PageSection = {
  heading: string;
  body: string;
};

export type PageCopy = {
  entryId: string;
  language: Lang;
  page: PageId;
  title: string;
  documentTitle: string;
  eyebrow: string;
  intro: string;
  sections: PageSection[];
  sourceLabel: string;
  sourceTitle: string;
  sourceButton: string;
};

export type PrefaceCopy = {
  entryId: string;
  language: Lang;
  eyebrow: string;
  title: string;
  attribution: string;
  editorialNote: string;
  body: string;
};

function readJson<T>(relativePath: string): T {
  return JSON.parse(readFileSync(join(process.cwd(), relativePath), 'utf8')) as T;
}

export function getSettings(): SiteSettings {
  return readJson<SiteSettings>('src/content/settings.json');
}

export function getUi(lang: Lang): UiCopy {
  return readJson<UiCopy>(`src/content/ui/${lang}.json`);
}

export function getHomepage(lang: Lang): HomepageCopy {
  return readJson<HomepageCopy>(`src/content/homepage/${lang}.json`);
}

export function getPage(lang: Lang, page: PageId): PageCopy {
  return readJson<PageCopy>(`src/content/pages/${page}-${lang}.json`);
}

export function getPreface(lang: Lang): PrefaceCopy {
  return readJson<PrefaceCopy>(`src/content/prefaces/${lang}.json`);
}
