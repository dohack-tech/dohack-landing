import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";

import apolloStatueHeadLines from "../../../public/apolloStatueHeadLines.svg";
import verticalArrow from "../../../public/verticalArrow.png";
import blueHalo from "../../../public/blue-halo.png";
import Section from "../../section";

export default function StartSection() {
  const { t } = useTranslation("startSection");
  return (
    <Section
      className="pt-28"
      containerClassName="items-center"
      after={
        <div className="absolute -bottom-[120%] -right-20 w-1/2 md:w-auto">
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <Image
              src={blueHalo}
              alt=""
              height={1500}
              width={530}
              objectFit="contain"
            />
          </motion.div>
        </div>
      }
    >
      <div>
        <div className="flex row mb-4">
          <div className="mr-7">
            <Image
              priority
              alt=""
              width={240}
              height={360}
              src={apolloStatueHeadLines}
            />
          </div>
          <h1 className="font-highlight text-[48px] md:text-[48px] whitespace-pre leading-none mt-auto">
            {t("Your ")}
            <span className="text-highlight">{t("strategic partner")}</span>
            {t("\nin digital product")}
            <p className="text-highlight text-[75px] md:text-[75px]">
              {t("design and\ndevelopment.")}
            </p>
          </h1>
        </div>
        <p className="text-2xl">
          {t(
            "Beyond software development: expertise, knowledge and experience at your service."
          )}
        </p>
      </div>
      <Parallax className="pt-36 pb-24 self-start" translateY={[-25, 25]}>
        <Image src={verticalArrow} alt="" priority />
      </Parallax>
    </Section>
  );
}
