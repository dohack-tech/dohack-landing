import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export enum Services {
  UX_DESIGN = "UX_DESIGN",
  WEB = "WEB",
  APP = "APP",
  PRODUCT_DIRECTION = "PRODUCT_DIRECTION",
}

const servicesData = [
  {
    service: Services.UX_DESIGN,
    icon: "/icons/icDesign.svg",
    title: "UX Design",
    content:
      "Our solutions are also user-centered and we carry visual design as part of our essence, developing world-class interfaces.",
  },
  {
    service: Services.WEB,
    icon: "/icons/icBuild.svg",
    title: "Web",
    content:
      "We develop simple and cool UI interactions arraund our designs, for every product which needs a web channel for their users.",
  },
  {
    service: Services.APP,
    icon: "/icons/icMobileWhite.svg",
    title: "App",
    content:
      "We design beautifull apps, with strong home pages and simple onboardings. We manage all diferents states from develop to launch.",
  },
  {
    service: Services.PRODUCT_DIRECTION,
    icon: "/icons/icRocket.svg",
    title: "Product Direction",
    content:
      "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
  },
];

//TODO: use some prop or something to show only the indicated services

export default function ImplementedServices({ color }: { color: string }) {
  const { t } = useTranslation();
  function Card({
    icon,
    title,
    content,
  }: {
    icon: string;
    title: string;
    content: string;
  }) {
    return (
      <div className="flex flex-col lg:flex-row">
        <div className="rounded-[50px] bg-white flex flex-col p-14 w-full mt-6">
          <div
            className="flex items-center p-8 rounded-full self-start"
            style={{ backgroundColor: color }}
          >
            <Image src={icon} width={41} height={41} alt="" />
          </div>
          <p className="font-firaSansCondensed font-extrabold text-4xl lg:text-3xl mt-12">
            {title}
          </p>
          <p className="font-inter text-lg lg:text-base mt-4">{content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center pt-44 pb-8 lg:pb-28 px-4 md:px-14 lg:px-32 w-full">
      <p className="font-firaSansCondensed font-extrabold text-4xl lg:text-5xl text-center">
        {t("¿What services do we implement in this development?")}
      </p>
      <p className="font-inter text-lg text-center my-4">
        {t(
          "you support different companies necessities trough our knowledge in different areas of digital product development"
        )}
      </p>
      <div className="lg:flex lg:flex-row xl:space-x-8 2xl:space-x-14 ">
        {servicesData.map((props, index) => (
          <Card {...props} key={`services-implemented-${index}`} />
        ))}
      </div>
    </div>
  );
}
