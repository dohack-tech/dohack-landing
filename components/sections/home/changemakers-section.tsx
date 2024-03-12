import { useTranslation } from "react-i18next";
import Section from "../../section";
import changemakers from "../../../public/changemakers.png";
import Image from "next/image";

export default function ChangemakersSection() {
  const { t } = useTranslation("ChangemakersSection");
  return (
    <Section className="bg-[#320707]">
      <div
        id="main"
        className="w-full h-full sm: sm:w-3/4 flex flex-col sm:flex-row sm:justify-between"
      >
        <div id="texts" className="1/4 sm:1/2 flex items-center  flex-col">
          <p className="text-white font-fira-sans-condensed font-black capitalize max-w-[120px] sm:max-w-full text-center sm:text-left">
            {t("Empowering changemakers: Your Ideas, Our Expertise.")}
          </p>
          <p className="text-white font-inter text-sm text-center sm:text-left">
            {t(
              "From startups to industry leaders, we stand by those who are shaping tomorrow's world, today."
            )}
          </p>
        </div>
        <div className="sm:1/2 pt-10">
          <Image className="rounded-full" alt="" src={changemakers} />
        </div>
      </div>
    </Section>
  );
}
