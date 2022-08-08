import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function NavBar() {
  const [isNavBarOpen, setIsNavBarOpen] = useState(true);

  const { t } = useTranslation("navbar");
  return (
    <nav className="max-w-7xl m-auto flex flex-1 flex-col items-center md:flex-row p-6 pl-10 justify-between">
      <button role="button" onClick={() => setIsNavBarOpen(true)}>
        =
      </button>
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
      <div
        className={`transition-all duration-500 ${
          isNavBarOpen ? "left-0" : "-left-full"
        } fixed top-0 bottom-0 p-6 bg-black z-50`}
      >
        <button role="button" onClick={() => setIsNavBarOpen(false)}>
          X
        </button>
        <NavLinks
          className="flex-col items-start space-y-10 space-x-0" /* classNameDesktop="hidden md:flex" */
        >
          <li className="pt-20">
            <ButtonLink href="/lets-work-together">
              {t("Contact Us 🖖 👽")}​
            </ButtonLink>
          </li>
        </NavLinks>
      </div>
    </nav>
  );
}
