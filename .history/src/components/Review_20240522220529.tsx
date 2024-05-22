import React from "react";
import Slider from "react-slick";

const reviews = [
  {
    firstName: "John",
    lastName: "Doe",
    gender: "male",
    review:
      "Octal Elevation has transformed my meditation practice. The integration of music and holistic principles has brought a new depth to my sessions.",
  },
  {
    firstName: "Jane",
    lastName: "Smith",
    gender: "female",
    review:
      "The personalized guidance I received was exceptional. I feel more balanced and connected than ever before.",
  },
  {
    firstName: "Michael",
    lastName: "Johnson",
    gender: "male",
    review:
      "The science and spiritual insights provided by Octal Elevation have opened my eyes to new perspectives. Highly recommended!",
  },
  {
    firstName: "Emily",
    lastName: "Williams",
    gender: "female",
    review:
      "I have found a sense of peace and understanding through the teachings of Octal Elevation. It has been a truly enlightening experience.",
  },
];

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1200,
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

const Review: React.FC = () => {
  return (
    <section className="w-full bg-secondBackground">
      <div className="container mx-auto px-4 text-center py-16">
        <h2 className="text-4xl font-extrabold mb-8 text-title">
          Some Reviews
        </h2>
        <Slider {...settings}>
          {reviews.map((review, index) => (
            <div key={index} className="p-4">
              <div className="bg-defaultBackground p-8 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <img
                    src={`/path-to-${review.gender}-image.jpg`}
                    alt={`${review.firstName} ${review.lastName}`}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h3 className="text-xl font-bold">
                      {review.firstName} {review.lastName}
                    </h3>
                  </div>
                </div>
                <p className="text-text">{review.review}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Review;
