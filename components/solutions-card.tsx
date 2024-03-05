import React from "react";
import Image from "next/image";
import { SolutionsData } from "../constants/data";
import { useTranslation } from "react-i18next";
import useMediaQuery from "./useMediaQuery";

interface CardProps extends SolutionsData {
  setIsModalOpen?: (value: React.SetStateAction<boolean>) => void;
  setModalContent?: (value: React.SetStateAction<SolutionsData>) => void;
}

export default function SolutionsCard({
  setIsModalOpen,
  setModalContent,
  ...props
}: CardProps) {
  const { t } = useTranslation("startSection");
  const isSM = useMediaQuery("(max-width: 768px)");

  function handleOnClick() {
    setIsModalOpen(true);
    setModalContent({ ...props });
  }

  function ViewMoreButton() {
    return (
      <button
        onClick={handleOnClick}
        className={`mt-4 py-4 px-6 rounded-full font-inter font-semibold ${buttonClassname}`}
      >
        {t("View more")}
      </button>
    );
  }

  const {
    containerClassname,
    logoBgColor,
    buttonClassname,
    title,
    content,
    logo,
    backgroundColor,
  } = props;
  return (
    <div
      className={`flex flex-col items-start h-[460px] lg:h-[580px] 2xl:h-[600px] mx-4 lg:mx-2 p-8 md:p-14 rounded-3xl ${containerClassname}`}
      style={{ backgroundColor }}
    >
      <div
        className="inline-grid p-6 rounded-full"
        style={{ backgroundColor: logoBgColor }}
      >
        <Image src={logo} width={32} height={30} alt="" />
      </div>
      <div className="flex flex-col flex-1 mt-6 items-start justify-start">
        <h4 className="font-firaSansCondensed text-3xl lg:text-4xl xl:text-6xl 2xl:text-7xl font-extrabold mb-4">
          {title}
        </h4>
        <div className="flex flex-1 items-center">
          <p className="mt-1 text-xl xl:text-2xl 2xl:text-4xl">{content}</p>
        </div>
      </div>
      <ViewMoreButton />
    </div>
  );
}
