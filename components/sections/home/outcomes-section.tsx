import React from "react";
import Section from "../../section";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import useMediaQuery from "../../useMediaQuery";

import outcomeSectionImage from "../../../public/outcome-section-image.png";

export default function OutcomesSection() {
  const { t } = useTranslation("outcomeSection");
  const isMD = useMediaQuery("(max-width: 1024px)");

  function OutcomeCard({
    titleFirstLine,
    titleSecondLine,
    firstLine,
    secondLine,
    containerClassname,
  }: {
    titleFirstLine: string;
    titleSecondLine: string;
    firstLine: string;
    secondLine: string;
    containerClassname?: string;
  }) {
    return (
      <div
        className={`flex flex-col bg-[#1f3b1f] mx-6 my-4 lg:m-0 lg:my-0 opacity-90 p-8 rounded-2xl font-firaSansCondensed text-green-dohack lg:w-[400px] ${containerClassname}`}
      >
        <h3 className="font-bold text-xl md:text-2xl lg:text-3xl">
          {titleFirstLine}
        </h3>
        <h3 className="font-bold text-xl md:text-2xl lg:text-3xl mb-2">
          {titleSecondLine}
        </h3>
        <p className="font-inter text-sm">{firstLine}</p>
        <p className="font-inter text-sm">{secondLine}</p>
      </div>
    );
  }

  function CardList({ isMobile = false }: { isMobile?: boolean }) {
    return (
      <>
        <OutcomeCard
          titleFirstLine="Delivering Your Project"
          titleSecondLine="On Time, Every Time"
          firstLine="Supported by effective"
          secondLine="roadmaps and an expert team"
          containerClassname={
            isMobile &&
            `z-10 absolute -top-28 left-[10vw] xl:left-[16vw] 2xl:left-[20vw]`
          }
        />
        <OutcomeCard
          titleFirstLine="Starting Now,"
          titleSecondLine="Streamlined Onboarding"
          firstLine="Team is ready to go just few days"
          secondLine="after discovery."
          containerClassname={
            isMobile &&
            `z-10 absolute -top-[130px] right-[12vw] xl:right-[18vw] 2xl:right-[22vw]`
          }
        />
        <OutcomeCard
          titleFirstLine="Backing Your Digital"
          titleSecondLine="Products With Experience"
          firstLine="Different studios with expertise"
          secondLine="in specific industries."
          containerClassname={
            isMobile &&
            `z-10 absolute top-[340px] left-[14vw] xl:left-[18vw] 2xl:left-[24vw]`
          }
        />
        <OutcomeCard
          titleFirstLine="Optimizing"
          titleSecondLine="Your Budget"
          firstLine="Smart resources usage to soft land"
          secondLine="on your project as soon as possible"
          containerClassname={
            isMobile &&
            `z-10 absolute top-[320px] right-[16vw] xl:right-[20vw] 2xl:right-[26vw]`
          }
        />
      </>
    );
  }

  return (
    <Section
      fullWidth
      className="bg-green-dark pt-44 pb-20 lg:pb-72"
      containerClassName="items-center"
    >
      <div className="flex flex-col items-center justify-center font-firaSansCondensed font-bold text-green-dohack mb-0 px-4">
        <h2 className="text-center text-4xl lg:text-7xl uppercase">
          {t("Clear Outcomes For Our")}
        </h2>
        <h2 className="text-center text-4xl lg:text-7xl uppercase">
          {t("Clients Pains")}
        </h2>
        <h2 className="text-center font-inter font-light mt-4 text-white">
          {t("Your full-service digital partner, expertise,")}
        </h2>
        <h2 className="text-center font-inter font-light text-white">
          {t("knowledge and experience at your service.")}
        </h2>
      </div>
      <div className="flex relative w-full h-[60vw] md:h-[50vw] lg:w-[678px] lg:h-[418px] mt-8 lg:mt-44">
        <Image
          src={outcomeSectionImage}
          alt=""
          layout="fill"
          quality={100}
          priority
          style={{ borderRadius: isMD ? 0 : 40 }}
        />
      </div>
      <div className="relative w-full lg:absolute lg:left-0 lg:right-0">
        <CardList isMobile={!isMD} />
      </div>
    </Section>
  );
}
