import { useTranslations } from "next-intl";
import React from "react";

const HomeImage: React.FC = () => {
  const t = useTranslations("HOME_IMAGE");

  return (
    <header className="relative  h-[500px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/home_background.png" }}
      ></div>
      <div className="relative container mx-auto px-4 py-16 flex justify-center items-center">
        <div className="text-center">
          <div className="text-title text-5xl font-bold mb-4">{t("TITLE")}</div>
          <p className="text-black text-xl font-bold mb-8">
            {t("DESCRIPTION")}
          </p>
        </div>
      </div>
    </header>
  );
};

export default HomeImage;
