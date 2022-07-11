import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";
import verticalArrow from "../../public/verticalArrow.png";
import apolloStatuePose from "../../public/apolloStatuePose.png";
import ButtonLink from "../button-link";
import GlitchedImage from "../glitched-image";
import Section from "../section";
import VideoWindow from "../video-window";

export default function AcademySection() {
  const { t } = useTranslation("academySection");

  return (
    <Section className="z-10">
      <div className="absolute -z-10 bg-black bottom-0">
        <GlitchedImage src={apolloStatuePose} />
      </div>
      <h2 className="font-highlight">
        <p className="text-highlight text-6xl">{t("do|hack|")}</p>
        <p className="text-8xl">{t("Academy")}</p>
      </h2>
      <p className="font-highlight text-highlight">
        {t("Blockchain offerings")}
      </p>
      <p>{t("Enterprise blockchain services")}</p>
      <p className="pb-6">
        {t("to build a better ")}
        <span className="font-highlight text-highlight">{t("future")}</span>
      </p>
      <ButtonLink href="/blockchain">{t("View More")}</ButtonLink>
      <Parallax className="pt-24 pb-24" translateY={[-20, 30]}>
        <Image src={verticalArrow} alt="" priority />
      </Parallax>
      <div className="absolute right-1/2 top-1/2">
        <VideoWindow className="absolute right-10" />
        <VideoWindow className="absolute top-20 right-0" />
        <VideoWindow className="absolute top-12 right-20" />
      </div>
    </Section>
  );
}
