import Image from "next/image";
import { useTranslation } from "react-i18next";
import NavLink from "./nav-link";
import backIcon from "../public/icons/back.svg";

export default function NavBarSimple() {
  const { t } = useTranslation("navbar-simple");
  return (
    <nav className="mx-auto w-full flex items-center h-[92px] md:max-w-7xl p-4 md:p-12 md:pl-10 ">
      <NavLink light={true} href="/">
        <Image
          src={backIcon}
          alt={t("back button icon")}
          objectFit="contain"
          width={34}
          height={34}
        />
      </NavLink>
    </nav>
  );
}
