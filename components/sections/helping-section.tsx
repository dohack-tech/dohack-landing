import Image from "next/image";
import Section from "../section";
import clientSkydropx from "../../public/clientSkydropx.png";
import clientBID from "../../public/clientBID.png";
import clientIncrease from "../../public/clientIncrease.png";
import clientATM from "../../public/clientATM.png";
import clientSUBE from "../../public/clientSUBE.png";
import apolloStatueHeadClose from "../../public/apolloStatueHeadClose.png";
import dohackSticker from "../../public/dohackSticker.png";
import Sticker from "../sticker";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";

const ITEMS = [
  {
    src: clientSkydropx,
    alt: "Skydropx",
  },
  {
    src: clientBID,
    alt: "BID",
  },
  {
    src: clientIncrease,
    alt: "Increase",
  },
  {
    src: clientATM,
    alt: "ATM",
  },
  {
    src: clientSUBE,
    alt: "SUBE",
  },
];

export default function HelpingSection() {
  const { t } = useTranslation("helpingSection");
  return (
    <Section
      className="z-10"
      id="about"
      after={
        <div className="logo-slider py-16">
          <div className="logo-slider-container">
            {ITEMS.map((item) => (
              <Image
                key={item.alt}
                className="logo-slider-img"
                width={200}
                objectFit="contain"
                src={item.src}
                alt={item.alt}
              />
            ))}
          </div>
          <div className="logo-slider-container">
            {ITEMS.map((item) => (
              <Image
                key={item.alt}
                className="logo-slider-img"
                width={200}
                objectFit="contain"
                src={item.src}
                alt={item.alt}
              />
            ))}
          </div>
        </div>
      }
    >
      <div className="absolute -z-10 left-1/3 top-5">
        <Image alt="" src={apolloStatueHeadClose} />
        <div className="absolute -right-10 top-20">
          <Image className="" alt="" src={dohackSticker} />
        </div>
      </div>
      <h2 className="font-highlight">
        <Parallax translateY={[-8, 25]}>
          <p className="text-5xl md:text-7xl">{t("We enjoy")}</p>
        </Parallax>
        <Parallax translateY={[8, -10]}>
          <p className="text-highlight text-6xl md:text-8xl">{t("Helping")}</p>
          <p className="text-5xl md:text-6xl max-w-sm">
            {t("startups and industry leaders")}
          </p>
        </Parallax>
      </h2>
      <p>{t("to build products that are simple,")}</p>
      <p>{t("beautiful, and easy to use.")}</p>
    </Section>
  );
}
