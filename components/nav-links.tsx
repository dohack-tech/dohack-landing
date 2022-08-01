import { useTranslation } from "react-i18next";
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
        <ScrollLink light={light} href="projects">
          {t("Projects")}
        </ScrollLink>
        <ScrollLink light={light} href="blockchain">
          {t("Blockchain")}
        </ScrollLink>
        <ScrollLink light={light} href="about">
          {t("About Us")}
        </ScrollLink>
        <ScrollLink light={light} href="academy">
          {t("Academy")}
        </ScrollLink>
        {children}
      </ul>
    )
  );
}
