import GenericFacts from "@/components/GenericFacts";
import { SCIENCE_FACTS } from "@/constants/text.constants";
import React from "react";

const Science: React.FC = () => {
  return (
    <GenericFacts facts={SCIENCE_FACTS} title="OCTAL_ELEVATION_AND_SCIENCE" />
  );
};

export default Science;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}
