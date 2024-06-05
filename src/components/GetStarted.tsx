import { useTranslations } from "next-intl";
import React from "react";

const GetStarted: React.FC = () => {
  const t = useTranslations("GET_STARTED");
  return (
    <section className="container mx-auto text-center py-16 px-4 relative">
      <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
        {t("TITLE")}
      </h2>
      <p className="text-lg text-subTitle mt-4 text-justify">
        {t("DESCRIPTION")}
      </p>
      <div className="mt-8 flex justify-center">
        <button className="px-6 py-2 bg-button text-background font-bold rounded hover:bg-buttonHover">
          {t("BUTTON")}
        </button>
      </div>
    </section>
  );
};

export default GetStarted;
