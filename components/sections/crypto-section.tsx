import Image from "next/image";
import Section from "../section";
import exp from "../../public/exp.png";
import { Parallax, useParallax } from "react-scroll-parallax";
import ButtonLink from "../button-link";
import ProjectBox from "../project-box";
import { useTranslation } from "react-i18next";

export default function CryptoSection() {
  const parallaxFirst = useParallax({
    translateY: [-8, 22],
  });
  const parallaxSecond = useParallax({
    translateY: [8, -22],
  });
  const { t } = useTranslation("cryptoSection");
  return (
    <Section className="items-start z-10 pb-20 md:pb-40" id="blockchain">
      <h2 className="font-highlight">
        <span ref={parallaxFirst.ref} className="block text-[12vw] md:text-7xl">
          {t("Blockchain")}
        </span>
        <span className="block" ref={parallaxSecond.ref}>
          <span className="text-highlight text-7xl md:text-8xl">{t("&")}</span>
          <span className="text-[14vw] md:text-7xl">{t("Crypto")}</span>
        </span>
      </h2>
      <p className="font-highlight text-highlight">
        {t("Blockchain offerings")}
      </p>
      <p>{t("Enterprise blockchain services")}</p>
      <p className="mb-4">
        {t("to build a better ")}
        <span className="font-highlight text-highlight">{t("future")}</span>
      </p>
      <Parallax
        className="select-none absolute -z-10 top-0 md:-top-40 left-1/2"
        translateX={[30, -60]}
        translateY={[-20, 20]}
      >
        <Image src={exp} alt="" />
      </Parallax>
      {/* <ButtonLink href="/blockchain">{t("View More")}</ButtonLink> */}
      <div className="pt-24 w-full md:pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <ProjectBox
          title={t("White Label Exchange Development")}
          body={t(
            "Smart trading underpinned by powerful trading engine. Our strategically designed services cater the need for different exchange development."
          )}
          action={t("Let's go!")}
        />
        <ProjectBox
          title={t("White Label Wallet Development")}
          body={t(
            "Our multi-currency, semi-HD wallet serves as a secure storage for a spectrum of crypto assets."
          )}
          action={t("Rock this!")}
        />
        <ProjectBox
          title={t("Smart Contract Development")}
          body={t(
            "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract."
          )}
          action={t("Go ahead!")}
        />
        <ProjectBox
          title={t("Security Token Offering")}
          body={t(
            "Link your tokens to business fundamentals and established legal frameworks to raise funds quickly and securely."
          )}
          action={t("Let's do this!")}
        />
        <ProjectBox
          title={t("P2P lending platform development")}
          body={t(
            "Our blockchain development offers a white label P2P lending platform, enriched with market-leading features."
          )}
          action={t("OMG go go go!")}
        />
      </div>
    </Section>
  );
}
