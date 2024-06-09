import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap"
          rel="stylesheet"
        />
        <meta
          name="description"
          content="Experience the power of Octal Elevation with music designed for meditation, energy healing, and holistic healthcare."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="font-quicksand min-h-screen bg-defaultBackground">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
