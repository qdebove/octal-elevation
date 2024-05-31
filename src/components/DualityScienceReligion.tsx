import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const DualityScienceReligion: React.FC = () => {
  const t = useTranslations("DUALITY_SCIENCE_RELIGION");
  return (
    <section className="mx-auto container px-4 p-16">
      <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
        {t("TITLE")}
      </h2>

      <div className="flex flex-col justify-start md:flex-row items-center mb-16">
        <div className="w-1/3 md:max-w-48 mb-4 md:mb-0">
          <img
            src="/images/home-science.png"
            alt="Science"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2 md:pl-8 flex flex-col">
          <p className="text-text mb-4 text-justify">{t("SCIENCE_TEXT")}</p>
          <Link
            href="/science"
            className="bg-button text-background px-4 py-2 rounded hover:bg-buttonHover self-center md:self-start"
          >
            {t("MORE_INFO")}
          </Link>
        </div>
      </div>

      <div className="flex flex-col justify-end md:flex-row items-center">
        <div className="w-full md:w-1/2 md:pr-8 order-last md:order-first flex flex-col">
          <p className="text-text mb-4 text-justify">{t("RELIGION_TEXT")}</p>
          <Link
            href="/religion"
            className="bg-button text-background px-4 py-2 rounded hover:bg-buttonHover self-center md:self-end"
          >
            {t("MORE_INFO")}
          </Link>
        </div>
        <div className="w-1/3 md:max-w-48 mb-4 md:mb-0">
          <img
            src="/images/home-religion.png"
            alt="Religion"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>

      <div className="flex flex-col justify-start md:flex-row items-center mt-16">
        <div className="w-1/3 md:max-w-48 mb-4 md:mb-0">
          <img
            src="/images/home-medicine.png"
            alt="Duality"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2 md:pl-8 flex flex-col">
          <p className="text-text mb-4 text-justify">
            {t("MEDICINE_PSYCHOLOGY_TEXT")}
          </p>
          <Link
            href="/med-and-psy"
            className="bg-button text-background px-4 py-2 rounded hover:bg-buttonHover self-center md:self-start"
          >
            {t("MORE_INFO")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DualityScienceReligion;
