import { useTranslations } from "next-intl";
import React from "react";
import DividerWithArrows from "./DividerWithArrows";

const GetStarted: React.FC = () => {
  const t = useTranslations("GET_STARTED");
  return (
    <section className="container mx-auto text-center py-16 px-4 relative min-h-screen flex flex-col justify-around">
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
    </section>
  );
};

export default GetStarted;
