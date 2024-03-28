import React from "react";
import Image from "next/image";
import ButtonLink from "../../button-link";
import { useTranslation } from "react-i18next";

export interface ProjectLinksData {
  webLink?: string;
  playStoreLink?: string;
  appStoreLink?: string;
}

export default function ProjectLinks({
  webLink,
  appStoreLink,
  playStoreLink,
}: ProjectLinksData) {
  const { t } = useTranslation();
  return (
    <div className="flex space-x-2 space-y-2 xl:space-y-0 items-start justify-between md:justify-evenly lg:justify-start mt-14 xl:mt-24">
      {webLink && (
        <ButtonLink
          href={webLink}
          className="flex self-end bg-white m-0 hover:scale-110 transition-all px-3"
        >
          <p className="font-inter text-sm py-1">{t("Go to web")}</p>
        </ButtonLink>
      )}
      {playStoreLink && (
        <ButtonLink
          href={playStoreLink}
          className="bg-black hover:scale-110 transition-all px-3"
        >
          <div className="flex items-center py-0.5 cursor-pointer">
            <Image
              src="/icons/icGooglePlayDownload.svg"
              width={105}
              height={24}
              alt="google-play-logo"
            />
          </div>
        </ButtonLink>
      )}
      {appStoreLink && (
        <ButtonLink
          href={appStoreLink}
          className="bg-black hover:scale-110 transition-all px-3"
        >
          <div className="flex items-center py-0.5 cursor-pointer">
            <Image
              src="/icons/icAppStoreDownload.svg"
              width={105}
              height={24}
              alt="app-store-logo"
            />
          </div>
        </ButtonLink>
      )}
    </div>
  );
}
