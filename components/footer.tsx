import Image from "next/image";
import { useTranslation } from "react-i18next";
import ButtonLink from "./button-link";
import SocialMediaButton from "./social-media-button";
import useMediaQuery from "./useMediaQuery";

import apolloVector from "../public/apolloVector.svg";

const socialMediaItems = [
  {
    linkHref: "https://www.instagram.com/dohack.tech/",
    imageAlt: "Instagram",
    imageSrc: "/instagram.svg",
  },
  //   {
  //     linkHref: "https://www.instagram.com/dohack.tech/",
  //     imageAlt: "Facebook",
  //     imageSrc: "/facebook.svg",
  //   },
  {
    linkHref: "https://www.linkedin.com/company/do-hack",
    imageAlt: "Linkedin",
    imageSrc: "/linkedin.svg",
  },
  //   {
  //     linkHref: "https://www.instagram.com/dohack.tech/",
  //     imageAlt: "Youtube",
  //     imageSrc: "/youtube.svg",
  //   },
  //   {
  //     linkHref: "https://www.instagram.com/dohack.tech/",
  //     imageAlt: "x",
  //     imageSrc: "/x.svg",
  //   },
];

export default function Footer() {
  const { t } = useTranslation("footer");
  const isSM = useMediaQuery("(max-width: 768px)");

  function Copyright() {
    return (
      <p className="font-inter text-xs">
        {t("Copyright © do|hack|® {{year}}", {
          year: new Date().getFullYear(),
        })}
      </p>
    );
  }

  function Countries() {
    return (
      <div className="flex flex-row  md:self-center uppercase mr-0 md:mr-8">
        <div className="flex flex-row items-center mr-4 md:mr-8">
          <p className="mr-2">{t("Miami")}​</p>
          <Image alt="Miami" src="/flag-miami.svg" width={30} height={30} />
        </div>
        <div className="flex flex-row items-center">
          <p className="mr-2">{t("Buenos Aires​")}</p>
          <Image
            alt="Argentina"
            src="/flag-argentina.svg"
            width={30}
            height={30}
          />
        </div>
      </div>
    );
  }

  function ContactUsButton({ className }: { className?: string }) {
    return (
      <ButtonLink
        href="/lets-work-together"
        className={`bg-white hover:bg-green-dark hover:text-white py-3 text-xs ${className}`}
      >
        {t("Contact Us")}
      </ButtonLink>
    );
  }

  return (
    <footer className="bg-green-dohack text-black flex-1 flex-col p-6 md:px-20 md:pt-28 mb-4 md:mb-10 mx-4 md:mx-14 lg:mx-32 rounded-[50px]">
      <div className="flex flex-col md:flex-row items-start md:items-end mb-12 h-full">
        <div className="relative mt-8 md:mt-6 w-[186px] md:w-[298px] h-[270px] md:h-[301px]">
          <Image alt="Apollo" src={apolloVector} layout="fill" />
        </div>
        <div className="flex flex-col w-full md:ml-4">
          <div className="font-firaSansCondensed font-extrabold  mt-4">
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              {t("Your strategic partner")}
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              {t("In Digital Product")}
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl  xl:text-6xl 2xl:text-7xl">
              {t("Development")}
            </p>
          </div>
          <div className="flex flex-row space-x-2 md:space-x-4 font-numans uppercase mt-4 md:mt-10 justify-start">
            {socialMediaItems.map((item, index) => (
              <SocialMediaButton {...item} key={`socialItem-${index}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="md:pb-2">
        {isSM ? (
          <div className="flex flex-col mt-4">
            <Countries />
            <div className="flex flex-row justify-between items-center mt-4">
              <Copyright />
              <ContactUsButton className="py-6" />
            </div>
          </div>
        ) : (
          <div className="flex flex-row mb-4 justify-between items-center font-inter">
            <Copyright />
            <div className="flex items-center">
              <Countries />
              <ContactUsButton />
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
