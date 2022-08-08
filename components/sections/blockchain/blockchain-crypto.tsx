import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import VideoWindow from "../../video-window";
import WindowContainer from "../../window-container";
import videoPreview2 from "../../../public/videos/videoPreview2.png";
import { useTranslation } from "react-i18next";

export default function BlockchainAndCrypto() {
  const { t } = useTranslation("blockchain-crypto");
  return (
    <Section className="md:mb-[30vh]">
      <div className="flex w-full">
        <div className="w-[60%]">
          <h2 className="traking-[-4%] w-full text-[90px] font-highlight leading-[80px]">
            Blockchain <br />
            <span className="text-[118px] text-highlight leading-[100px]">
              {" "}
              &{" "}
            </span>
            Crypto
          </h2>
          <p className="text-text-2xl w-[50%] mt-[20px]">
            <span className="text-highlight font-highlight">
              Blockchain Offerings
            </span>
            <br />
            Enterprise blockchain services to build a better
            <span className="text-highlight font-highlight"> future</span>
          </p>
          <p className="mt-[23px] text-base max-w-[600px]">
            Blockchain is changing the way the world lives and works &apos; but
            it&apos;s only a means to an end, not the end itself. We can help
            you apply this technology to drive your transformation into the
            future.
          </p>
        </div>
        <div className="relative flex items-center justify-center ml-auto w-[40%] z-30">
          <WindowContainer className="w-[468px] absolute h-[300px] ml-[46px] mt-[60px] bg-black" />
          <WindowContainer className="w-[468px] absolute h-[300px] ml-[22px] mt-[30px] bg-black" />
          <VideoWindow
            className="w-[468px] absolute bg-black"
            preview={videoPreview2}
            videoSrc="videos/video2.mp4"
          />
        </div>
      </div>
    </Section>
  );
}

BlockchainAndCrypto.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
