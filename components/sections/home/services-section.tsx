import { useTranslation } from "react-i18next";
import { Parallax, useParallax } from "react-scroll-parallax";
import Image from "next/image";
import Section from "../../section";
import ProcessStep from "../../process-step";
import developmentServicesBG from "../../../public/development-services-bg.png";
import developmentServicesCirclesBG from "../../../public/development-services-circles-bg.png";

export default function ServicesSection() {
  const { t } = useTranslation("servicesSection");
  const parallaxFirst = useParallax({
    translateY: [-10, 20],
  });
  const parallaxSecond = useParallax({
    translateY: [10, -20],
  });
  const parallaxThird = useParallax({
    translateY: [30, -30],
  });

  return (
    <Section className="min-h-screen mb-[145px]">
      <div className="pt-40 pb-20 md:pt-96 relative z-0">
        <div className="opacity-40 md:opacity-100  absolute -right-5 bottom-10 md:bottom-0">
          <Image src={developmentServicesBG} alt="" className="w-full" />
          <div className="absolute right-60 -top-20">
            <Image
              src={developmentServicesCirclesBG}
              alt=""
              className="w-full"
            />
          </div>
        </div>
        <h2 className="font-highlight">
          <span
            ref={parallaxFirst.ref}
            className="block text-[10vw] md:text-7xl"
          >
            {t("Product")}
          </span>
          <span
            ref={parallaxSecond.ref}
            className="block text-green-dohack text-[10vw] md:text-[5.2rem] lg:text-[6.5rem] leading-none"
          >
            {t("development")}
          </span>
          <span
            ref={parallaxThird.ref}
            className="block text-[10vw] md:text-[5rem] lg:text-[6.2rem] md:-mt-14"
          >
            {t("services")}
          </span>
        </h2>
        <Parallax translateY={[30, -50]}>
          <p className="whitespace-pre-wrap">
            {t(
              "We walk alongside you trough all your business model development,\nhelping you generating impact trought technology."
            )}
          </p>
        </Parallax>
        <div className="flex flex-col md:flex-row px-10 md:px-0 space-y-4 md:space-y-0 md:space-x-8 mt-10 md:mt-24">
          <ProcessStep
            number={1}
            title={t("Web Development")}
            description={t(
              "We build cool and simple user interfaces around our designs for every product that needs a web channel for its users.."
            )}
          />
          <ProcessStep
            number={2}
            title={t("App Development")}
            description={t(
              "Research, strategy design Scope definition and UX analysis"
            )}
          />
          <ProcessStep
            number={3}
            title={t("Product Direction​")}
            description={t(
              "We have true senior product managers, with extensive experience in leading development teams. Aligning to the vision and strategy of the company."
            )}
          />
          <ProcessStep
            number={4}
            title={t("UX - UI\nDesign")}
            description={t(
              "We love art and it is part of our essence, we develop world class designs."
            )}
          />
          <ProcessStep
            number={5}
            title={t("Team augmentation")}
            description={t(
              "We get into ongoing projects as a team, we want to be part of your team. We are the extra muscle your development team needs."
            )}
          />
        </div>
      </div>
    </Section>
  );
}
