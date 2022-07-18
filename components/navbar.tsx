import Image from "next/image";
import { useTranslation } from "react-i18next";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function NavBar() {
  const { t } = useTranslation("navbar");
  return (
    <nav className="max-w-7xl m-auto px-4 md:px-20 flex flex-1 flex-col items-center md:flex-row p-6 justify-between">
      <Image
        src="/dohackLogoWhite.svg"
        alt="dohack"
        objectFit="contain"
        width={141}
        height={28}
      />
      <NavLinks className="hidden md:flex">
        <li className="p-1">
          <ButtonLink href="/contact-us">{t("Contact Us 🖖 👽")}​</ButtonLink>
        </li>
      </NavLinks>
    </nav>
  );
}
