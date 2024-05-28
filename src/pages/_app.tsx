import GlobalLayout from "@/components/GlobalLayout";
import { NextIntlClientProvider } from "next-intl";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useMemo } from "react";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const timezone = useMemo(() => {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }, []);

  return (
    <NextIntlClientProvider
      locale={router.locale}
      messages={pageProps.messages}
      timeZone={timezone}
    >
      <GlobalLayout>
        <Component {...pageProps} />
      </GlobalLayout>
    </NextIntlClientProvider>
  );
}

export default MyApp;
