import Image from "next/image";
import React from "react";
import { useTranslation } from "react-i18next";
import Appear from "../components/appear";
import Layout from "../components/layout";
import Section from "../components/section";
import team1 from "../public/team-1.png";
import team2 from "../public/team-2.png";
import team3 from "../public/team-3.png";
import redHalo from "../public/red-halo.png";
import team from "../public/team.png";
// import { Parallax } from "react-scroll-parallax";
import VideoWindow from "../components/video-window";

export default function AboutUs() {
  const { t } = useTranslation("aboutUs");
  return (
    <>
      <Section>
        <h1 className="font-highlight mb-10">
          <Appear from="left">
            <p className="text-3xl md:text-5xl">{t("Behind our")}</p>
            <p className="text-4xl md:text-7xl">
              {t("Great work ")}
              <span className="text-3xl md:text-5xl">{t("is a")}</span>
            </p>
          </Appear>
          <Appear from="bottom">
            <p className="text-highlight text-5xl md:text-8xl -mt-4 md:-mt-7">
              {t("great team")}
            </p>
          </Appear>
        </h1>
        <p>{t("We believe that full potential can only be")}</p>
        <p className="mb-12">
          {t("achived when we all work ")}
          <span className="font-highlight text-highlight">{t("together")}</span>
        </p>
        {/* <Parallax translateY={["10px", "-10px"]}> */}
        <VideoWindow className="w-full" preview={team} videoSrc="team.mp4">
          <h3>Our Culture</h3>
        </VideoWindow>
        {/* </Parallax> */}
      </Section>
      <Section
        className="font-highlight relative"
        after={
          <div className="absolute top-0 right-0">
            <Image src={redHalo} alt="" width={590} objectFit="contain" />
          </div>
        }
      >
        <div className="flex flex-row">
          <div className="flex flex-col">
            <div className="p-1 flex flex-1 flex-col justify-between">
              <p className="text-3xl md:text-[64px] leading-tight">
                {t("We are")}
              </p>
              <p className="text-3xl md:text-[42px]">{t("convinced")}</p>
            </div>
            <div className="p-1 m-auto">
              <Image src={team2} alt="" width={308} height={260} />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="p-1 m-auto">
              <Image src={team1} alt="" width={337} height={97} />
            </div>
            <div className="p-1 flex flex-1 flex-col items-start justify-around">
              <p className="text-6xl md:text-[115px]">{t("that")}</p>
              <p className="text-5xl md:text-[90px]">{t("there")}</p>
              <p className="text-5xl md:text-[78px]">{t("are no")}</p>
            </div>
          </div>
        </div>
        <p className="text-highlight text-[45px] md:text-[65px] leading-none">
          {t("extraordinary")}
        </p>
        <div className="flex flex-row">
          <div className="p-1 flex flex-1 flex-col justify-center">
            <p className="text-highlight text-[30px] md:text-[80px] leading-none">
              {t("results")}
            </p>
            <p className="text-[30px] md:text-[74px] leading-none">
              {t("without")}
            </p>
          </div>
          <div className="p-1 m-auto">
            <Image src={team3} alt="" width={265} height={126} />
          </div>
        </div>
        <p className="text-highlight text-[80px] md:text-[126px] leading-none">
          {t("passion")}
        </p>
      </Section>
    </>
  );
}

AboutUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
