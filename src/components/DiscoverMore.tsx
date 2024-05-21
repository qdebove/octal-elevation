import { ICONS_WITH_TEXT } from "@/constants/text.constants";
import React, { useState } from "react";

const DiscoverMore: React.FC = () => {
  const icons = ICONS_WITH_TEXT;
  const [activeText, setActiveText] = useState<string>(icons[0].text);

  const handleMouseEnter = (text: string) => {
    setActiveText(text);
  };

  const handleClick = (text: string) => {
    setActiveText(text);
  };

  return (
   <section className="container mx-auto px-4 pt-16 text-center">
      <h2 className="text-4xl font-extrabold mb-8 text-title">Discover More</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {icons.map((icon, index) => (
          <h3
            key={index}
            className="hover:shadow-xl cursor-pointer transition-shadow text-xl font-bold mb-4 text-title flex flex-col items-center justify-center"
            onMouseEnter={() => handleMouseEnter(icon.text)}
            onClick={() => handleClick(icon.text)}>
              {icon.title}
          </h3>
        ))}
      </div>
      <div className="mt-8 p-8 bg-white rounded-lg shadow-md">
        <p className="text-gray-700">{activeText}</p>
      </div>
   </section>
  );
}

export default DiscoverMore;