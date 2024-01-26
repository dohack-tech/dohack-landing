import React from "react";
import Section from "../../section";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import useMediaQuery from "../../useMediaQuery";

export default function OutcomeSection() {
  const { t } = useTranslation("outcomeSection");
  const isMD = useMediaQuery("(max-width: 1024px)");
  const isSM = useMediaQuery("(max-width: 768px)");

  function OutcomeCard({
    title,
    content,
    containerClassname,
  }: {
    title: string;
    content: string;
    containerClassname?: string;
  }) {
    return (
      <div
        className={`flex flex-col bg-[#1f3b1f] mx-10 my-4 lg:m-0 lg:my-0 opacity-90 p-8 rounded-2xl font-firaSansCondensed text-green-dohack ${containerClassname}`}
      >
        <h3 className="font-extrabold text-2xl md:text-lg lg:text-2xl mb-2">
          {title}
        </h3>
        <p className="font-inter">{content}</p>
      </div>
    );
  }

  function CardList({ isMobile = false }: { isMobile?: boolean }) {
    return (
      <>
        <OutcomeCard
          title="Delivering Your Proyect On Time, Every Time"
          content="Supported by effective roadmaps and an expert team."
          containerClassname={
            isMobile && `z-10 w-96 absolute -top-14 left-[10vw] 2xl:left-[20vw]`
          }
        />
        <OutcomeCard
          title="Starting Now, Streamlined Onboarding"
          content="Team is ready to go just few days after discovery."
          containerClassname={
            isMobile &&
            `z-10 w-80 absolute -top-20 right-[10vw] 2xl:right-[20vw]`
          }
        />
        <OutcomeCard
          title="Backing Your Digital Products With Experience"
          content="Different studios with expertise in specific industries."
          containerClassname={
            isMobile && `z-10 w-80 absolute top-96 left-[12vw] 2xl:left-[22vw]`
          }
        />
        <OutcomeCard
          title={`Optimizing Your\nBudget`}
          content="Smart resources usage to soft land on your project as soon as possible"
          containerClassname={
            isMobile && `z-10 w-80 absolute top-96 right-[8vw] 2xl:right-[18vw]`
          }
        />
      </>
    );
  }

  return (
    <Section
      className="bg-green-dark pt-32 pb-44 mb-8"
      containerClassName="items-center"
    >
      <div className="flex flex-col items-center justify-center font-firaSansCondensed font-extrabold text-green-dohack mb-0 lg:mb-10">
        <h2 className="text-center text-4xl lg:text-6xl">{t("Focusing On")}</h2>
        <h2 className="text-center text-4xl lg:text-6xl">
          {t("Clear Outcomes For Our")}
        </h2>
        <h2 className="text-center text-4xl lg:text-6xl">
          {t("Clients Pains")}
        </h2>
        <h2 className="text-center font-inter font-light mt-4">
          {t("Your full-service digital partner, expertise,")}
        </h2>
        <h2 className="text-center font-inter font-light">
          {t("knowledge and experience at your service.")}
        </h2>
      </div>
      <div className="flex relative w-full h-[60vw] md:w-[480px] md:h-[320px] lg:w-[680px] lg:h-[420px] mt-10 lg:mt-64 items-center justify-center">
        <Image
          src="/outcome-section-image.png"
          alt="outcome-section-image"
          layout="fill"
          style={{ borderRadius: isSM ? 0 : 40 }}
        />
      </div>
      <div className="relative w-full lg:absolute lg:left-0 lg:right-0">
        <CardList isMobile={!isMD} />
      </div>
    </Section>
  );
}
