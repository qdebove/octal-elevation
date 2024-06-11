import { useTranslations } from "next-intl";
import React from "react";

const GetStarted: React.FC = () => {
  const t = useTranslations("GET_STARTED");
  return (
    <section className="container mx-auto text-center py-16 px-4 relative pastel-decorations-2">
      <h2 className="text-4xl text-primary-500 font-extrabold mb-8 text-center">
        {t("TITLE")}
      </h2>
      <p className="text-lg text-secondary-600 mt-4 text-justify">
        {t("DESCRIPTION")}
      </p>
      <div className="mt-8 flex justify-center">
        <button className="mt-16 mx-auto px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2">
          {t("BUTTON")}
        </button>
      </div>
    </section>
  );
};

export default GetStarted;
