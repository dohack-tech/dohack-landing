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
    <div className="flex flex-col lg:flex-row self-start mt-4">
      {webLink && (
        <ButtonLink
          href={webLink}
          className="inline self-start lg:self-center bg-white "
        >
          <p className="font-inter text-sm py-3">{t("Go to web")}</p>
        </ButtonLink>
      )}
      {playStoreLink && (
        <ButtonLink
          href={playStoreLink}
          className="bg-black mt-4 lg:mt-0 lg:ml-2 self-start"
        >
          <div className="flex items-center py-2 cursor-pointer">
            <Image
              src="/icons/icGooglePlayDownload.svg"
              width={114}
              height={29}
              alt="google-play-logo"
            />
          </div>
        </ButtonLink>
      )}
      {appStoreLink && (
        <ButtonLink
          href={appStoreLink}
          className="bg-black mt-4 lg:mt-0 lg:ml-2 self-start"
        >
          <div className="flex items-center py-2 cursor-pointer">
            <Image
              src="/icons/icAppStoreDownload.svg"
              width={114}
              height={29}
              alt="app-store-logo"
            />
          </div>
        </ButtonLink>
      )}
    </div>
  );
}
