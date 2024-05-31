import GlobalLayout from "@/components/GlobalLayout";
import { Analytics } from '@vercel/analytics/react';
import { NextIntlClientProvider } from "next-intl";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [locale, setLocale] = useState<string>("en");

  useEffect(() => {
    if (router.isReady) {
      setLocale(router.locale || "en");
    }
  }, [router.locale, router.isReady]);

  const timezone = useMemo(() => {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }, []);

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={pageProps.messages}
      timeZone={timezone}
    >
      <GlobalLayout>
        <Component {...pageProps} />
        <Analytics />
      </GlobalLayout>
    </NextIntlClientProvider>
  );
}

export default MyApp;
