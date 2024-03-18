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
      <div
        id="main"
        className="flex flex-col md:flex-row sm:items-center justify-center items-center antialiased md:mx-14 lg:mx-32"
      >
        <div
          id="texts"
          className="flex flex-col items-center order-1 mt-0 md:mt-2"
        >
          <div className="text-pink_02 font-firaSansCondensed font-extrabold capitalize text-center sm:text-left text-5xl xl:text-7xl">
            <p>{t("Empowering changemakers:")}</p>
            <p className="text-center md:text-start">{t("Your Ideas,")}</p>
            <p className="text-center md:text-start">{t("Our Expertise.")}</p>
          </div>
          <p className="text-pink_02 font-inter text-xl xl:text-2xl text-center md:text-start mt-4">
            {t(
              "From startups to industry leaders, we stand by those who are shaping tomorrow's world, today."
            )}
          </p>
        </div>
        <div className="order-3 mt-10 md:mt-0">
          <Image
            className="rounded-full"
            width={isMD ? 385 : 790}
            height={isMD ? 260 : 540}
            alt="changemakers-image"
            src={changemakers}
            quality={100}
          />
        </div>
      </div>
    </div>
  );
}
