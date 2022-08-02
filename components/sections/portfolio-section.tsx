import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax, useParallax } from "react-scroll-parallax";
import PortfolioItem from "../../components/portfolio-item";
import Section from "../../components/section";

import pezo1 from "../../public/portfolio/pezo-1.png";
import pezo2 from "../../public/portfolio/pezo-2.png";

import ccoins11 from "../../public/portfolio/ccoins-1-1.png";
import ccoins12 from "../../public/portfolio/ccoins-1-2.png";
import ccoins13 from "../../public/portfolio/ccoins-1-3.png";

import ccoins21 from "../../public/portfolio/ccoins-2-1.png";
import ccoins22 from "../../public/portfolio/ccoins-2-2.png";
import ccoins23 from "../../public/portfolio/ccoins-2-3.png";
import ccoins24 from "../../public/portfolio/ccoins-2-4.png";

import ccoins31 from "../../public/portfolio/ccoins-3-1.png";
import ccoins32 from "../../public/portfolio/ccoins-3-2.png";
import ccoins33 from "../../public/portfolio/ccoins-3-3.png";

import increase1 from "../../public/portfolio/increase-1.png";
import increase2 from "../../public/portfolio/increase-2.png";
import increase3 from "../../public/portfolio/increase-3.png";
import increase4 from "../../public/portfolio/increase-4.png";

import skydropx from "../../public/portfolio/skydropx.png";

export default function PortfolioSection() {
  const { t } = useTranslation("portfolioSection");
  const parallaxFirst = useParallax({
    translateY: [-20, 30],
  });
  const parallaxSecond = useParallax({
    translateY: [20, -30],
  });

  const ccoinsImages = [
    [ccoins11, ccoins12, ccoins13].map((image, index) => (
      <div key={`ccoins1${index + 1}`}>
        <Image
          alt=""
          width={107}
          height={231}
          objectFit="contain"
          src={image}
        />
      </div>
    )),
    [ccoins21, ccoins22, ccoins23, ccoins24].map((image, index) => (
      <div key={`ccoins2${index + 1}`}>
        <Image
          alt=""
          width={107}
          height={231}
          objectFit="contain"
          src={image}
        />
      </div>
    )),
    [ccoins31, ccoins32, ccoins33].map((image, index) => (
      <div key={`ccoins3${index + 1}`}>
        <Image
          alt=""
          width={371}
          height={202}
          objectFit="contain"
          src={image}
        />
      </div>
    )),
  ];

  return (
    <Section id="projects">
      <h2 className="font-highlight">
        <span ref={parallaxFirst.ref} className="block text-6xl md:text-7xl">
          {t("Take a look at")}
        </span>
        <span
          ref={parallaxSecond.ref}
          className="block text-highlight text-8xl md:text-[9rem] leading-none"
        >
          {t("our work")}
        </span>
      </h2>
      <Parallax translateY={[20, -60]}>
        <p>{t("The best way to tell what we do")}</p>
        <p className="mb-24">
          {t("is through our ")}
          <span className="font-highlight text-highlight">{t("projects")}</span>
        </p>
      </Parallax>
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
                <div className="flex flex-col overflow-hidden">
                  <Parallax
                    className="z-30"
                    translateY={[-100, 30]}
                    rotate={[-10, 30]}
                  >
                    <Image
                      alt=""
                      width={505}
                      height={474}
                      objectFit="contain"
                      src={increase1}
                    />
                  </Parallax>
                  <Parallax
                    className="ml-40 z-20"
                    translateY={[-140, -10]}
                    rotate={[30, -30]}
                  >
                    <Image
                      alt=""
                      width={415}
                      height={327}
                      objectFit="contain"
                      src={increase2}
                    />
                  </Parallax>
                  <Parallax
                    className="z-10"
                    translateY={[-130, 0]}
                    rotate={[20, -20]}
                  >
                    <Image
                      alt=""
                      width={533}
                      height={414}
                      objectFit="contain"
                      src={increase3}
                    />
                  </Parallax>
                  <Parallax
                    className="ml-40"
                    translateY={[-270, 20]}
                    rotate={[10, -10]}
                  >
                    <Image
                      alt=""
                      width={479}
                      height={212}
                      objectFit="contain"
                      src={increase4}
                    />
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
                  <Parallax
                    scale={[1.2, 1.4]}
                    translateY={[-20, 10]}
                    translateX={[0, 10]}
                  >
                    <div className="flex flex-row space-x-3 rotate-[-23deg] mx-5">
                      <Parallax
                        className="flex flex-col"
                        translateY={[-20, 25]}
                      >
                        {ccoinsImages[0]}
                      </Parallax>
                      <Parallax
                        className="flex flex-col"
                        translateY={[-30, 30]}
                      >
                        {ccoinsImages[1]}
                      </Parallax>
                      <Parallax
                        className="flex flex-col space-y-2"
                        translateY={[5, 25]}
                      >
                        {ccoinsImages[2]}
                      </Parallax>
                    </div>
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
                  <Parallax translateY={[-20, 20]}>
                    {" "}
                    <Image alt="" src={skydropx} />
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
