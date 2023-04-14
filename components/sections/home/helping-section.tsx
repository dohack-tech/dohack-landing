import { useTranslation } from "react-i18next";
import { useParallax } from "react-scroll-parallax";
import Image from "next/image";

import Section from "../../section";
import apolloStatueHeadClose from "../../../public/apolloStatueHeadClose.png";
import dohackStickerGreen from "../../../public/dohackStickerGreen.png";
import Slider from "../../slider";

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
      id="about"
      after={
        <Slider className="md:pb-60">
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
        </Slider>
      }
    >
      <h2 className="font-highlight">
        <span ref={parallaxFirst.ref} className="block text-5xl md:text-7xl">
          {t("We enjoy")}
        </span>
        <span ref={parallaxSecond.ref} className="block">
          <span className="block text-highlight text-[15vw] md:text-8xl">
            {t("Empowering")}
          </span>
          <div className="flex row relative -z-10 -mt-2">
            <span className="block text-[14vw] md:text-[55px] leading-none max-w-sm">
              {t("startups and industry leaders")}
            </span>
            <div className="relative">
              <Image
                className="rounded-3xl"
                alt=""
                src={apolloStatueHeadClose}
              />
              <div className="absolute -right-10 top-20">
                <Image alt="" src={dohackStickerGreen} />
              </div>
            </div>
          </div>
        </span>
      </h2>
      <p>
        {t(
          "to build digital products that are simple, beautiful, and easy to use."
        )}
      </p>
    </Section>
  );
}
