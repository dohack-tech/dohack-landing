import Image from "next/image";
import { useTranslation } from "react-i18next";
import apolloVector from "../public/apolloVector.png";
import instagram from "../public/instagram.png";
import facebook from "../public/facebook.png";
import linkedin from "../public/linkedin.png";
import youtube from "../public/youtube.png";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";
import { Parallax } from "react-scroll-parallax";

export default function Footer() {
  const { t } = useTranslation("footer");
  return (
    <footer className="bg-highlight text-black p-4 md:p-20 overflow-hidden">
      <div className="md:max-w-7xl m-auto ">
        <div className="flex flex-row items-center md:items-end justify-between mb-16">
          <div className="flex flex-col md:flex-row md:items-end space-x-5">
            <Parallax translateY={[-5, 20]}>
              <Image alt="Apollo" src={apolloVector} />
            </Parallax>
            <div className="font-highlight">
              <p className="text-2xl md:text-5xl">{t("Your Journey")}</p>
              <p className="text-2xl md:text-5xl">{t("to the future")}</p>
              <p className="text-purple-dohack text-2xl md:text-7xl">
                {t("starts")}
              </p>
              <p className="text-purple-dohack text-2xl md:text-7xl">
                {t("here")}
              </p>
              <p className="text-2xl md:text-xl">{t("do|hack| ®")}</p>
            </div>
          </div>
          <NavLinks className="flex-col items-end space-y-5" light />
        </div>
        <div className="flex flex-col md:flex-row space-y-5 items-center justify-between mb-6">
          <div className="flex flex-row space-x-16 font-numans uppercase">
            <a href="">
              <Image src={instagram} alt="Instagram" />
            </a>
            <a href="">
              <Image src={facebook} alt="Facebook" />
            </a>
            <a href="">
              <Image src={linkedin} alt="Linkedin" />
            </a>
            <a href="">
              <Image src={youtube} alt="YouTube" />
            </a>
          </div>
          <div className="flex flex-row space-x-10 font-numans uppercase">
            <p>{t("Miami 🇺🇸")}​</p>
            <p>{t("Buenos Aires 🇦🇷​")}</p>
          </div>
          <ButtonLink light href="/contact-us">
            {t("Contact Us 🖖 👽​")}​
          </ButtonLink>
        </div>
        <p className="text-xs">{t("Copyright © do|hack|® 2022")}</p>
      </div>
    </footer>
  );
}
