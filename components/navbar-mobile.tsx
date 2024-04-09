import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Squash as Hamburger } from "hamburger-react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";
import { useRouter } from "next/router";
import Appear from "./appear";

export default function NavbarMobile() {
  const { t } = useTranslation("navbar");
  const [isNavBarOpen, setIsNavBarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      setIsNavBarOpen(false);
    };

    router.events.on("routeChangeStart", handleRouteChange);

    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
    };
  }, [router]);

  return (
    <Appear Tag="nav">
      <div className="flex flex-1 justify-between items-start bg-white z-40 rounded-full top-6 mx-4 px-3 py-3 fixed right-0 left-0">
        <div className="flex items-center">
          <button
            className={`flex bg-gray_02 rounded-full ${
              isNavBarOpen ? "bg-[#1E4F1E]" : "bg-gray_02"
            }`}
          >
            <Hamburger
              toggled={isNavBarOpen}
              toggle={setIsNavBarOpen}
              size={20}
              color={`${isNavBarOpen ? "white" : "black"}`}
            />
          </button>
          <Link href="/">
            <a className="flex ml-2">
              <Image
                src="/dohackLogoBlackSmall.svg"
                alt="Do Hack"
                objectFit="contain"
                width={46}
                height={24}
              />
            </a>
          </Link>
        </div>
        <ButtonLink
          href="/lets-work-together"
          className="bg-green-dohack hover:bg-green-dark hover:text-white self-center py-3"
        >
          {t("Contact Us")}​
        </ButtonLink>
        <motion.div
          initial={false}
          animate={{ height: isNavBarOpen ? "92vh" : "auto" }}
          className="flex flex-1 justify-between items-start bg-white -z-40 rounded-3xl top-10 mx-4 px-2 fixed right-0 left-0 overflow-hidden"
          transition={{ type: "tween" }}
        >
          <AnimatePresence>
            {isNavBarOpen && (
              <motion.div
                className="absolute top-10 left-0 right-0 mx-4"
                key="navlinks"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <NavLinks
                  onClick={() => setIsNavBarOpen(false)}
                  className="flex-col"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </Appear>
  );
}
