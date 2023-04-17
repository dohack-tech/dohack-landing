import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";

import apolloStatueHeadLines from "../../../public/apolloStatueHeadLines.svg";
import verticalArrow from "../../../public/verticalArrow.png";
import apolloHalo from "../../../public/apollo-halo.png";
import Section from "../../section";

export default function ApolloSection() {
  const { t } = useTranslation("ApolloSection");
  return (
    <Section className="py-10" containerClassName="items-center">
      <Image
        src={apolloHalo}
        alt=""
        height={572}
        width={572}
        objectFit="contain"
      />
    </Section>
  );
}
