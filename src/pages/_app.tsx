import Layout from "@/components/GlobalLayout";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { AppProps } from "next/app";
import Head from "next/head";
import type { AbstractIntlMessages } from "next-intl";
import { IntlProvider } from "use-intl";
import { useRouter } from "next/router";
import "../styles/globals.css";

type IntlPageProps = {
  messages?: AbstractIntlMessages;
};

function MyApp({ Component, pageProps }: AppProps<IntlPageProps>) {
  const router = useRouter();
  const { messages } = pageProps;
  return (
    <IntlProvider
      locale={router.locale ?? router.defaultLocale ?? "en"}
      messages={(messages ?? {}) as AbstractIntlMessages}
    >
      <div className="antialiased">
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content="#030712" />
        </Head>
        <ThemeProvider>
          <Layout>
            <Component {...(pageProps as AppProps["pageProps"])} />
          </Layout>
        </ThemeProvider>
      </div>
    </IntlProvider>
  );
}

export default MyApp;
