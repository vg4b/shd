import { useEffect } from 'react';
import { Language } from '../i18n/translations';

export const SITE_URL = 'https://slevy-hosting-domeny.cz';
export const LANGUAGES: Language[] = ['cs', 'en', 'pl', 'sk', 'de', 'it'];

const LOCALES: Record<Language, string> = {
  cs: 'cs_CZ',
  en: 'en_US',
  pl: 'pl_PL',
  sk: 'sk_SK',
  de: 'de_DE',
  it: 'it_IT',
};

/** Absolute URL of a route (without language prefix) in the given language. */
export const pageUrl = (path: string, language: Language): string => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const prefix = language === 'cs' ? '' : `/${language}`;
  return `${SITE_URL}${prefix}/${clean ? `${clean}/` : ''}`;
};

interface SeoOptions {
  title: string;
  description: string;
  /** Route without language prefix, e.g. "hosting-ai" or "" for the homepage. */
  path: string;
  language: Language;
  /** Language of the canonical URL; defaults to `language`. */
  canonicalLanguage?: Language;
  /** Emit hreflang alternates for all languages (false for single-language content). */
  alternates?: boolean;
}

const upsert = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const meta = (key: 'name' | 'property', name: string) => () => {
  const el = document.createElement('meta');
  el.setAttribute(key, name);
  return el;
};

/**
 * Sets title, description, canonical, Open Graph and hreflang tags.
 * The build-time prerender serializes the result into static HTML,
 * so these tags are what crawlers without JavaScript see.
 */
export const useSeo = ({
  title,
  description,
  path,
  language,
  canonicalLanguage,
  alternates = true,
}: SeoOptions): void => {
  useEffect(() => {
    const canonicalUrl = pageUrl(path, canonicalLanguage ?? language);

    document.title = title;
    document.documentElement.lang = language;

    upsert('meta[name="description"]', meta('name', 'description'), 'content', description);
    upsert(
      'link[rel="canonical"]',
      () => {
        const el = document.createElement('link');
        el.setAttribute('rel', 'canonical');
        return el;
      },
      'href',
      canonicalUrl
    );
    upsert('meta[property="og:title"]', meta('property', 'og:title'), 'content', title);
    upsert('meta[property="og:description"]', meta('property', 'og:description'), 'content', description);
    upsert('meta[property="og:url"]', meta('property', 'og:url'), 'content', canonicalUrl);
    upsert('meta[property="og:locale"]', meta('property', 'og:locale'), 'content', LOCALES[language]);
    upsert('meta[name="twitter:title"]', meta('name', 'twitter:title'), 'content', title);
    upsert('meta[name="twitter:description"]', meta('name', 'twitter:description'), 'content', description);
    upsert('meta[name="twitter:url"]', meta('name', 'twitter:url'), 'content', canonicalUrl);

    // Rebuild hreflang links so they always match the current page
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (alternates) {
      [...LANGUAGES, 'x-default' as const].forEach((lang) => {
        const el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', lang);
        el.setAttribute('href', pageUrl(path, lang === 'x-default' ? 'cs' : lang));
        document.head.appendChild(el);
      });
    }
  }, [title, description, path, language, canonicalLanguage, alternates]);
};

/** Localized "month year" (e.g. "prosinec 2026") used in titles to signal freshness. */
export const currentMonthLabel = (language: Language): string =>
  new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' }).format(new Date());
