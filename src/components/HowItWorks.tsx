import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import { FaArrowDown } from "react-icons/fa";

const HowItWorks: React.FC = () => {
  const t = useTranslations("HOW_IT_WORKS");

  return (
    <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center z-10">
      <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-65 rounded-lg -z-10 animate-heartbeat"></div>
      <div className="container mx-auto flex flex-col items-center relative pastel-decorations-2">
        <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
          {t("TITLE")}
        </h2>

        <div className="flex flex-col justify-around items-center p-4 mt-4 md:flex-row md:items-center md:space-x-4">
          <Image
            width={200}
            height={200}
            src="/images/transparent_circle_how_it_works_1.png"
            alt="Illustration 1"
            className="mb-4 w-1/4 md:order-1"
          />
          <p className="text-lg text-secondary-600 text-justify md:w-1/2 md:order-2 md:pl-4">
            {t("PARAGRAPH_1")}
          </p>
        </div>

        <div className="flex flex-col justify-around items-center p-4 mt-4 md:flex-row md:items-center md:space-x-4">
          <Image
            width={200}
            height={200}
            src="/images/transparent_how_it_works_2.png"
            alt="Illustration 2"
            className="mb-4 w-1/4 md:order-2"
          />
          <p className="text-lg text-secondary-600 text-justify md:w-1/2 md:order-1 md:pr-4">
            {t("PARAGRAPH_2")}
          </p>
        </div>

        <div className="flex flex-col justify-around items-center p-4 mt-4 md:flex-row md:items-center md:space-x-4">
          <Image
            width={200}
            height={200}
            src="/images/transparent_how_it_works_3.png"
            alt="Illustration 3"
            className="mb-4 w-1/4 md:order-1"
          />
          <p className="text-lg text-secondary-600 text-justify md:w-1/2 md:order-2 md:pl-4">
            {t("PARAGRAPH_3")}
          </p>
        </div>

        <button className="mt-8 px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2">
          <span>{t("LEARN_MORE")}</span>
          <FaArrowDown />
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
