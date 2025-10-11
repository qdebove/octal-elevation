import Link from "next/link";
import React from "react";

type ErrorMessages = {
  DESCRIPTION?: string;
  RETURN_HOME?: string;
};

type Custom404Props = {
  messages?: Record<string, unknown>;
};

const Custom404: React.FC<Custom404Props> = ({ messages }) => {
  const translations = (messages?.["404"] as ErrorMessages) ?? {};
  return (
    <div className="min-h-screen bg-defaultBackground flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold mb-4 text-title">404</h1>
      <p className="text-2xl mb-8 text-subTitle text-center">
        {translations.DESCRIPTION ?? "Sorry, the page you are looking for does not exist."}
      </p>
      <Link
        className="bg-button text-white px-4 py-2 rounded hover:bg-buttonHover"
        href="/"
      >
        {translations.RETURN_HOME ?? "Return to Homepage"}
      </Link>
    </div>
  );
};

export default Custom404;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../messages/${context.locale}.json`)).default,
      locale: context.locale,
    },
  };
}
