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
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-title text-center">
          {t(title)}
        </h1>
        {facts.map((fact, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center  ${
              index !== facts.length - 1 && "mb-16"
            }`}
          >
            <div className="w-full md:w-1/2 mb-4 md:mb-0">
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
        ))}
      </main>
    </div>
  );
};

export default GenericFacts;
