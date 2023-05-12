import { useTranslation } from "react-i18next";
import Image from "next/image";
import Section from "../../section";
import WindowContainer from "../../window-container";

import lucas from "../../../public/lucas.png";
import bautista from "../../../public/bautista.png";
import martin from "../../../public/martin.png";
import victor from "../../../public/victor.png";

export default function WaitingForYouSection() {
  const { t } = useTranslation("WaitingForYouSection");
  return (
    <Section className="pb-28">
      <div className="font-highlight pb-16 flex flex-row space-x-3 items-start">
        <div className="flex flex-col">
          <p className="text-[6vw] md:text-[27px]">
            {t("There is no time to lose,")}
          </p>
          <p className="text-[8vw] md:text-[40px]">{t("we are waiting")}</p>
        </div>
        <div className="flex flex-col">
          <p className="text-[15vw] leading-tight md:text-[50px] md:-mb-4">
            {t("for you")}
          </p>
          <Image alt="" src="/arrow-right.svg" height={20} width={257} />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <WindowContainer>
          <Image alt="Lucas Chiarizia" src={lucas} width={210} height={365} />
        </WindowContainer>
        <WindowContainer>
          <Image
            alt="Bautista Blacker"
            src={bautista}
            width={210}
            height={365}
          />
        </WindowContainer>
        <WindowContainer>
          <Image alt="Martin Craviotto" src={martin} width={210} height={365} />
        </WindowContainer>
        <WindowContainer>
          <Image alt="Victor Cedeño" src={victor} width={210} height={365} />
        </WindowContainer>
      </div>
    </Section>
  );
}
