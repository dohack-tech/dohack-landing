import GlitchedImage from "../../components/glitched-image";
import Section from "../../components/section";
import apolloStatueFull from "../../public/apolloStatueFull.png";
import ProcessStep from "../../components/process-step";
import { useTranslation } from "react-i18next";
import { Parallax, useParallax } from "react-scroll-parallax";

export default function ProcessSection() {
  const { t } = useTranslation("processSection");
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
      <div className="absolute -z-10 bg-black top-20 md:top-30">
        <GlitchedImage src={apolloStatueFull} containerClassName="opacity-30" />
      </div>
      <div className="pt-40 pb-20 md:pt-96 md:pb-80 relative z-0">
        <h2 className="font-highlight">
          <span
            ref={parallaxFirst.ref}
            className="block text-[2.4rem] md:text-7xl"
          >
            {t("Product")}
          </span>
          <span
            ref={parallaxSecond.ref}
            className="block text-highlight text-[2.5rem] md:text-[5.2rem] lg:text-[6.5rem] leading-none"
          >
            {t("development")}
          </span>
          <span
            ref={parallaxThird.ref}
            className="block text-[2.4rem] md:text-[5rem] lg:text-[6.2rem] md:-mt-14"
          >
            {t("process")}
          </span>
        </h2>
        <Parallax translateY={[30, -100]}>
          <p>{t("We are an awesome team")}</p>
          <p>
            {t("for your ")}
            <span className="font-highlight text-highlight">
              {t("business dream")}
            </span>
          </p>
        </Parallax>
        <div className="flex flex-col md:flex-row px-10 md:px-0 space-y-4 md:space-y-0 md:space-x-8 mt-10 md:mt-24">
          <ProcessStep
            number={1}
            title={t("Product Validation 💡​")}
            description={t(
              "We design the value proposition and validate hypotheses"
            )}
          />
          <ProcessStep
            number={2}
            title={t("Product definition ⚙️​")}
            description={t(
              "Research, strategy design Scope definition and UX analysis"
            )}
          />
          <ProcessStep
            number={3}
            title={t("Product Design ✏️​")}
            description={t(
              "We design the value proposition and validate hypotheses"
            )}
          />
          <ProcessStep
            number={4}
            title={t("MVP Product Building 🛴")}
            description={t("Product development using agile methodologies")}
          />
          <ProcessStep
            number={5}
            title={t("Product Iteration 🚀​​")}
            description={t("Product iteration with real data")}
          />
        </div>
      </div>
    </Section>
  );
}
