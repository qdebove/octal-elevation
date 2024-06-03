import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="description" content="Experience the power of Octal Elevation with music designed for meditation, energy healing, and holistic healthcare." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="font-cormorant min-h-screen bg-defaultBackground">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}