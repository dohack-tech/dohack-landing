import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import useMediaQuery from "./useMediaQuery";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function NavbarWeb() {
  const { t } = useTranslation("navbar");
  const isMD = useMediaQuery("(max-width: 1024px)");

  const imageSrc = isMD ? "/dohackLogoBlackSmall.svg" : "/dohackLogoBlack.svg";
  return (
    <nav className="flex flex-1 justify-between items-center bg-white z-50 rounded-full fixed left-0 right-0 top-6 mx-2 md:mx-10 lg:mx-20 px-4 py-4">
      <div className="flex items-center">
        <Link href="/">
          <a className="flex ml-2">
            <Image
              src={imageSrc}
              alt="Do Hack"
              objectFit="contain"
              width={isMD ? 46 : 141}
              height={isMD ? 24 : 28}
            />
          </a>
        </Link>
      </div>
      <NavLinks className="flex flex-col items-start space-y-10 space-x-0 sm:items-center sm:space-y-0 sm:flex-row" />
      <ButtonLink
        href="/lets-work-together"
        className="bg-green-dohack hover:bg-green-dark hover:text-white"
      >
        {t("Contact Us")}​
      </ButtonLink>
    </nav>
  );
}
