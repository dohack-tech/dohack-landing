import Image from "next/image";
import Section from "../section";
import clientSkydropx from "../../public/clientSkydropx.png";
import clientBID from "../../public/clientBID.png";
import clientIncrease from "../../public/clientIncrease.png";
import clientATM from "../../public/clientATM.png";
import clientSUBE from "../../public/clientSUBE.png";
import apolloStatueHeadClose from "../../public/apolloStatueHeadClose.png";
import dohackSticker from "../../public/dohackSticker.png";
import { useTranslation } from "react-i18next";
import { useParallax } from "react-scroll-parallax";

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
  const parallaxFirst = useParallax({
    translateY: [-8, 25],
  });
  const parallaxSecond = useParallax({
    translateY: [8, -10],
  });

  return (
    <Section
      className="z-10"
      id="about"
      after={
        <div className="logo-slider py-16 md:pb-60">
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
      <div className="absolute left-1/3 top-5">
        <Image alt="" src={apolloStatueHeadClose} />
        <div className="absolute -right-10 top-20">
          <Image className="" alt="" src={dohackSticker} />
        </div>
      </div>
      <h2 className="font-highlight">
        <span ref={parallaxFirst.ref} className="block text-5xl md:text-7xl">
          {t("We enjoy")}
        </span>
        <span ref={parallaxSecond.ref} className="block">
          <span className="block text-highlight text-6xl md:text-8xl">
            {t("Helping")}
          </span>
          <span className="block text-5xl md:text-6xl max-w-sm">
            {t("startups and industry leaders")}
          </span>
        </span>
      </h2>
      <p>{t("to build products that are simple,")}</p>
      <p>{t("beautiful, and easy to use.")}</p>
    </Section>
  );
}
