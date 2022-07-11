import Image from "next/image";
import { useTranslation } from "react-i18next";
import apolloVector from "../public/apolloVector.png";
import ButtonLink from "./button-link";
import NavLinks from "./nav-links";

export default function Footer() {
  const { t } = useTranslation("footer");
  return (
    <footer className="bg-highlight p-20">
      <div className="font-highlight">
        <Image alt="Apollo" src={apolloVector} />
        <p className="text-black">{t("Your Journey")}</p>
        <p className="text-black">{t("to the future")}</p>
        <p className="text-purple-dohack">{t("starts")}</p>
        <p className="text-purple-dohack">{t("here")}</p>
        <p>{t("do|hack| ®")}</p>
      </div>
      <NavLinks className="flex-col items-end space-y-5" light />
      <ButtonLink light href="/contact-us">
        {t("Contact Us 🖖 👽​")}​
      </ButtonLink>
    </footer>
  );
}
