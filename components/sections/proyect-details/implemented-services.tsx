import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export interface ImplementedServicesData {
  serviceIcon: string;
  serviceTitle: string;
  serviceContent: string;
}

export default function ImplementedServices({
  color,
  services,
}: {
  color: string;
  services: ImplementedServicesData[];
}) {
  const { t } = useTranslation();
  function Card({
    serviceIcon,
    serviceTitle,
    serviceContent,
  }: ImplementedServicesData) {
    return (
      <div className="flex flex-grow">
        <div className="rounded-[50px] bg-white flex flex-col p-10 w-full">
          <div
            className="flex items-center p-8 rounded-full self-start"
            style={{ backgroundColor: color }}
          >
            <Image src={serviceIcon} width={41} height={41} alt="" priority />
          </div>
          <p className="font-firaSansCondensed font-extrabold text-4xl lg:text-3xl mt-8">
            {serviceTitle}
          </p>
          <p className="font-inter text-lg lg:text-base mt-2">
            {serviceContent}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center pt-44 pb-8 lg:pb-28 px-4 md:px-14 lg:px-32 w-full">
      <p className="font-firaSansCondensed font-extrabold text-4xl lg:text-5xl text-center">
        {t("¿What services did we implement in this development?")}
      </p>
      <p className="font-inter text-lg text-center my-4">
        {t(
          "you support different companies necessities trough our knowledge in different areas of digital product development"
        )}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2  xl:grid-cols-4 gap-4 mt-8">
        {services.map((props, index) => (
          <Card {...props} key={`services-implemented-${index}`} />
        ))}
      </div>
    </div>
  );
}
