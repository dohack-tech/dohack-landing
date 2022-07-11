import Image from "next/image";
import Section from "../section";
import apolloStatueHead from "../../public/apolloStatueHead.png";
import verticalArrow from "../../public/verticalArrow.png";
import { useTranslation } from "react-i18next";

export default function StartSection() {
  const { t } = useTranslation("startSection");
  return (
    <Section>
      <div className="relative z-10">
        <h2 className="font-highlight">
          <p className="text-7xl">{t("Your Journey")}</p>
          <p className="text-7xl">{t("to the future")}</p>
          <p className="text-highlight text-9xl -mt-7">{t("starts")}</p>
          <p className="text-highlight text-9xl -mt-7">{t("here")}</p>
        </h2>
        <p>{t("We design software solutions")}</p>
        <p>
          {t("to grow your business ")}
          <span className="font-highlight text-highlight">{t("robust")}</span>
        </p>
        <div className="absolute -z-10 bottom-0 left-48">
          <Image
            priority
            alt=""
            layout="fixed"
            objectFit="contain"
            width={349}
            height={349}
            src={apolloStatueHead}
          />
        </div>
      </div>
      <div className="pt-24 pb-24">
        <Image src={verticalArrow} alt="" priority />
      </div>
    </Section>
  );
}
