import { type NextRequest, NextResponse } from "next/server";
import { localeHeader, locales, localizePath, splitLocalePath } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { locale, pathname } = splitLocalePath(request.nextUrl.pathname);
  const canonicalUrl = request.nextUrl.clone();
  canonicalUrl.pathname = pathname;

  if (locale === "nl" && pathname !== request.nextUrl.pathname) {
    return NextResponse.redirect(canonicalUrl);
  }

  const headers = new Headers(request.headers);
  headers.set(localeHeader, locale);
  const options = { request: { headers } };
  const response = locale === "en"
    ? NextResponse.rewrite(canonicalUrl, options)
    : NextResponse.next(options);

  if (request.headers.get("accept")?.includes("text/html")) {
    const alternates = locales.map((language) => {
      const url = canonicalUrl.clone();
      url.pathname = localizePath(pathname, language);
      return `<${url.href}>; rel="alternate"; hreflang="${language}"`;
    });
    response.headers.set("Link", alternates.join(", "));
  }

  return response;
}

export const config = {
  matcher: ["/((?!(?:nl/|en/)?(?:api(?:/|$)|_next(?:/|$)|favicon\\.ico$)).*)"],
};
