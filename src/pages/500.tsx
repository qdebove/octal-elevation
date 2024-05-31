import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const Custom500: React.FC = () => {
  const t = useTranslations("500");
  return (
    <div className="min-h-screen bg-defaultBackground flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold mb-4 text-title">500</h1>
      <p className="text-2xl mb-8 text-subTitle text-center">
        {t("DESCRIPTION")}
      </p>
      <Link
        className="bg-button text-white px-4 py-2 rounded hover:bg-buttonHover"
        href="/"
      >
        {t("RETURN_HOME")}
      </Link>
    </div>
  );
};

export default Custom500;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../messages/${context.locale}.json`)).default,
    },
  };
}
