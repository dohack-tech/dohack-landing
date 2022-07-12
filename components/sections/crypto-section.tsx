import Image from "next/image";
import Section from "../section";
import exp from "../../public/exp.png";
import { Parallax } from "react-scroll-parallax";
import ButtonLink from "../button-link";
import ProjectBox from "../project-box";
import { useTranslation } from "react-i18next";

export default function CryptoSection() {
  const { t } = useTranslation("cryptoSection");
  return (
    <Section className="items-start z-10">
      <h2 className="font-highlight">
        <Parallax translateY={[-8, 22]}>
          <p className="text-7xl">{t("Blockchain")}</p>
        </Parallax>
        <Parallax translateY={[8, -22]}>
          <span className="text-highlight text-8xl">{t("&")}</span>
          <span className="text-7xl">{t("Crypto")}</span>
        </Parallax>
      </h2>
      <p className="font-highlight text-highlight">
        {t("Blockchain offerings")}
      </p>
      <p>{t("Enterprise blockchain services")}</p>
      <p className="mb-4">
        {t("to build a better ")}
        <span className="font-highlight text-highlight">{t("future")}</span>
      </p>
      <Parallax
        className="select-none absolute -z-10 -top-40 left-1/2"
        translateX={[30, -60]}
        translateY={[-20, 20]}
      >
        <Image src={exp} alt="" />
      </Parallax>
      <ButtonLink href="/blockchain">{t("View More")}</ButtonLink>
      <div className="pt-36 md:pb-10 space-y-8 md:space-y-0 md:space-x-2 flex flex-col md:flex-row">
        <ProjectBox />
        <ProjectBox />
        <ProjectBox />
      </div>
      <div className="md:pb-36 space-y-8 md:space-y-0 md:space-x-2 flex flex-col md:flex-row">
        <ProjectBox />
        <ProjectBox />
        <ProjectBox />
      </div>
    </Section>
  );
}
