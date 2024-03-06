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
        <h3 className="font-extrabold text-2xl md:text-2xl lg:text-4xl mb-2">
          {title}
        </h3>
        <p className="font-inter text-lg">{content}</p>
      </div>
    );
  }

  function CardList({ isMobile = false }: { isMobile?: boolean }) {
    return (
      <>
        <OutcomeCard
          title="Delivering Your Proyect On Time, Every Time"
          content="Supported by effective roadmaps and an expert team"
          containerClassname={
            isMobile &&
            `z-10 w-[36%] 2xl:w-[24%] absolute -top-28 left-[10vw] 2xl:left-[14vw]`
          }
        />
        <OutcomeCard
          title="Starting Now, Streamlined Onboarding"
          content="Team is ready to go just few days after discovery."
          containerClassname={
            isMobile &&
            `z-10 w-[36%] 2xl:w-[24%] absolute -top-[130px] right-[8vw] 2xl:right-[14vw]`
          }
        />
        <OutcomeCard
          title="Backing Your Digital Products With Experience"
          content="Different studios with expertise in specific industries."
          containerClassname={
            isMobile &&
            `z-10 w-[36%] 2xl:w-[24%] absolute top-[340px] left-[10vw] 2xl:left-[18vw]`
          }
        />
        <OutcomeCard
          title={`Optimizing Your\nBudget`}
          content="Smart resources usage to soft land on your project as soon as possible"
          containerClassname={
            isMobile &&
            `z-10 w-[36%] 2xl:w-[26%] absolute top-[320px] right-[8vw] 2xl:right-[10vw]`
          }
        />
      </>
    );
  }

  return (
    <Section
      className="bg-green-dark pt-32 pb-20 lg:pb-44"
      containerClassName="items-center"
    >
      <div className="flex flex-col items-center justify-center font-firaSansCondensed font-extrabold text-green-dohack mb-0 px-4">
        <h2 className="text-center text-5xl lg:text-8xl uppercase">
          {t("Clear Outcomes For Our")}
        </h2>
        <h2 className="text-center text-5xl lg:text-8xl uppercase">
          {t("Clients Pains")}
        </h2>
        <h2 className="text-center font-inter font-light mt-4 text-white">
          {t("Your full-service digital partner, expertise,")}
        </h2>
        <h2 className="text-center font-inter font-light text-white">
          {t("knowledge and experience at your service.")}
        </h2>
      </div>
      <div className="flex relative w-full h-[60vw] md:h-[50vw] lg:w-[680px] lg:h-[420px] mt-8 lg:mt-44">
        <Image
          src="/outcome-section-image.png"
          alt="outcome-section-image"
          layout="fill"
          style={{ borderRadius: isMD ? 0 : 40 }}
        />
      </div>
      <div className="relative w-full lg:absolute lg:left-0 lg:right-0">
        <CardList isMobile={!isMD} />
      </div>
    </Section>
  );
}
