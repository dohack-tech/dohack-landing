import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function NavBar() {
  const { t } = useTranslation("navbar");
  return (
    <nav className="max-w-7xl m-auto flex flex-1 flex-col items-center md:flex-row p-6 pl-10 justify-between">
      <Link href="/">
        <a>
          <Image
            src="/dohackLogoWhite.svg"
            alt="dohack"
            objectFit="contain"
            width={141}
            height={28}
          />
        </a>
      </Link>
      <NavLinks className="hidden md:flex">
        <li>
          <ButtonLink href="/lets-work-together">
            {t("Contact Us 🖖 👽")}​
          </ButtonLink>
        </li>
      </NavLinks>
    </nav>
  );
}
