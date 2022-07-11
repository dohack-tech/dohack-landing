import { useTranslation } from "react-i18next";
import Section from "../section";

export default function AcademySection() {
  const { t } = useTranslation("academySection");

  return (
    <Section>
      <h2 className="font-highlight">
        <p className="text-highlight text-6xl">{t("do|hack|")}</p>
        <p className="text-8xl">{t("Academy")}</p>
      </h2>
      <p className="font-highlight text-highlight">
        {t("Blockchain offerings")}
      </p>
      <p>{t("Enterprise blockchain services")}</p>
      <p>
        {t('to build a better{" "}')}
        <span className="font-highlight text-highlight">{t("future")}</span>
      </p>
    </Section>
  );
}
