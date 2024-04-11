import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useTranslation } from "react-i18next";
import Layout from "../../components/layout";
import Section from "../../components/section";
import ProjectContainer from "../../components/project-container";

import ccoins from "../../public/portfolio/ccoins.png";
import increaseCard from "../../public/portfolio/increase-card.png";
import increaseLevel from "../../public/portfolio/increase-level.png";
import maxikash from "../../public/portfolio/maxikash.png";
import pzo from "../../public/portfolio/pzo.png";
import skydropx from "../../public/portfolio/skydropx.png";
import tiendapp from "../../public/portfolio/tiendapp.png";
import yuhu from "../../public/portfolio/yuhu.png";
import useMediaQuery from "../../components/useMediaQuery";

export default function Projects() {
  const { t } = useTranslation("projects");
  const isSM = useMediaQuery("(max-width: 640px)");

  const imageProps = {
    quality: 75,
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw",
    priority: true,
  };

  return (
    <>
      <Section
        className="pt-32 md:pt-52 bg-gray_01"
        containerClassName="items-center overflow-hidden"
      >
        <h1 className="font-firaSansCondensed font-extrabold text-6xl md:text-7xl lg:text-8xl text-center mb-10 capitalize max-w-2xl">
          {t("Take a look at our work")}
        </h1>
        <p className="text-lg text-center md:mb-10 max-w-lg">
          {t("The best way to tell what we do is through our projects.")}
        </p>
      </Section>
      <Section
        className="bg-gray_01 max-w-screen-xl m-auto"
        containerClassName="items-stretch overflow-hidden"
      >
        <div className="flex flex-col md:flex-row">
          <div className="flex md:w-2/3 flex-col">
            <ProjectContainer
              boxClassName="bg-[#2B4005] border-[#2B4005] h-[60vh] md:h-[370px]"
              name="Ccoins"
              description={t(
                "The fastest and safest mobile app for trading crypto assets. Join the safest P2P cryptocurrency network in the market. Ccoins is more than just a Bitcoin trading platform. It's fast, easy, and secure."
              )}
              href="projects/ccoins"
            >
              <Image
                {...imageProps}
                alt="Ccoins screenshots"
                src={ccoins}
                objectFit="cover"
                layout="fill"
              />
            </ProjectContainer>
            <div className="flex flex-col md:flex-row">
              <ProjectContainer
                className="flex-1"
                name="Increase Level"
                boxClassName="bg-[#FB8014] border-[#FB8014] h-[60vh] md:h-[650px]"
                description={t(
                  "Your business will stand out thanks to  technology tools and financial  education."
                )}
                href="projects/increase-level"
              >
                <Image
                  {...imageProps}
                  alt="Increase Level screenshots"
                  src={increaseLevel}
                  objectFit="cover"
                  layout="fill"
                />
              </ProjectContainer>
              <ProjectContainer
                className="flex-1"
                name="Tiendapp"
                boxClassName="bg-[#000000] border-[#000000] h-[60vh] md:h-[650px]"
                description={t(
                  "Increase your store's sales with a powerful mobile app for product distribution."
                )}
                href="projects/tiendapp"
              >
                <Image
                  {...imageProps}
                  alt="Tiendapp screenshots"
                  src={tiendapp}
                  objectFit="cover"
                  layout="fill"
                />
              </ProjectContainer>
            </div>
          </div>
          <div className="flex md:w-1/3 flex-col">
            <ProjectContainer
              name="PZO"
              boxClassName="bg-[#6878EE] border-[#6878EE] h-[60vh] md:h-[540px]"
              description={t(
                "An app to receive your salary advance when you need it, directly from your mobile device."
              )}
              href="projects/pzo"
            >
              <Image
                {...imageProps}
                alt="PZO screenshots"
                src={pzo}
                objectFit="contain"
                objectPosition="bottom"
                layout="fill"
              />
            </ProjectContainer>
            <ProjectContainer
              name="Skydropx"
              boxClassName="bg-[#E31B0C] border-[#E31B0C] h-[60vh] md:h-[442px]"
              href="/projects/skydropx"
              description={t(
                "Revolutionizing e-commerce distribution systems and enhancing fulfillment capabilities"
              )}
            >
              <Image
                {...imageProps}
                alt="Skydropx screenshots"
                src={skydropx}
                objectFit="contain"
                layout="fill"
                objectPosition="right bottom"
              />
            </ProjectContainer>
          </div>
        </div>
        <div className="flex flex-1 flex-col md:flex-row">
          <ProjectContainer
            name="Maxikash"
            className="md:w-1/3"
            boxClassName="bg-[#714EFF] border-[#714EFF] h-[60vh] md:h-[370px]"
            description={t(
              "Realize the dream of accessing your first motorcycle with Maxikash's microcredit solution."
            )}
            href="/projects/maxikash"
          >
            <Image
              {...imageProps}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={100}
              alt="Motos México screenshots"
              src={maxikash}
              objectFit="cover"
              layout="fill"
            />
          </ProjectContainer>
          <ProjectContainer
            name="Beneficios México"
            className="md:w-2/3"
            boxClassName="bg-[#0B773B] border-[#0B773B] h-[60vh] md:h-[370px]"
            description={t(
              "Empower your employees with the latest solution for microcredits for appliances and corporate benefits. Enhance loyalty and provide financial options for your employees with this solution."
            )}
            href="projects/yuhu"
          >
            <Image
              {...imageProps}
              alt="Beneficios México screenshots"
              src={yuhu}
              objectFit="cover"
              objectPosition="left"
              layout="fill"
            />
          </ProjectContainer>
        </div>
        <div className="flex flex-col md:flex-row">
          <ProjectContainer
            name="Increase Card"
            className="md:w-2/3"
            boxClassName="bg-[#0070BA] border-[#0070BA] h-[60vh] md:h-[370px]"
            description={t(
              "All-in-one platform for your payments. Improvement of payments and management of each merchant."
            )}
          >
            <Image
              {...imageProps}
              alt="Increase Card screenshots"
              src={increaseCard}
              objectPosition={isSM ? "right top" : "left top"}
              objectFit="cover"
              layout="fill"
            />
          </ProjectContainer>
          <div className="flex flex-col md:w-1/3 pl-10 pt-10">
            <h3 className="font-firaSansCondensed text-7xl font-semibold whitespace-pre mb-2">
              {t("Let's\nWork\nTogether!")}
            </h3>
            <p className="text-base pr-4">
              {t(
                "Connect with our global team,regarding an upcoming project or transformation need."
              )}
            </p>
            <Link href="/lets-work-together">
              <a className="mt-auto ml-auto py-3 px-4 rounded-full font-inter font-medium text-xs bg-green-dohack text-black w-24 hover:scale-110 hover:bg-[#113811] hover:text-white transition-all">
                {t("Contact us")}
              </a>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

Projects.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
