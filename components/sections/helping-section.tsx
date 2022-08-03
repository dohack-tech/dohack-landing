import Image from "next/image";
import Section from "../section";
import apolloStatueHeadClose from "../../public/apolloStatueHeadClose.png";
import dohackSticker from "../../public/dohackSticker.png";
import { useTranslation } from "react-i18next";
import { useParallax } from "react-scroll-parallax";

const ITEMS = [
  {
    src: "/clientCCoins.svg",
    alt: "ccoins",
    width: 183,
    height: 58,
  },
  {
    src: "/clientSkydropx.svg",
    alt: "Skydropx",
    width: 230,
    height: 46,
  },
  {
    src: "/clientIncrease.svg",
    alt: "Increase",
    width: 197,
    height: 45,
  },
  {
    src: "/clientATM.svg",
    alt: "ATM",
    width: 107,
    height: 39,
  },
  {
    src: "/clientSUBE.svg",
    alt: "SUBE",
    width: 100,
    height: 40,
  },
  {
    src: "/clientMercadoPago.svg",
    alt: "MercadoPago",
    width: 170,
    height: 44,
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
              <div className="logo-slider-img" key={item.alt}>
                <Image
                  width={item.width}
                  height={item.height}
                  objectFit="contain"
                  src={item.src}
                  alt={item.alt}
                />
              </div>
            ))}
          </div>
          <div className="logo-slider-container">
            {ITEMS.map((item) => (
              <div className="logo-slider-img" key={item.alt}>
                <Image
                  width={item.width}
                  height={item.height}
                  objectFit="contain"
                  src={item.src}
                  alt={item.alt}
                />
              </div>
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
