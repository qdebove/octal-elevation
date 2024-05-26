import GenericFacts from "@/components/GenericFacts";
import { RELIGION_FACTS } from "@/constants/text.constants";
import React from "react";

const Religion: React.FC = () => {
  return (
    <GenericFacts facts={RELIGION_FACTS} title="Octal Elevation and Religion" />
  );
};

export default Religion;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}
