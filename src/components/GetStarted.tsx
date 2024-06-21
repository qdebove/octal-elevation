import { useTranslations } from "next-intl";
import React from "react";
import DividerWithArrows from "./DividerWithArrows";

const GetStarted: React.FC = () => {
  const t = useTranslations("GET_STARTED");
  return (
    <section className="text-center py-16 px-4 relative min-h-screen flex flex-col justify-around z-10">
      <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-65 rounded-lg -z-10 animate-heartbeat"></div>

      <div className="container mx-auto flex flex-col items-center relative">
        <h2 className="text-4xl text-primary-500 font-extrabold mb-8 text-center">
          {t("TITLE")}
        </h2>
        <p className="text-lg text-secondary-600 mt-4 text-justify">
          {t("DESCRIPTION")}
        </p>

        <div className="py-16 flex md:flex-row flex-col px-4 relative">
          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-extrabold mb-8 text-primary-500">
              {t("HEADING_1")}
            </h3>
            <p className="text-secondary-600 mb-4 text-lg text-justify">
              {t("PARAGRAPH_1")}
            </p>
          </div>
          <DividerWithArrows />
          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-extrabold mb-8 text-primary-500">
              {t("HEADING_2")}
            </h3>
            <p className="text-secondary-600 mb-4 text-lg text-justify">
              {t("PARAGRAPH_2")}
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button className="mx-auto px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2">
            {t("BUTTON")}
          </button>
        </div>

      </div>
    </section>
  );
};

export default GetStarted;
