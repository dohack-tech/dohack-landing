import React, { HTMLProps } from "react";
import Section from "./section";
import Image, { StaticImageData } from "next/image";
import ImplementedServices, {
  ImplementedServicesData,
} from "./sections/proyect-details/implemented-services";
import ProyectLinks, {
  ProjectLinksData,
} from "./sections/proyect-details/proyects-links";
import OutstandingFunctionality, {
  OutstandingFunctionalityData,
} from "./sections/proyect-details/outstanding-functionality";
import TechStack from "./sections/proyect-details/tech-stack";
import { TechStackData } from "./sections/proyect-details/tech-stack";
import ButtonLink from "./button-link";
import { useTranslation } from "react-i18next";
import Appear from "./appear";

export interface ProyectDetailsData
  extends OutstandingFunctionalityData,
    TechStackData,
    ProjectLinksData {
  backgroundColor: string;
  projectTitle: string;
  projectContent: React.ReactNode;
  heroImage: StaticImageData;
  heroImageClass?: HTMLProps<HTMLElement>["className"];
  showcase: string;
  implementedServices: ImplementedServicesData[];
  nextProject?: string;
  whiteTitle?: boolean;
}

export default function ProyectDetailsTemplate({
  backgroundColor,
  projectTitle,
  projectContent,
  heroImage,
  heroImageClass,
  outstandingFunctionalityContent,
  outstandingFunctionalityTitle,
  outstandingFunctionalityImage,
  showcase,
  backendStack,
  frontendStack,
  infraestructureStack,
  nextProject,
  webLink,
  playStoreLink,
  appStoreLink,
  implementedServices,
  whiteTitle,
}: ProyectDetailsData) {
  const { t } = useTranslation();
  return (
    <Section fullWidth className="flex py-0" containerClassName="w-full py-0">
      <>
        <div
          className="flex flex-col items-center pt-36 pb-8 xl:h-screen xl:justify-center w-full px-4 md:px-14 lg:px-32"
          style={{ backgroundColor }}
        >
          <div className="flex flex-col items-center lg:flex-row w-full">
            <div className="lg:order-2 lg:basis-1/2 flex justify-center">
              <div className={`relative ${heroImageClass}`}>
                <Appear>
                  <Image priority src={heroImage} objectFit="contain" alt="" />
                </Appear>
              </div>
            </div>
            <div className="lg:order-1 lg:basis-1/2">
              <p
                className={`font-firaSansCondensed font-extrabold text-5xl 2xl:text-6xl text-center lg:text-start ${
                  whiteTitle && "text-white"
                }`}
              >
                {projectTitle}
              </p>
              <div className="font-inter text-lg mt-4 text-center lg:text-start">
                {projectContent}
              </div>
              <ProyectLinks
                webLink={webLink}
                playStoreLink={playStoreLink}
                appStoreLink={appStoreLink}
              />
            </div>
          </div>
        </div>
        <ImplementedServices
          color={backgroundColor}
          services={implementedServices}
        />
        <OutstandingFunctionality
          outstandingFunctionalityTitle={outstandingFunctionalityTitle}
          outstandingFunctionalityContent={outstandingFunctionalityContent}
          outstandingFunctionalityImage={outstandingFunctionalityImage}
        />
        <div className="relative w-[100vw] h-[90vh] md:h-[100vh]">
          <Image
            priority
            src={showcase}
            layout="fill"
            alt=""
            objectFit="cover"
            quality={100}
          />
        </div>
        <TechStack
          backendStack={backendStack}
          frontendStack={frontendStack}
          infraestructureStack={infraestructureStack}
        />
        <div className="flex flex-col w-full justify-center py-28">
          <p className="font-firaSansCondensed font-bold text-4xl text-center">
            Do you like what you saw?
          </p>
          <ButtonLink
            href={nextProject}
            className="flex bg-green-dohack hover:bg-black hover:text-white cursor-pointer self-center mt-8"
          >
            <p className="font-inter font-semibold text-sm p-3">
              {t("View Next case")}
            </p>
          </ButtonLink>
        </div>
      </>
    </Section>
  );
}
