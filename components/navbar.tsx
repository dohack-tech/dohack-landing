import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";
import useMediaQuery from "./useMediaQuery";
import useOnClickOutside from "./useOnClickOutside";

const CLOSE_VELOCITY = -60;
const CLOSE_THRESHOLD = 140;

export default function NavBar() {
  const isSM = useMediaQuery("(max-width: 639px)");
  const navBarRef = useRef();
  const [isNavBarOpen, setIsNavBarOpen] = useState(false);

  useOnClickOutside(() => setIsNavBarOpen(false), navBarRef);

  const { t } = useTranslation("navbar");
  return (
    <nav className="relative max-w-7xl m-auto flex flex-1 flex-row items-center p-6 pl-10 justify-center sm:justify-between">
      <button
        className="absolute sm:hidden left-4 m-auto"
        role="button"
        onClick={() => setIsNavBarOpen(true)}
      >
        <Image
          className="fill-white"
          alt={t("Open navigation menu")}
          src="/icons/menu.svg"
          width={24}
          height={24}
        />
      </button>
      <Link href="/">
        <a>
          <Image
            src="/dohackLogoWhite.svg"
            alt="Do Hack"
            objectFit="contain"
            width={141}
            height={28}
          />
        </a>
      </Link>
      <motion.div
        drag={isSM ? "x" : false}
        dragSnapToOrigin
        onPanEnd={(_event, info) => {
          if (info.velocity.x < -60 || info.point.x < CLOSE_THRESHOLD) {
            setIsNavBarOpen(false);
          }
        }}
        dragConstraints={{ left: -200, right: 0 }}
        dragMomentum={false}
        dragElastic={false}
        className={`bg-black transition-all duration-500 ${
          isNavBarOpen ? "left-0" : "-left-full"
        } fixed sm:relative sm:flex top-0 bottom-0 sm:inset-auto z-50 sm:z-auto p-6 sm:p-0`}
        ref={navBarRef}
      >
        <button
          role="button"
          className="fill-white sm:hidden"
          onClick={() => setIsNavBarOpen(false)}
        >
          <Image
            alt={t("Close navigation menu")}
            src="/icons/window-close.svg"
            width={24}
            height={24}
          />
        </button>
        <NavLinks
          className="flex flex-col items-start space-y-10 space-x-0 sm:items-center sm:space-y-0 sm:space-x-16 sm:flex-row"
          onMouseUp={(event) => {
            if (
              (event.target as HTMLInputElement)?.tagName.toLowerCase() !== "ul"
            ) {
              setIsNavBarOpen(false);
            }
          }}
        >
          <li className="pt-20 sm:pt-0">
            <ButtonLink href="/lets-work-together">
              {t("Contact Us 🖖 👽")}​
            </ButtonLink>
          </li>
        </NavLinks>
      </motion.div>
    </nav>
  );
}
