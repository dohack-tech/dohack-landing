import Image from "next/image";
import { useTranslation } from "react-i18next";
import dohackLogoWhite from "../public/dohackLogoWhite.png";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function NavBar() {
  const { t } = useTranslation("navbar");
  return (
    <nav className="max-w-7xl m-auto px-4 md:px-20 flex flex-1 flex-col items-center md:flex-row p-6 justify-between">
      <Image
        src={dohackLogoWhite}
        alt="dohack"
        objectFit="contain"
        layout="fixed"
        width="137px"
      />
      <NavLinks className="hidden md:visible">
        <li className="p-1">
          <ButtonLink href="/contact-us">{t("Contact Us 🖖 👽")}​</ButtonLink>
        </li>
      </NavLinks>
    </nav>
  );
}
