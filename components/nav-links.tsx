import { useTranslation } from "react-i18next";
import NavLink from "./nav-link";
import ButtonLink from "./button-link";
import ScrollLink from "./scroll-link";
import { ComponentProps } from "react";

const ENABLE_LINKS = true;

interface Props extends ComponentProps<"ul"> {
  children?: React.ReactNode;
  className?: string;
  light?: boolean;
}

export default function NavLinks({
  children,
  className = "",
  light,
  ...props
}: Props) {
  const { t } = useTranslation("navbar");
  return (
    ENABLE_LINKS && (
      <ul
        className={`mt-8 md:mt-0 flex flex-wrap flex-row space-x-16 ${className}`}
        {...props}
      >
        <ScrollLink light={light} href="projects" path="/">
          {t("Projects")}
        </ScrollLink>
        <ScrollLink light={light} href="blockchain" path="/">
          {t("Blockchain")}
        </ScrollLink>
        <ScrollLink light={light} href="academy" path="/">
          {t("Academy")}
        </ScrollLink>
        <NavLink light={light} href="/about-us">
          {t("About Us")}
        </NavLink>
        {children}
      </ul>
    )
  );
}
