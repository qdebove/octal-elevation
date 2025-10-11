import Link from "next/link";
import React from "react";

type ErrorMessages = {
  DESCRIPTION?: string;
  RETURN_HOME?: string;
};

type Custom500Props = {
  messages?: Record<string, unknown>;
};

const Custom500: React.FC<Custom500Props> = ({ messages }) => {
  const translations = (messages?.["500"] as ErrorMessages) ?? {};
  return (
    <div className="min-h-screen bg-defaultBackground flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold mb-4 text-title">500</h1>
      <p className="text-2xl mb-8 text-subTitle text-center">
        {translations.DESCRIPTION ?? "Sorry, something went wrong on our end."}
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

export default Custom500;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../messages/${context.locale}.json`)).default,
      locale: context.locale,
    },
  };
}
