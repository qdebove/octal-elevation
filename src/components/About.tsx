import { useTranslations } from "next-intl";
import DividerWithArrows from "./DividerWithArrows";

const About: React.FC = () => {
  const t = useTranslations("ABOUT");

  return (
    <main className="container mx-auto py-16 flex md:flex-row flex-col px-4 relative">
      <div className="flex flex-col items-center">
        <h3 className="text-3xl font-extrabold mb-8 text-primary-500">
          {t("HEADING_1")}
        </h3>
        <p className="text-tertiary-800 mb-4 font-medium text-justify">
          {t("PARAGRAPH_1")}
        </p>
      </div>
      <DividerWithArrows />
      <div className="flex flex-col items-center">
        <h3 className="text-3xl font-extrabold mb-8 text-primary-500">
          {t("HEADING_2")}
        </h3>
        <p className="text-tertiary-800 mb-4 font-medium text-justify">
          {t("PARAGRAPH_2")}
        </p>
      </div>
    </main>
  );
};

export default About;
