import { useTranslation } from "react-i18next";

import CompaniesCarousel from "../../companies-carousel";
import Section from "../../section";

export default function CompaniesSection() {
  const { t } = useTranslation("companiesSection");

  return (
    <Section fullWidth className="py-30 md:py-40 pl-8">
      <div className="ml-auto max-w-screen-2xl w-full">
        <div className="mb-8 px-6">
          <h2 className="uppercase font-firaSansCondensed text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            {t("Companies that trusted us")}
          </h2>
          <p className="text-xl md:text-2xl max-w-2xl">
            {t(
              "More and more regional companies and international unicorns choose us to enhance their business."
            )}
          </p>
        </div>
        <CompaniesCarousel />
      </div>
    </Section>
  );
}
