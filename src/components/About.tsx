import { useTranslations } from "next-intl";
import Image from "next/image";
import DividerWithArrows from "./DividerWithArrows";

const About: React.FC = () => {
  const t = useTranslations("MAIN");

  return (
    <main className="container mx-auto py-16 flex md:flex-row flex-col px-4">
      <div className="flex flex-col items-center relative">
        <h2 className="text-3xl font-extrabold mb-8 text-title">
          {t("HEADING_1")}
        </h2>
        <p className="text-text mb-4 font-medium text-justify">
          {t("PARAGRAPH_1")}
        </p>
        <Image
          width={200}
          height={200}
          src="/images/rose_1_transparent.png"
          alt=""
          className="absolute top-0 bottom-0 opacity-15 w-auto h-full"
        />
      </div>
      <DividerWithArrows />
      <div className="flex flex-col items-center relative">
        <h2 className="text-3xl font-extrabold mb-8 text-title">
          {t("HEADING_2")}
        </h2>
        <p className="text-text mb-4 font-medium text-justify">
          {t("PARAGRAPH_2")}
        </p>
        <Image
          width={200}
          height={200}
          src="/images/rose_2_transparent.png"
          alt=""
          className="absolute top-0 bottom-0 opacity-15 w-auto h-full"
        />
      </div>
    </main>
  );
};

export default About;
