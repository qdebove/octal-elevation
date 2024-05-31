// middleware.ts

// ...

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
  const { headers, url, redirect } = request;
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.includes("/api/") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  console.log(`pathnameHasLocale: ${pathnameHasLocale}`);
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

/*import { NextRequest, NextResponse } from "next/server";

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

export function middleware(req: NextRequest) {
  const { headers } = req;
  const { pathname, searchParams, locale, basePath } = req.nextUrl;
  console.log(
    `pathname: ${pathname}, searchParams: ${searchParams}, locale: ${locale}, basePath: ${basePath}`
  );
  if (
    req.nextUrl.pathname.startsWith("/_next") ||
    req.nextUrl.pathname.includes("/api/") ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return NextResponse.next();
  }

  // Extract locale from the path
  const pathLocale = pathname.split("/")[1];

  if (!SUPPORTED_LOCALES.includes(pathLocale)) {
    // If no locale in path, try to get it from the Accept-Language header
    const acceptLanguage = headers.get("accept-language");
    const userLocale = getLocaleFromAcceptLanguage(acceptLanguage);

    // Redirect to the same path with detected or default locale
    const newUrl = new URL(`/${userLocale}${pathname}`, req.url);
    newUrl.search = searchParams.toString(); // Preserve query params

    return NextResponse.redirect(newUrl);
  }

  // If locale is included in the path, continue as normal
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!api|_next|.*\\..*).*)",
};*/

/*import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

export async function middleware(req: NextRequest) {
  if (
    req.nextUrl.pathname.startsWith("/_next") ||
    req.nextUrl.pathname.includes("/api/") ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return;
  }

  if (req.nextUrl.locale === "default") {
    const locale = req.cookies.get("NEXT_LOCALE")?.value || "en";

    return NextResponse.redirect(
      new URL(`/${locale}${req.nextUrl.pathname}${req.nextUrl.search}`, req.url)
    );
  }
}*/
