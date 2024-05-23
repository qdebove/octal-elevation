import GenericFacts from "@/components/GenericFacts";
import { SCIENCE_FACTS } from "@/constants/text.constants";
import React from "react";

const Science: React.FC = () => {
  return (
    <GenericFacts facts={SCIENCE_FACTS} title="Octal Elevation and Science" />
  );
};

export default Science;
