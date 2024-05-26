import GenericFacts from "@/components/GenericFacts";
import { SCIENCE_FACTS } from "@/constants/text.constants";
import React from "react";

const Science: React.FC = () => {
  return (
    <GenericFacts facts={SCIENCE_FACTS} title="Octal Elevation and Science" />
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
