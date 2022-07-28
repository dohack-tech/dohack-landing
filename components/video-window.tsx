import Image from "next/image";
import { ComponentProps, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import videoIcon from "../public/videoIcon.png";
import Window from "./window";

export default function VideoWindow({
  className = "",
  preview,
  videoSrc,
  children,
}: {
  className?: string;
  preview?: ComponentProps<typeof Image>["src"];
  videoSrc?: string;
  children?: React.ReactNode;
}) {
  const [videoPlayed, setVideoPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { t } = useTranslation();
  return (
    <Window
      className={`border border-white ${className}`}
      onMouseEnter={() => {
        videoRef.current
          ?.play()
          .then(() => setVideoPlayed(true))
          .catch(() => setVideoPlayed(false));
      }}
      onMouseLeave={() => {
        videoRef.current?.pause();
      }}
      mainContent={
        <>
          {videoSrc && (
            <video
              ref={videoRef}
              className="absolute inset-2 w-[calc(100%-1rem)]"
              muted
              loop
            >
              <source src={videoSrc} type="video/mp4" />
              {t("Your browser does not support the video tag.")}
            </video>
          )}
          <Image
            className={`transition-opacity duration-700 ${
              videoPlayed ? "opacity-0" : "opacity-1"
            }`}
            objectFit="fill"
            layout="responsive"
            src={preview}
            alt=""
          />
        </>
      }
    >
      {children}
    </Window>
  );
}
