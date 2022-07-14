import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";
import PortfolioItem from "../../components/portfolio-item";
import Section from "../../components/section";
import projectExample from "../../public/projectExample.png";
import pezo1 from "../../public/portfolio/pezo-1.png";
import pezo2 from "../../public/portfolio/pezo-2.png";

import ccoins1_1 from "../../public/portfolio/ccoins-1-1.png";
import ccoins1_2 from "../../public/portfolio/ccoins-1-2.png";
import ccoins1_3 from "../../public/portfolio/ccoins-1-3.png";
import ccoins2_1 from "../../public/portfolio/ccoins-2-1.png";
import ccoins2_2 from "../../public/portfolio/ccoins-2-2.png";
import ccoins2_3 from "../../public/portfolio/ccoins-2-3.png";
import ccoins3_1 from "../../public/portfolio/ccoins-3-1.png";
import ccoins3_2 from "../../public/portfolio/ccoins-3-2.png";
import ccoins3_3 from "../../public/portfolio/ccoins-3-3.png";
import increase1 from "../../public/portfolio/increase-1.png";
import skydropx1 from "../../public/portfolio/skydropx-1.png";

export default function PortfolioSection() {
  const { t } = useTranslation("portfolioSection");

  return (
    <Section>
      <h2 className="font-highlight">
        <Parallax translateY={[-20, 30]}>
          <p className="text-6xl md:text-7xl">{t("Take a look at")}</p>
        </Parallax>
        <Parallax translateY={[20, -30]}>
          <p className="text-highlight text-8xl md:text-[9rem] leading-none">
            {t("our work")}
          </p>
        </Parallax>
      </h2>
      <p>{t("The best way to tell what we do")}</p>
      <p className="mb-24">
        {t("is through our ")}
        <span className="font-highlight text-highlight">{t("projects")}</span>
      </p>
      <div className="flex flex-col md:flex-row md:space-x-20">
        <div className="flex flex-col space-y-10">
          <Parallax opacity={[0.2, 3]} translateX={["-80px", "20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row">
                  <Parallax translateY={[-50, 50]} rotate={[-10, 10]}>
                    <Image alt="" src={pezo1} />
                  </Parallax>
                  <Parallax translateY={[50, -50]} rotate={[-10, 10]}>
                    <Image alt="" src={pezo2} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-[#453BD6]"
              textClassName="bg-[#292298]"
              name={t("PEZO Dominicana ​🤑​")}
              description={t(
                "We provide employees in the Dominican Republic with a simple way to access their salaries in advance, generating a positive impact on their personal economy and the economy of the country."
              )}
            />
          </Parallax>
          <Parallax opacity={[0.2, 3]} translateX={["-80px", "20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row overflow-hidden">
                  <Parallax translateY={["-200px", "200px"]}>
                    <Image alt="" src={increase1} />
                  </Parallax>
                  <Parallax className="-ml-32" translateY={["-300px", "300px"]}>
                    <Image alt="" src={increase1} />
                  </Parallax>
                  <Parallax className="-ml-32" translateY={["-400px", "400px"]}>
                    <Image alt="" src={increase1} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-[#87A2B7]"
              textClassName="bg-[#367D82]"
              name={t("Increase - Card  🚀​")}
              description={t(
                "We help Latam merchants manage multi-acquisition payments from acquirers, allowing them to make better decisions, optimize their time and recognize the hidden costs of receiving payments."
              )}
            />
          </Parallax>
        </div>
        <div className="flex flex-col space-y-10 pt-10 md:pt-40">
          <Parallax opacity={[0.2, 3]} translateX={["80px", "-20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row">
                  <Parallax translateY={[-50, 50]} rotate={[-10, 10]}>
                    <Image alt="" src={ccoins1_1} />
                  </Parallax>
                  <Parallax translateY={[50, -50]} rotate={[-10, 10]}>
                    <Image alt="" src={ccoins1_2} />
                  </Parallax>
                  <Parallax translateY={[50, -50]} rotate={[-10, 10]}>
                    <Image alt="" src={ccoins1_3} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-[#FFD5B8]"
              textClassName="bg-[#F56E0F]"
              name={t("CCOINS  💸​")}
              description={t(
                "Revolutionizing the way people exchange their cryptocurrencies on a platform where the user experience is prioritized without difficulties in understanding the crypto ecosystem."
              )}
            />
          </Parallax>
          <Parallax opacity={[0.2, 3]} translateX={["80px", "-20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row overflow-hidden">
                  <Parallax opacity={[-1, 4]}>
                    <Image alt="" src={skydropx1} />
                  </Parallax>
                  <Parallax className="-ml-32" opacity={[-1.5, 4]}>
                    <Image alt="" src={skydropx1} />
                  </Parallax>
                  <Parallax className="-ml-32" opacity={[-2, 4]}>
                    <Image alt="" src={skydropx1} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-[#5233EA]"
              textClassName="bg-[#26118A]"
              name={t("Skydropx  📦​")}
              description={t(
                "Shipping and product management platform in one place, providing businesses with a logistics infrastructure with state-of-the-art technology."
              )}
            />
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
