import { ImageWithText } from "@/models/image-with-text.model";
import { useTranslations } from "next-intl";
import React from "react";

interface GenericFactsProps {
  facts: ImageWithText[];
  title: string;
}

const GenericFacts: React.FC<GenericFactsProps> = ({
  title,
  facts,
}: GenericFactsProps) => {
  const t = useTranslations();

  return (
    <div className="min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-title text-center pt-16">
          {t(title)}
        </h1>
        {facts.map((fact, index) => (
          <div
            key={index}
            className={`w-full p-8 ${
              index !== facts.length - 1 && "mb-16"
            } ${index === 0 && 'pt-16'} ${index === facts.length - 1 && 'pb-16'} ${index % 2 !== 0 && 'bg-secondBackground'}`}
          >
            <div className="container mx-auto flex flex-col md:flex-row items-center">
              <div className="w-full md:w-1/2 mb-4 md:mb-0 flex justify-center">
                <img
                  src={fact.img}
                  alt={t(fact.title)}
                  className="rounded-lg shadow-md"
                />
              </div>
              <div className="w-full md:w-1/2 md:pl-8">
                <h2 className="text-2xl font-bold mb-4 text-subTitle">
                  {t(fact.title)}
                </h2>
                <p className="text-text mb-4 text-justify">
                  {t(fact.description)}
                </p>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default GenericFacts;
