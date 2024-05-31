import { ICONS_WITH_TEXT } from "@/constants/text.constants";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { FaMusic, FaWaveSquare } from "react-icons/fa";
import { GiGrowth, GiInfinity } from "react-icons/gi";

const DiscoverMore: React.FC = () => {
  const t = useTranslations("DISCOVER_MORE");
  const [activeText, setActiveText] = useState<string>(ICONS_WITH_TEXT[0].text);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleMouseEnter = (text: string, index: number) => {
    setActiveText(text);
    setActiveIndex(index);
  };

  const handleClick = (text: string, index: number) => {
    setActiveText(text);
    setActiveIndex(index);
  };

  const iconComponents = [
    <GiInfinity key={0} size={24} />,
    <FaMusic key={1} size={24} />,
    <GiGrowth key={2} size={24} />,
    <FaWaveSquare key={3} size={24} />,
  ];

  return (
    <section className="w-full bg-secondBackground">
      <div className="container mx-auto px-4 p-16">
        <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
          {t("TITLE")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ICONS_WITH_TEXT.map((icon, index) => (
            <h3
              key={index}
              className={`text-center p-4 hover:shadow-xl transition-shadow text-xl font-bold mb-4 flex flex-col items-center justify-center ${
                activeIndex === index
                  ? "text-secondBackground bg-subTitle rounded-md"
                  : "text-subTitle"
              }`}
              onMouseEnter={() => handleMouseEnter(icon.text, index)}
              onClick={() => handleClick(icon.text, index)}
            >
              {iconComponents[index]}
              {t(icon.title)}
            </h3>
          ))}
        </div>
        <div className="mt-8">
          <p className="text-gray-700 text-center p-4">{t(activeText)}</p>
        </div>
      </div>
    </section>
  );
};

export default DiscoverMore;
