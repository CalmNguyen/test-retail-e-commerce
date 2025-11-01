// lib/i18n.ts
export const locales = ["en", "vi"] as const;
export type Locale = typeof locales[number];

export const defaultLocale: Locale = "en";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export const normalize = (p: string) => {
  if (!p) return "/";
  if (!p.startsWith("/")) p = `/${p}`;
  return p !== "/" ? p.replace(/\/+$/, "") : "/";
};

export const stripLang = (pathname: string) =>
  normalize(pathname).replace(/^\/(en|vi)(?=\/|$)/, "") || "/";

export const withLang = (href: string, lang?: Locale) =>
  normalize(`/${lang}${normalize(href)}`);