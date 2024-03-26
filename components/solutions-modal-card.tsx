import React from "react";
import Image from "next/image";
import { SolutionsData } from "../constants/data";
import { useTranslation } from "react-i18next";

interface SolutionsModalCardProps extends SolutionsData {
  setIsModalOpen?: (value: React.SetStateAction<boolean>) => void;
  setModalContent?: (value: React.SetStateAction<SolutionsData>) => void;
}

export default function SolutionsModalCard({
  setIsModalOpen,
  setModalContent,
  ...props
}: SolutionsModalCardProps) {
  const { t } = useTranslation("startSection");

  const {
    containerClassname,
    logoBgColor,
    buttonClassname,
    title,
    content,
    extraContent,
    extraImage,
    logo,
    backgroundColor,
  } = props;

  function handleOnClick() {
    setIsModalOpen(false);
    setModalContent({ ...props });
  }

  function ViewMoreButton({ extraClassName }: { extraClassName?: string }) {
    return (
      <div className="flex justify-end md:justify-start">
        <button
          onClick={handleOnClick}
          className={`md:mt-0 py-4 px-6 self-end rounded-full font-inter font-semibold ${buttonClassname} ${extraClassName}`}
        >
          {t("Close")}
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl p-10 md:flex flex-row ${containerClassname}`}
      style={{ backgroundColor }}
    >
      <div className="md:flex md:flex-col md:justify-between md:mr-12">
        <div
          className="inline-grid self-start p-6 rounded-full mb-2"
          style={{ backgroundColor: logoBgColor }}
        >
          <Image src={logo} width={32} height={30} alt="" />
        </div>
        <h4 className="font-firaSansCondensed text-4xl lg:text-4xl xl:text-6xl 2xl:text-7xl font-bold mb-2">
          {title}
        </h4>
        <p className="text-xl mb-2">{content}</p>
        <div className="hidden md:block">
          <ViewMoreButton />
        </div>
      </div>
      <div>
        <div className="w-full h-36 md:h-48 lg:h-60 relative mb-2">
          <Image
            src={extraImage}
            layout="fill"
            alt=""
            style={{ borderRadius: 35 }}
          />
        </div>
        <p className="text-lg">{extraContent}</p>
      </div>
      <div className="block md:hidden">
        <ViewMoreButton />
      </div>
    </div>
  );
}
