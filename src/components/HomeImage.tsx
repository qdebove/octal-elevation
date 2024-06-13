import React from "react";
import { FaArrowDown } from "react-icons/fa";

type HomeImageProps = {
  title: string;
  description: string;
  exploreMore: string;
};

const HomeImage: React.FC<HomeImageProps> = (props: HomeImageProps) => {
  return (
    <section className="relative h-screen">
      <div className="relative w-full px-4 py-16 flex flex-col justify-around items-center h-full">
        <div className="text-center pastel-decorations flex flex-col my-auto relative py-20">
          <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-35 rounded-lg -z-10"></div>
          <div className="text-primary-500 text-3xl md:text-5xl font-bold mb-10">
            {props.title}
          </div>
          <p className="text-secondary-600 text-md md:text-2xl font-bold sm:mx-24 mx-0">
            {props.description}
          </p>
        </div>
        <button className="mt-8 px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2 mb-auto">
          <span>{props.exploreMore}</span>
          <FaArrowDown />
        </button>
      </div>
    </section>
  );
};

export default HomeImage;
