import { useTranslation } from "react-i18next";

import CompaniesCarousel from "../../companies-carousel";

const sliderItems = [
  {
    src: "/clientIcons/ccoins.svg",
    width: 153,
    height: 48,
  },
  {
    src: "/clientIcons/skydropx.svg",
    width: 192,
    height: 39,
  },
  {
    src: "/clientIcons/increase.svg",
    width: 165,
    height: 38,
  },
  {
    src: "/clientIcons/bid.svg",
    width: 121,
    height: 52,
  },
  {
    src: "/clientIcons/mercadoPago.svg",
    width: 142,
    height: 37,
  },
  {
    src: "/clientIcons/sube.svg",
    width: 84,
    height: 34,
  },
  {
    src: "/clientIcons/pzo.svg",
    width: 67,
    height: 53,
  },
];

export default function CompaniesSection() {
  const { t } = useTranslation("companiesSection");

  return (
    <>
      <h2 className="uppercase font-firaSansCondensed text-4xl md:text-5xl lg:text-6xl font-extrabold">
        {t("Companies that trusted us")}
      </h2>
      <p className="text-xl md:text-2xl">
        {t(
          "More and more regional companies and international unicorns choose us to enhance their business."
        )}
      </p>
      <CompaniesCarousel />
    </>
  );
}
