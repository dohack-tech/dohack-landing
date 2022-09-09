import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import Image from "next/image";
import blockchainAcademy from "../../../public/Blockchain-academy.jpeg";
import dohackSticker from "../../../public/dohackSticker.png";
import { useTranslation } from "react-i18next";

export default function BlockchainAcademy() {
  const { t } = useTranslation("blockchain-academy");
  return (
    <Section>
      <div className="relative w-full">
        <div className="w-full flex justify-center items-center h-[600px] 2xl:h-[100vh]">
          <Image
            src={blockchainAcademy}
            alt={t("Apollo white")}
            className="w-full"
          />
        </div>
        <div className="absolute top-[62px] right-[-62px]">
          <Image
            src={dohackSticker}
            width={124}
            height={124}
            alt={t("Sticker Dohack")}
          />
        </div>
      </div>
      <div className="z-10 mt-[-150px]">
        <h2 className="flex flex-wrap items-center font-highlight leading-[30px] text-[35px]  sm:leading-[50px] sm:text-[55px] lg:text-[112px] lg:leading-[102px]">
          <span className="text-highlight leading-[30px] text-[35px]  sm:leading-[50px] sm:text-[55px] md:leading-[70px] md:text-[75px] lg:leading-[115px] lg:text-[125px] 2xl:text-[160px]">
            {t("Blockchain")}
          </span>
          {t("academy")}
        </h2>
        <p className="mt-3 w-full font-numans inline-block text-xl lg:w-[511px] lg:ml-[19px] lg:mt-0">
          {t(
            "Join us to achive the Blockchain revolution, The blockchain academy will help you to acquire all the main tools to start building this new world!"
          )}
        </p>
      </div>
    </Section>
  );
}

BlockchainAcademy.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
