import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import ButtonLink from "../../button-link";
import Slider from "../../slider";

interface SliderItem {
  src: string;
  width: number;
  height: number;
  style?: React.CSSProperties;
}

const sliderItems: SliderItem[] = [
  {
    src: "/carouselTeam/carousel-team-1.png",
    width: 232,
    height: 364,
    style: { borderRadius: 812 },
  },
  {
    src: "/carouselTeam/carousel-team-2.png",
    width: 364,
    height: 364,
  },
  {
    src: "/carouselTeam/carousel-team-3.png",
    width: 531,
    height: 364,
    style: { borderRadius: 52 },
  },
  {
    src: "/carouselTeam/carousel-team-4.png",
    width: 364,
    height: 364,
    style: { borderRadius: 52 },
  },
  {
    src: "/carouselTeam/carousel-team-5.png",
    width: 473,
    height: 364,
    style: { borderRadius: 52 },
  },
  {
    src: "/carouselTeam/carousel-team-6.png",
    width: 292,
    height: 364,
    style: { borderRadius: 128 },
  },
  {
    src: "/carouselTeam/carousel-team-7.png",
    width: 364,
    height: 364,
  },
  {
    src: "/carouselTeam/carousel-team-8.png",
    width: 531,
    height: 364,
    style: { borderRadius: 52 },
  },
];

export default function JoinTheTeam() {
  const { t } = useTranslation("JoinTheTeam");
  return (
    <div className="h-screen flex justify-center items-center flex-col">
      <div className="max-w-6xl mx-4 md:mx-14 lg:mx-32">
        <p className="text-center text-7xl font-firaSansCondensed font-extrabold">
          {t("Join The Team")}
        </p>
        <p className="text-center font-inter mt-4">
          {t(
            "Scale your Team & Process and Accelerate you delivery. We seamlessly jump into your team to help you achieve your goals. With specialist with background in different industries, Product Evolution, Optimization & Maintenance."
          )}
        </p>
      </div>
      <ButtonLink
        href="/lets-work-together"
        className="bg-black text-white mt-4 hover:bg-green-dark hover:text-white cursor-pointer"
      >
        <p className="py-1">{t("Join the team")}</p>
      </ButtonLink>
      <div className="overflow-hidden">
        <Slider hideFade className="absolute left-0 right-0 h-[364px] w-full">
          {sliderItems.map((item, index) => (
            <div key={`slidetItem-${index}`} className="ml-2">
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                style={item.style}
                alt=""
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
