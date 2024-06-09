import { useTranslations } from "next-intl";
import React, { useMemo } from "react";
import { FaSpa } from "react-icons/fa";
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
    <section className="px-4 py-16 container mx-auto relative">
      <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
        {t("TITLE")}
      </h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.map(([icon1, icon2], index) => (
          <div key={index} className="p-6 bg-background rounded-lg shadow-lg">
            <div className="flex flex-row justify-center">
              {icon1}
              <h3 className="text-2xl font-cormorant text-title mx-2">
                {t(`HEADING_${index + 1}`)}
              </h3>
              {icon2}
            </div>
            <p className="text-lg text-subTitle mt-2 text-justify">
              {t(`PARAGRAPH_${index + 1}`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
