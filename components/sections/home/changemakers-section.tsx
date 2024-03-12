import { useTranslation } from "react-i18next";
import Section from "../../section";
import changemakers from "../../../public/changemakers.png";
import Image from "next/image";

export default function ChangemakersSection() {
  const { t } = useTranslation("ChangemakersSection");
  return (
    <Section className="bg-[#320707] w-full">
      <div
        id="main"
        className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center"
      >
        <div id="texts" className="sm:w-1/2 flex flex-col items-center order-1">
          <p className="text-[#FFD7EF] font-fira-sans-condensed font-black capitalize max-w-[120px] sm:max-w-full text-center sm:text-left sm:text-5xl">
            {t("Empowering changemakers: Your Ideas, Our Expertise.")}
          </p>
          <p className="text-[#FFD7EF] font-inter text-sm text-center sm:text-left">
            {t(
              "From startups to industry leaders, we stand by those who are shaping tomorrow's world, today."
            )}
          </p>
        </div>
        <div className="hidden sm:flex w-10 order-2"></div>
        <div className="sm:w-1/2 flex justify-center order-3">
          <Image className="rounded-full" alt="" src={changemakers} />
        </div>
      </div>
    </Section>
  );
}
