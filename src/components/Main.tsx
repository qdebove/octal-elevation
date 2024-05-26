import { useTranslations } from "next-intl";
import DividerWithArrows from "./DividerWithArrows";

const Main: React.FC = () => {
  const t = useTranslations("MAIN");

  return (
    <main className="container mx-auto px-4 py-16 flex md:flex-row flex-col">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-title">{t("HEADING_1")}</h2>
        <p className="text-text mb-4 font-medium text-justify">
          {t("PARAGRAPH_1")}
        </p>
      </div>
      <DividerWithArrows />
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-title">{t("HEADING_2")}</h2>
        <p className="text-text mb-4 font-medium text-justify">
          {t("PARAGRAPH_2")}
        </p>
      </div>
    </main>
  );
};

export default Main;
