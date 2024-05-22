import { ICONS_WITH_TEXT } from "@/constants/text.constants";
import React, { useMemo, useState } from "react";
import { FaMusic, FaWaveSquare } from "react-icons/fa";
import { GiGrowth, GiInfinity } from "react-icons/gi";

const DiscoverMore: React.FC = () => {
  const icons = useMemo(() => ICONS_WITH_TEXT, []);
  const [activeText, setActiveText] = useState<string>(icons[0].text);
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
    <GiInfinity size={24} />,
    <FaMusic size={24} />,
    <GiGrowth size={24} />,
    <FaWaveSquare size={24} />,
  ];

  return (
    <section className="w-full bg-secondBackground">
      <div className="container mx-auto px-4 p-16">
        <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
          Discover More
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {icons.map((icon, index) => (
            <h3
              key={index}
              className={`p-4 hover:shadow-lg cursor-pointer transition-shadow text-xl font-bold mb-4 flex flex-col items-center justify-center ${
                activeIndex === index
                  ? "text-selected text-title bg-[#bdc8b3] rounded-md"
                  : "text-subTitle"
              }`}
              onMouseEnter={() => handleMouseEnter(icon.text, index)}
              onClick={() => handleClick(icon.text, index)}
            >
              {iconComponents[index]}
              {icon.title}
            </h3>
          ))}
        </div>
        <div className="mt-8">
          <p className="text-gray-700 text-justify p-4">{activeText}</p>
        </div>
      </div>
    </section>
  );
};

export default DiscoverMore;
