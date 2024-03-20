import Image from "next/image";
import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";

import { companies } from "../constants/data";
import "swiper/css";
import "swiper/css/effect-creative";
import CompaniesCard from "./companies-card";
import { EffectCreative } from "swiper/modules";

export default function CompaniesCarousel() {
  const { t } = useTranslation("companiesCarousel");

  const swiperRef = useRef<any>();

  return (
    <div className="mb-20 w-full">
      <Swiper
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        className="lg:!overflow-visible"
        noSwiping
        loop
        slidesPerView={1.1}
        speed={600}
        effect={"creative"}
        modules={[EffectCreative]}
        creativeEffect={{
          limitProgress: 2,
          prev: {
            translate: ["100%", 0, 0],
            opacity: 0,
          },
          next: {
            opacity: 1,
            translate: ["100%", 0, 0],
          },
        }}
      >
        {companies.map((item, index) => (
          <SwiperSlide className="lg:!overflow-visible" key={index}>
            <CompaniesCard
              content="content"
              containerClassname="lg:!overflow-visible"
              {...item}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex flex-col mr-20 w-full h-full items-center justify-center mb-10 mx-4 lg:mb-0 pr-[12%]">
        <div className="mt-4">
          <button
            onClick={() => swiperRef.current.slidePrev()}
            className="inline-grid p-2 rounded-full bg-gray_02 mr-4 hover:bg-gray_03"
          >
            <Image
              src={"/icons/icArrowLeft.svg"}
              alt="prevButton"
              width={35}
              height={35}
            />
          </button>
          <button
            onClick={() => swiperRef.current.slideNext()}
            className="inline-grid p-2 rounded-full bg-gray_02 hover:bg-gray_03"
          >
            <Image
              src={"/icons/icArrowRight.svg"}
              alt="nextButton"
              width={35}
              height={35}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
