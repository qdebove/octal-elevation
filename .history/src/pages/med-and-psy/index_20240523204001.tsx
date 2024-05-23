import GenericFacts from "@/components/GenericFacts";
import { MED_PSY_FACTS } from "@/constants/text.constants";
import React from "react";

const Religion: React.FC = () => {
  return (
    <GenericFacts facts={MED_PSY_FACTS} title="Octal Elevation and Religion" />
  );
};

export default Religion;
