import { useTranslation } from "react-i18next";
import NavLink from "./nav-link";
import ButtonLink from "./button-link";
import ScrollLink from "./scroll-link";

const ENABLE_LINKS = true;

export default function NavLinks({
  children,
  className = "",
  light,
}: {
  children?: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  const { t } = useTranslation("navbar");
  return (
    ENABLE_LINKS && (
      <ul
        className={`mt-8 md:mt-0 flex flex-wrap flex-row space-x-16 ${className}`}
      >
        {/* <NavLink light={light} href="projects">
          {t("Projects")}
        </NavLink>
        <NavLink light={light} href="blockchain">
          {t("Blockchain")}
        </NavLink> */}
        <NavLink light={light} href="/about-us">
          {t("About Us")}
        </NavLink>
        {/* <NavLink light={light} href="academy">
          {t("Academy")}
        </NavLink> */}
        {children}
      </ul>
    )
  );
}
