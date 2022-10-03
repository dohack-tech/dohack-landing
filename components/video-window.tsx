import Image from "next/image";
import { ComponentProps, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import WindowContainer from "./window-container";

export default function VideoWindow({
  className = "",
  preview,
  videoSrc,
  children,
  priority,
}: {
  className?: string;
  preview?: ComponentProps<typeof Image>["src"];
  videoSrc?: string;
  children?: React.ReactNode;
  priority?: boolean;
}) {
  const [videoPlayed, setVideoPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { t } = useTranslation();
  return (
    <WindowContainer
      className={className}
      onMouseEnter={() => {
        videoRef.current
          ?.play()
          .then(() => setVideoPlayed(true))
          .catch(() => setVideoPlayed(false));
      }}
      onMouseLeave={() => {
        videoRef.current?.pause();
      }}
      after={children}
    >
      {videoSrc && (
        <video
          ref={videoRef}
          className="m-auto absolute inset-2 w-[calc(100%-1rem)]"
          muted
          loop
        >
          <source src={videoSrc} type="video/mp4" />
          {t("Your browser does not support the video tag.")}
        </video>
      )}
      <Image
        className={`m-auto transition-opacity duration-700 ${
          videoPlayed ? "opacity-0" : "opacity-1"
        }`}
        objectFit="fill"
        layout="responsive"
        src={preview}
        priority={priority}
        alt=""
      />
    </WindowContainer>
  );
}
