import { useTranslation } from "react-i18next";
import NavLink from "./nav-link";
import ScrollLink from "./scroll-link";
import { ComponentProps } from "react";

const ENABLE_LINKS = true;

interface Props extends ComponentProps<"ul"> {
  children?: React.ReactNode;
  className?: string;
  light?: boolean;
  onClick?: () => void;
}

export default function NavLinks({
  children,
  className = "",
  light,
  onClick,
  ...props
}: Props) {
  const { t } = useTranslation("navbar");
  return (
    ENABLE_LINKS && (
      <ul
        className={`mt-8 md:mt-0 flex flex-wrap flex-row md:space-x-1 lg:space-x-4 ${className} `}
        {...props}
      >
        {/* <NavLink light={light} href="/about-us">
          <text className="font-inter font-normal text-sm">
            {t("Digital Studios")}
          </text>
        </NavLink>
        <NavLink light={light} href="/about-us">
          <text className="font-inter font-normal text-sm">
            {t("Projects")}
          </text>
        </NavLink> */}
        <NavLink light={light} href="/projects">
          <text className="font-inter font-normal text-xs">
            {t("Projects")}
          </text>
        </NavLink>
        <NavLink light={light} href="/about-us">
          <text className="font-inter font-normal text-xs">
            {t("About Us")}
          </text>
        </NavLink>
        <ScrollLink
          onClick={onClick}
          light={light}
          href="open-positions"
          path="/about-us"
          offset={-100}
        >
          <text className="font-inter font-normal text-xs">{t("Careers")}</text>
        </ScrollLink>
        {children}
      </ul>
    )
  );
}
