import { headers } from "next/headers";
import { localeHeader, type Locale } from "./i18n";

export async function getLocale(): Promise<Locale> {
  return (await headers()).get(localeHeader) === "en" ? "en" : "nl";
}
