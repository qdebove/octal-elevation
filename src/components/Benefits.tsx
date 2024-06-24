import { useTranslations } from "next-intl";
import React, { useMemo } from "react";
import { FaArrowDown, FaSpa } from "react-icons/fa";
import { GiHealing, GiMeditation, GiTreeGrowth } from "react-icons/gi";

const Benefits: React.FC = () => {
  const t = useTranslations("BENEFITS");
  const data = useMemo(
    () => [
      [<GiMeditation size={24} key={0} />, <GiMeditation size={24} key={1} />],
      [<FaSpa size={24} key={2} />, <FaSpa size={24} key={3} />],
      [<GiHealing size={24} key={4} />, <GiHealing size={24} key={5} />],
      [<GiTreeGrowth size={24} key={6} />, <GiTreeGrowth size={24} key={7} />],
    ],
    []
  );

  return (
    <section className="relative px-4 py-16 container mx-auto min-h-screen flex flex-col justify-around">
      <div className="absolute left-0 right-0 top-0 bottom-0 bg-white opacity-75 rounded-lg -z-10"></div>
      <div className="container mx-auto relative pastel-decorations-2">
        <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
          {t("TITLE")}
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.map(([icon1, icon2], index) => (
            <div
              key={index}
              className="relative p-6 rounded-lg shadow-lg shadow-tertiary-300 z-10"
            >
              <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-100 rounded-lg -z-10 animate-reverse_heartbeat"></div>
              <div className="flex flex-row justify-center text-tertiary-600 items-center">
                {icon1}
                <h3 className="text-xl font-bold mx-2 text-center">
                  {t(`HEADING_${index + 1}`)}
                </h3>
                {icon2}
              </div>
              <p className="text-lg text-secondary-600 mt-2 text-justify">
                {t(`PARAGRAPH_${index + 1}`)}
              </p>
            </div>
          ))}
        </div>
        <button className="mx-auto mt-8 px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2">
          <span>{t("LEARN_MORE")}</span>
          <FaArrowDown />
        </button>
      </div>
    </section>
  );
};

export default Benefits;
