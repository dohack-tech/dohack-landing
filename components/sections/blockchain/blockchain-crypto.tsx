import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import VideoWindow from "../../video-window";
import WindowContainer from "../../window-container";
import videoPreview4 from "../../../public/videos/videoPreview4.jpeg";
import { useTranslation } from "react-i18next";

export default function BlockchainAndCrypto() {
  const { t } = useTranslation("blockchain-crypto");
  return (
    <Section className="mb-10 lg:mb-0 mt-[112px] lg:h-[calc(100vh-214px)]">
      <div className="w-full flex flex-col lg:flex-row">
        <div className="w-full lg:w-[50%] 2xl:w-[700px]">
          <h2 className="traking-[-4%] w-full font-highlight text-4xl	lg:leading-[50px] lg:text-[60px] xl:leading-[60px] xl:text-[70px] 2xl:leading-[80px] 2xl:text-[90px]">
            {t("Blockchain")}
            <br />
            <span className="text-highlight text-4xl lg:leading-[70px] lg:text-[80px] 2xl:leading-[100px] 2xl:text-[118px]">
              {" & "}
            </span>
            {t("Crypto")}
          </h2>
          <p className="text-[23px] leading-[27.6px] w-full mt-[20px]">
            <span className="text-highlight font-highlight">
              {t("Blockchain Offerings")}
            </span>
            <br />
            {t("Enterprise blockchain services")}
            <br />
            {t("to build a better")}
            <span className="text-highlight font-highlight"> future</span>
          </p>
          <p className="mt-[23px] text-base max-w-[600px]">
            {t(
              "Blockchain is changing the way the world lives and works – but it's only a means to an end, not the end itself. We can help you apply this technology to drive your transformation into the future."
            )}
          </p>
        </div>
        <div className="flex items-center justify-center relative mt-10 w-full lg:ml-auto lg:my-0 lg:w-[40%] 2xl:w-[468px]">
          <WindowContainer className="hidden w-full lg:block max-w-[468px] absolute top-0 ml-[46px] mt-[30px] bg-black h-full" />
          <WindowContainer className="hidden w-full lg:block max-w-[468px] absolute top-0 ml-[22px] mt-[15px] bg-black h-full" />
          <VideoWindow
            className="w-full bg-black lg:max-w-[468px] lg:absolute lg:top-0 h-full"
            preview={videoPreview4}
            videoSrc="videos/video4.mp4"
          />
        </div>
      </div>
    </Section>
  );
}

BlockchainAndCrypto.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
