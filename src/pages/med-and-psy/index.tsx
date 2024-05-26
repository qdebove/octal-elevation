import GenericFacts from "@/components/GenericFacts";
import { MED_PSY_FACTS } from "@/constants/text.constants";
import React from "react";

const MedAndPsy: React.FC = () => {
  return (
    <GenericFacts facts={MED_PSY_FACTS} title="Octal Elevation and Medicine" />
  );
};

export default MedAndPsy;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}
