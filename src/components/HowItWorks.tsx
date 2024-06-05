import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";

const HowItWorks: React.FC = () => {
  const t = useTranslations("HOW_IT_WORKS");

  return (
    <section className="px-4 py-16 bg-secondBackground">
      <div className="container mx-auto flex flex-col items-center relative">
        <h2 className="text-4xl font-extrabold mb-8 text-title">
          {t("TITLE")}
        </h2>

        <Image
          src="/images/therapeutic_benefits_no_background.png"
          alt="Therapeutic Benefits"
          width={200}
          height={200}
        />

        <p className="text-lg text-subTitle mt-4 text-justify">
          {t("PARAGRAPH_1")}
        </p>
        <p className="text-lg text-subTitle mt-4 text-justify">
          {t("PARAGRAPH_2")}
        </p>

        <button className="mt-8 px-6 py-2 bg-button text-background font-bold rounded hover:bg-buttonHover">
          {t("LEARN_MORE")}
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
