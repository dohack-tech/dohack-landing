import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";
import verticalArrow from "../../public/verticalArrow.png";
import apolloStatuePose from "../../public/apolloStatuePose.png";
import videoPreview1 from "../../public/videos/videoPreview1.png";
import videoPreview2 from "../../public/videos/videoPreview2.png";
import videoPreview3 from "../../public/videos/videoPreview3.png";
import ButtonLink from "../button-link";
import GlitchedImage from "../glitched-image";
import Section from "../section";
import VideoWindow from "../video-window";

export default function AcademySection() {
  const { t } = useTranslation("academySection");

  return (
    <Section
      className="pt-20 pb-0 overflow-x-hidden"
      containerClassName="overflow-y-hidden"
      id="academy"
    >
      <div className="absolute -z-10 bg-white -bottom-10 sm:-bottom-20">
        <GlitchedImage src={apolloStatuePose} />
      </div>
      <h2 className="font-highlight">
        <span className="block text-highlight text-4xl md:text-6xl">
          {t("do|hack|")}
        </span>
        <span className="block text-[12vw] md:text-8xl">{t("Academy")}</span>
      </h2>
      <div className="flex flex-col md:flex-row items-start">
        <div className="flex flex-col items-start">
          <p className="font-highlight text-highlight">
            {t("Blockchain offerings")}
          </p>
          <p>{t("Enterprise blockchain services")}</p>
          <p className="pb-6">
            {t("to build a better ")}
            <span className="font-highlight text-highlight">{t("future")}</span>
          </p>
          {/* <ButtonLink href="/blockchain">{t("View More")}</ButtonLink> */}
          <Parallax className="pt-24 pb-24" translateY={[-20, 30]}>
            <Image src={verticalArrow} alt="" priority />
          </Parallax>
        </div>
        <div className="flex flex-col relative items-center h-96 md:p-14 md:h-auto ">
          <Parallax translateY={["10px", "-10px"]}>
            <VideoWindow
              className="absolute w-60 left-16 lg:w-96 lg:left-52"
              preview={videoPreview2}
              videoSrc="videos/video2.mp4"
            />
          </Parallax>
          <Parallax translateX={["-5px", "5px"]}>
            <VideoWindow
              className="absolute w-32 left-5 top-32 lg:w-72 lg:top-52"
              preview={videoPreview1}
              videoSrc="videos/video1.mp4"
            />
          </Parallax>
          <Parallax translateX={["5px", "-5px"]}>
            <VideoWindow
              className="absolute w-40 top-28 left-44 lg:w-80 lg:left-96 lg:top-44"
              preview={videoPreview3}
              videoSrc="videos/video3.mp4"
            />
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
