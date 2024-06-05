import { useTranslations } from "next-intl";
import React, { useMemo } from "react";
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
    <section className="w-full bg-secondBackground">
      <div className="container mx-auto px-4 text-center py-16 relative">
        <h2 className="text-4xl font-extrabold mb-8 text-title">
          {t("TITLE")}
        </h2>
        <p className="text-lg text-subTitle mt-2 text-center">
          {t("DESCRIPTION")}
        </p>
        <Slider {...settings}>
          {reviews.map((review, index) => (
            <div key={index} className="p-4">
              <div className="bg-defaultBackground p-8 rounded-lg shadow-md">
                <div className="flex flex-row items-center mb-4">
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
                <p className="text-text text-justify mb-4">
                  {t(`PARAGRAPH_${index + 1}`)}
                </p>
                <p className="text-text text-end text-sm">
                  {t(`AUTHOR_${index + 1}`)}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
