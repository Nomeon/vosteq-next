"use client";

import NextLink from "next/link";
import { createContext, useContext, type ComponentProps } from "react";
import { localizePath, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>("nl");

export const LocaleProvider = LocaleContext.Provider;

export function useLocale() {
  return useContext(LocaleContext);
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

export function Link({ href, ...props }: LinkProps) {
  const locale = useLocale();
  return <NextLink {...props} href={localizePath(href, locale)} />;
}
