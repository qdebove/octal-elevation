import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";

const HomeImage: React.FC = () => {
  const t = useTranslations("HOME_IMAGE");
  const [opacity, setOpacity] = useState(1);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.3, 1 - scrollPosition / 300); // Adjust the divisor to control the speed of the opacity change
    setOpacity(newOpacity);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="relative h-96 sm:h-[500px]">
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/home_background_2.png')",
          opacity: opacity,
        }}
      ></div>
      <div className="relative mx-auto px-4 py-16 flex flex-col justify-center items-center">
        <div className="text-center">
          <div className="text-primary-500 text-3xl sm:text-5xl font-bold mb-4">
            {t("TITLE")}
          </div>
          <p className="text-secondary-500 text-md sm:text-xl font-bold mb-8">
            {t("DESCRIPTION")}
          </p>
        </div>
        <button className="mt-8 px-6 py-2 bg-tertiary-500 text-primary-50 font-bold rounded hover:bg-buttonHover">
          {t("EXPLORE_MORE")}
        </button>
      </div>
    </header>
  );
};

export default HomeImage;
/*
const [opacity, setOpacity] = useState(1);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.15, 1 - scrollPosition / 300); // Adjust the divisor to control the speed of the opacity change
    setOpacity(newOpacity);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen">
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/home_background_2.png')",
          opacity: opacity,
        }}
      ></div>
    </section>
  );








   <header className="relative h-96 sm:h-[500px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/home_background_2.png)" }}
      ></div>
      <div className="relative mx-auto px-4 py-16 flex flex-col justify-between items-center h-full">
        <div className="text-center">
          <div className="text-title text-3xl sm:text-5xl font-bold mb-4">
            {t("TITLE")}
          </div>
          <p className="text-black text-md sm:text-xl font-bold mb-8">
            {t("DESCRIPTION")}
          </p>
        </div>
        <button className="mt-8 px-6 py-2 bg-button text-background font-bold rounded hover:bg-buttonHover">
          {t("EXPLORE_MORE")}
        </button>
      </div>
    </header>
*/
