export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const localeHeader = "x-language-tag";

export function splitLocalePath(pathname: string): { locale: Locale; pathname: string } {
  const prefix = locales.find((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));

  return {
    locale: prefix ?? "nl",
    pathname: prefix ? pathname.slice(prefix.length + 1) || "/" : pathname,
  };
}

export function localizePath(path: string, locale: Locale) {
  if (locale === "nl" || !path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return path === "/" ? "/en" : `/en${path}`;
}
