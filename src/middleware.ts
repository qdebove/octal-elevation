import { NextRequest, NextResponse } from "next/server";

const DEFAULT_LOCALE = "en";
const SUPPORTED_LOCALES = ["en", "fr"];
const PUBLIC_FILE = /\.(.*)$/;

function getLocaleFromAcceptLanguage(header: string | null): string {
  if (!header) return DEFAULT_LOCALE;

  const locales = header.split(",").map((lang) => lang.split(";")[0].trim());
  for (const locale of locales) {
    if (SUPPORTED_LOCALES.includes(locale)) {
      return locale;
    }
  }

  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { headers, url } = request;
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.includes("/api/") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale =
    SUPPORTED_LOCALES.some(
      (locale) =>
        pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    ) || url.split("/").some((part) => SUPPORTED_LOCALES.includes(part));

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  const acceptLanguage = headers.get("accept-language");
  const userLocale = getLocaleFromAcceptLanguage(acceptLanguage);
  request.nextUrl.pathname = `/${userLocale}${pathname}`;
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next|fr|en)[^.]*)",
    // Optional: only run on root (/) URL
    "/",
  ],
};
