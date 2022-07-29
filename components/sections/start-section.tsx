import { useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";
import apolloStatueHead from "../../public/apolloStatueHead.png";
import verticalArrow from "../../public/verticalArrow.png";
import Section from "../section";
import Appear from "../appear";
import AboutDialog from "../about-dialog";
import BeamsDiscovery from "../beams-discovery";
import usePosition from "../use-position";

export default function StartSection() {
  const { t } = useTranslation("startSection");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [apolloRef, apolloPos] = usePosition<HTMLDivElement>();

  console.log("APOLLO POS: ", apolloPos);

  return (
    <BeamsDiscovery apolloPos={apolloPos} onSolved={() => setIsAboutOpen(true)}>
      <Section className="pt-28">
        <div className="relative z-10">
          <AboutDialog
            isOpen={isAboutOpen}
            onClose={() => setIsAboutOpen(false)}
          />
          <h1 className="font-highlight">
            <Appear from="left">
              <p className="text-5xl md:text-7xl">{t("Your Journey")}</p>
              <p className="text-5xl md:text-7xl">{t("to the future")}</p>
            </Appear>
            <Appear from="bottom">
              <p className="text-highlight text-7xl md:text-9xl -mt-7">
                {t("starts")}
              </p>
              <p className="text-highlight text-7xl md:text-9xl -mt-7">
                {t("here")}
              </p>
            </Appear>
          </h1>
          <Appear from="bottom">
            <p>{t("We design software solutions")}</p>
            <p>
              {t("to grow your business ")}
              <span className="font-highlight text-highlight">
                {t("robust")}
              </span>
            </p>
          </Appear>
          <div className="absolute -z-10 bottom-0 left-48">
            <Appear>
              <div ref={apolloRef}>
                <Image
                  priority
                  alt=""
                  layout="fixed"
                  objectFit="contain"
                  width={349}
                  height={349}
                  src={apolloStatueHead}
                />
              </div>
            </Appear>
          </div>
        </div>
        <Parallax className="pt-24 pb-24" translateY={[-35, 35]}>
          <Image src={verticalArrow} alt="" priority />
        </Parallax>
      </Section>
    </BeamsDiscovery>
  );
}
