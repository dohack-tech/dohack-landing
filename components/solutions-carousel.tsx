import Image from "next/image";
import React from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";

import useMediaQuery from "./useMediaQuery";
import "swiper/css";

export default function SolutionsCarousel() {
  const isMD = useMediaQuery("(max-width: 1024px)");

  const props = [
    {
      title: "App Mobile",
      content:
        "Our experienced team develops user-friendly and feature-rich mobile applications.",
      containerClassname: "bg-green-dohack text-black",
      logoClassname: "bg-[#5DA647]",
      buttonClassname: "bg-[#5DA647] text-black",
      logo: "/icons/icMobile.svg",
    },
    {
      title: "Web Platform",
      content:
        "Unlock the full potential of your online presence with our web development expertise.",
      containerClassname: "bg-green-dark text-green-dohack",
      logoClassname: "bg-[#113811]",
      buttonClassname: "bg-[#113811]",
      logo: "/icons/icGlobal.svg",
    },
    {
      title: "Integrations",
      content:
        "Connect your product to the APIs of the most recognized open solutions on the market.",
      containerClassname: "bg-[#6660D5] text-white",
      logoClassname: "bg-[#413D88]",
      buttonClassname: "bg-[#413D88] text-white",
      logo: "/icons/icApi.svg",
    },
    {
      title: "Team Augmentation",
      content:
        "Scale your Team & Process and Accelerate your roadmap delivery.",
      containerClassname: "bg-[#FAA9cB]",
      logoClassname: "bg-[#DE7Ba5]",
      buttonClassname: "bg-[#DE7Ba5] text-black",
      logo: "/icons/icSmile.svg",
    },
  ];

  function Card({
    containerClassname,
    logoClassname,
    buttonClassname,
    title,
    content,
    logo,
  }: {
    containerClassname: string;
    logoClassname: string;
    buttonClassname: string;
    title: string;
    content: string;
    logo: string;
  }) {
    return (
      <div
        className={`flex flex-col items-start justify-between h-[420px] md:h-[300px] lg:h-[400px] mx-4 md:mx-32 lg:mx-0 p-8 rounded-3xl ${containerClassname}`}
      >
        <div className={`inline-grid p-3 rounded-full ${logoClassname}`}>
          <Image src={logo} width={30} height={28} alt="" />
        </div>
        <h4 className="font-firaSansCondensed text-xl font-extrabold mt-4">
          {title}
        </h4>
        <p className="mt-1">{content}</p>
        <button
          className={`mt-4 py-2 px-4 rounded-full font-inter font-semibold text-xs ${buttonClassname} hover:bg-green-dark hover:text-white `}
        >
          View more
        </button>
      </div>
    );
  }

  function Titles() {
    return (
      <div className="flex flex-col mr-20 w-full h-full md:items-center justify-center mb-10 mx-4 lg:mb-0">
        <h2 className="uppercase font-firaSansCondensed text-4xl font-extrabold">
          {t("Solutions")}
        </h2>
        <h2 className="uppercase font-firaSansCondensed text-4xl font-extrabold">
          {t("We offer you")}
        </h2>
        {!isMD && <p>flechas</p>}
      </div>
    );
  }

  const { t } = useTranslation("startSection");
  return (
    <>
      {isMD ? (
        <div className="w-full">
          <Titles />
          <div className="">
            <Swiper
              loop
              slidesPerView={1}
              spaceBetween={20}
              centeredSlides
              slidesPerGroupSkip={1}
            >
              {props.map((item, index) => (
                <SwiperSlide key={index}>
                  <Card {...item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      ) : (
        <div className="flex flex-row md:grid md:grid-cols-2 items-center justify-center">
          <Titles />
          <div className="overflow-visible">
            <Swiper loop slidesPerView={1.5} spaceBetween={80}>
              {props.map((item, index) => (
                <SwiperSlide key={index}>
                  <Card {...item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}
