import Image from "next/image";
import { useTranslation } from "react-i18next";

import apolloHome from "../../../public/apolloHome.svg";

import Section from "../../section";
import Slider from "../../slider";
import SolutionsCarousel from "../../solutions-carousel";
import useMediaQuery from "../../useMediaQuery";
import Appear from "../../appear";

const sliderItems = [
  {
    src: "/clientIcons/ccoins.svg",
    width: 153,
    height: 48,
  },
  {
    src: "/clientIcons/skydropx.svg",
    width: 192,
    height: 39,
  },
  {
    src: "/clientIcons/increase.svg",
    width: 165,
    height: 38,
  },
  {
    src: "/clientIcons/bid.svg",
    width: 121,
    height: 52,
  },
  {
    src: "/clientIcons/mercadoPago.svg",
    width: 142,
    height: 37,
  },
  {
    src: "/clientIcons/yuhu.svg",
    width: 82,
    height: 69,
  },
  {
    src: "/clientIcons/sube.svg",
    width: 84,
    height: 34,
  },
  {
    src: "/clientIcons/yuhuDils.svg",
    width: 82,
    height: 69,
  },
  {
    src: "/clientIcons/pzo.svg",
    width: 67,
    height: 53,
  },
  {
    src: "/clientIcons/eatbox.svg",
    width: 161,
    height: 35,
  },
  {
    src: "/clientIcons/maxikash.svg",
    width: 156,
    height: 32,
  },
];

export default function StartSection() {
  const { t } = useTranslation("startSection");
  const isSM = useMediaQuery("(max-width: 768px)");

  return (
    <Section
      fullWidth
      className="pt-32 md:pt-36 bg-gray_01"
      containerClassName="items-center overflow-hidden"
    >
      <>
        <div className="flex flex-col items-center justify-center mx-2 md:mx-10 lg:mx-30">
          <h1 className="font-firaSansCondensed font-extrabold text-6xl lg:text-7xl xl:text-8xl mb-2 text-center">
            {t("Your Strategic Partner")}
          </h1>
          <h1 className="font-firaSansCondensed font-extrabold text-6xl lg:text-7xl xl:text-8xl mb-2 text-center">
            {t("In Digital Product")}
          </h1>
          <h1 className="font-firaSansCondensed font-extrabold text-6xl lg:text-7xl xl:text-8xl mb-4 text-center">
            {t("Development")}
          </h1>
          <h1 className="font-inter font-light text-center md:text-lg">
            {t("Beyond software development & design:")}
          </h1>
          <h1 className="font-inter font-light text-center md:text-lg">
            {t("Expertise, knowledge and experience at your service.")}
          </h1>
        </div>
        <div className="relative mt-8 md:mt-6 w-[200px] md:w-[322px] h-[289px] md:h-[466px]">
          <Image src={apolloHome} alt="Apollo" layout="fill" priority />
        </div>
        <div className="mb-20 md:mb-30">
          <Slider hideFade>
            {sliderItems.map((item, index) => (
              <div
                key={`slidetItem-${index}`}
                className="flex justify-center mx-2 md:mx-6"
              >
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  priority
                  alt=""
                />
              </div>
            ))}
          </Slider>
        </div>
        <SolutionsCarousel />
      </>
    </Section>
  );
}
