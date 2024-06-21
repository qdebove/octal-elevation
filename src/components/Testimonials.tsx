import Card from "@/layouts/Card";
import { useTranslations } from "next-intl";
import React, { useMemo } from "react";
import { FaArrowDown } from "react-icons/fa";
import { LiaFemaleSolid, LiaMaleSolid } from "react-icons/lia";
import Slider from "react-slick";

enum Gender {
  MALE,
  FEMALE,
}

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1500,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const Testimonials: React.FC = () => {
  const t = useTranslations("TESTIMONIALS");
  const reviews = useMemo(
    () => [Gender.FEMALE, Gender.MALE, Gender.FEMALE],
    []
  );

  return (
    <section className="w-full relative py-16 min-h-screen flex flex-col justify-around">
      <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-75 rounded-lg -z-10"></div>
      <div className="container mx-auto px-4 text-center pastel-decorations-2">
        <h2 className="text-4xl text-primary-500 font-extrabold mb-8 text-title">
          {t("TITLE")}
        </h2>
        <p className="text-lg text-subTitle mt-2 text-center text-secondary-600 mb-16">
          {t("DESCRIPTION")}
        </p>
        <Slider {...settings}>
          {reviews.map((review, index) => (
            <Card key={index} animate={true} customClassContainer={'m-2'}>
              <div className="flex flex-row items-center mb-4 text-tertiary-600">
                {review === Gender.MALE ? (
                  <LiaMaleSolid size={24} />
                ) : (
                  <LiaFemaleSolid size={24} />
                )}
                <div className="mx-auto">
                  <h3 className="text-xl font-bold italic">
                    {t(`HEADING_${index + 1}`)}
                  </h3>
                </div>
              </div>
              <p className="text-lg text-justify mb-4 text-secondary-600">
                {t(`PARAGRAPH_${index + 1}`)}
              </p>
              <p className="text-lg text-end text-primary-500">
                {t(`AUTHOR_${index + 1}`)}
              </p>
            </Card>
          ))}
        </Slider>
      </div>
      <button className="mt-16 mx-auto px-6 py-2 bg-tertiary-500 text-white font-bold rounded hover:bg-buttonHover flex items-center space-x-2">
        <span>{t("LEARN_MORE")}</span>
        <FaArrowDown />
      </button>
    </section>
  );
};

export default Testimonials;
/*
<div key={index} className="p-4 animate-heartbeat">
  <div className="bg-customGradient p-8 rounded-lg shadow-md shadow-tertiary-300">
    <div className="flex flex-row items-center mb-4 text-tertiary-600">
      {review === Gender.MALE ? (
        <LiaMaleSolid size={24} />
      ) : (
        <LiaFemaleSolid size={24} />
      )}
      <div className="mx-auto">
        <h3 className="text-xl font-bold italic">
          {t(`HEADING_${index + 1}`)}
        </h3>
      </div>
    </div>
    <p className="text-lg text-justify mb-4 text-secondary-600">
      {t(`PARAGRAPH_${index + 1}`)}
    </p>
    <p className="text-lg text-end text-primary-500">
      {t(`AUTHOR_${index + 1}`)}
    </p>
  </div>
</div>
*/