import { useTranslation } from "react-i18next";
import Section from "../../section";
import changemakers from "../../../public/changemakers.png";
import Image from "next/image";
import useMediaQuery from "../../useMediaQuery";

export default function ChangemakersSection() {
  const { t } = useTranslation("ChangemakersSection");
  const isMD = useMediaQuery("(max-width: 768px)");

  return (
    <div className="bg-brown flex h-screen">
      <div className="flex flex-col md:grid md:grid-cols-2 justify-center lg:justify-between items-center w-full mx-4 md:mx-14 lg:mx-32 py-32 lg:py-10">
        <div className="flex flex-col w-full text-pink_02 font-firaSansCondensed font-extrabold capitalize text-center sm:text-left text-5xl xl:text-6xl 2xl:text-7xl">
          <p className="text-center md:text-start">{t("Empowering")}</p>
          <p className="text-center md:text-start">{t("changemakers: ")}</p>
          <p className="text-center md:text-start">{t("Your Ideas,")}</p>
          <p className="text-center md:text-start">{t("Our Expertise.")}</p>
          <p className="text-pink_02 font-normal font-inter text-base text-center md:text-start mt-4">
            {t("From startups to industry leaders, we stand by those")}
          </p>
          <p className="text-pink_02 font-normal font-inter text-base text-center md:text-start">
            {t("who are shaping tomorrow's world, today.")}
          </p>
        </div>
        <div className="mt-10 md:mt-0 flex justify-end">
          <Image
            className="rounded-full"
            width={isMD ? 385 : 787}
            height={isMD ? 260 : 528}
            alt="changemakers-image"
            src={changemakers}
            quality={100}
          />
        </div>
      </div>
    </div>
  );
}
