import Image from "next/image";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative } from "swiper/modules";

import { SolutionsData, solutionWeOfferYouData } from "../constants/data";
import useMediaQuery from "./useMediaQuery";
import SolutionsModal from "./solutions-modal";
import "swiper/css";
import "swiper/css/effect-creative";
import SolutionsCard from "./solutions-card";
import SolutionsModalCard from "./solutions-modal-card";

export default function SolutionsCarousel() {
  const { t } = useTranslation("startSection");
  const isMD = useMediaQuery("(max-width: 1024px)");

  function Titles() {
    return (
      <div className="flex flex-col mr-20 w-full h-full lg:items-center justify-center mb-10 mx-4 lg:mb-0">
        <div>
          <h2 className="uppercase font-firaSansCondensed text-4xl md:text-6xl lg:text-7xl font-extrabold">
            {t("Solutions")}
          </h2>
          <h2 className="uppercase font-firaSansCondensed text-4xl md:text-6xl lg:text-7xl font-extrabold">
            {t("We offer you")}
          </h2>
          {!isMD && (
            <div>
              <button
                onClick={() => swiperRef.current.slidePrev()}
                className="inline-grid p-3 rounded-full bg-gray_02 mr-4 hover:bg-gray_03"
              >
                <Image
                  src={"/icons/icArrowLeft.svg"}
                  alt="prevButton"
                  width={50}
                  height={50}
                />
              </button>
              <button
                onClick={() => swiperRef.current.slideNext()}
                className="inline-grid p-3 rounded-full bg-gray_02 hover:bg-gray_03"
              >
                <Image
                  src={"/icons/icArrowRight.svg"}
                  alt="nextButton"
                  width={50}
                  height={50}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const swiperRef = useRef<any>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<SolutionsData>();

  return (
    <>
      <SolutionsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <SolutionsModalCard
          setIsModalOpen={setIsModalOpen}
          setModalContent={setModalContent}
          {...modalContent}
        />
      </SolutionsModal>
      {isMD ? (
        <div className="mb-20 w-full">
          <Titles />
          <div>
            <Swiper slidesPerView={1.3} centeredSlides loop>
              {solutionWeOfferYouData.map((item, index) => (
                <SwiperSlide key={index}>
                  <SolutionsCard
                    setIsModalOpen={setIsModalOpen}
                    setModalContent={setModalContent}
                    {...item}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      ) : (
        <div className="flex flex-row md:grid md:grid-cols-2 items-center justify-center h-screen w-full">
          <Titles />
          <div>
            <Swiper
              onBeforeInit={(swiper) => {
                swiperRef.current = swiper;
              }}
              noSwiping
              loop
              slidesPerView={1.6}
              speed={600}
              effect={"creative"}
              slidesPerGroupSkip={4}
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
              {solutionWeOfferYouData.map((item, index) => (
                <SwiperSlide key={index}>
                  <SolutionsCard
                    setIsModalOpen={setIsModalOpen}
                    setModalContent={setModalContent}
                    {...item}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {isMD ? (
            <div className="flex w-full justify-center bg-red-200">
              <div className="swiper-custom-pagination" />
            </div>
          ) : null}
        </div>
      )}
    </>
  );
}
