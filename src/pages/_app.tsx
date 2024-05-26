import GlobalLayout from "@/components/GlobalLayout";
import { NextIntlClientProvider } from "next-intl";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <NextIntlClientProvider
      locale={router.locale}
      messages={pageProps.messages}
    >
      <GlobalLayout>
        <Component {...pageProps} />
      </GlobalLayout>
    </NextIntlClientProvider>
  );
}

export default MyApp;
