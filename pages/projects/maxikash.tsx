import React from "react";
import Image from "next/image";

import hero from "../../public/projects/maxikash/maxikashTitleImage.png";
import Layout from "../../components/layout";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import Appear from "../../components/appear";
import useMediaQuery from "../../components/useMediaQuery";

export default function MaxikashProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");
  return (
    <ProyectDetailsTemplate
      backgroundColor="#714EFF"
      projectTitle="Maxikash is making accesible your motorcicle "
      heroImage={hero}
      heroImageClass="w-[260px] lg:w-[450px] mb-8 lg:ml-20"
      webLink="https://www.maxikash.mx/"
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Our solutions are also user-centered and we carry visual design as part of our essence, developing world-class interfaces.",
        },
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
        },
        {
          serviceIcon: "/icons/icMobileWhite.svg",
          serviceTitle: "App",
          serviceContent:
            "We design beautifull apps, with strong home pages and simple onboardings. We manage all diferents states from develop to launch.",
        },
        {
          serviceIcon: "/icons/icBuild.svg",
          serviceTitle: "Development",
          serviceContent:
            "Our software development process involves agile development cycles, continuous integration, and rigorous testing to ensure high-quality deliverables.",
        },
      ]}
      showcase="/projects/maxikash/maxikashShowcase.png"
      projectContent={
        <>
          <p className="mt-4">
            {
              "Maxikash is a digital Micro-Credit solution aimed at financing the dreams of Mexican motorcyclists. It offers a unique service in the market, leveraging technology and innovation to facilitate access to credit for the purchase of their first motorcycle through a quick and secure process that lasts just two minutes."
            }
          </p>
          <p className="mt-4">
            {
              "Through the app we've developed, Maxikash provides transparency to its users regarding the entire credit process, showing them the details of their credit and establishing a close channel of communication with them. This delivers a unique experience in the Mexican micro-credit market."
            }
          </p>
        </>
      }
      outstandingFunctionalityTitle="Micro-Credits accessible for all"
      outstandingFunctionalityContent="Maxikash's solution enables people in Mexico to access their first motorcycle through a digital micro-credit solution, providing users with the option to pay installments that make accessing the product easier. This opens up job opportunities and creates access to various opportunities for these communities."
      outstandingFunctionalityImage={
        <Appear>
          <div className="relative">
            <Image
              height={470}
              width={749}
              src="/projects/maxikash/maxikashFunctionalityImage.png"
              alt=""
              style={{ borderRadius: isMD ? 0 : 30 }}
            />
            <div className="flex justify-center items-center">
              <div className="flex justify-center items-center p-4 bg-white/80 absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
                <div className="flex items-center justify-center">
                  <Image
                    src="/projects/maxikash/maxikashNotificationLogo.svg"
                    width={71}
                    height={71}
                    alt=""
                    style={{ borderRadius: 20 }}
                  />
                  <div className="pl-4">
                    <div className="flex justify-between">
                      <p className="font-inter text-sm font-semibold">
                        !Maxicash! ​🛵
                      </p>
                      <p className="font-inter text-xs text-gray-400">ahora</p>
                    </div>
                    <p className="font-inter text-xs">
                      Felicitaciones, el financiamiento para Moto Honda
                      Nighthawk (cb) fué abrobado. ​🎉
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Appear>
      }
      //TODO: Revisar los contenidos
      backendStack={{
        icons: [
          "/techIcons/icRails.svg",
          "/techIcons/icNode.svg",
          "/techIcons/icJavascript.svg",
        ],
        title: "Backend Tecnologies",
        content:
          "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract.",
      }}
      frontendStack={{
        icons: ["/techIcons/icReact.svg"],
        title: "Frontend Tecnologies",
        content:
          "Because their fast development, cross-platform compatibility, and a large community, React and React Native were the best choice of technologies for this project",
      }}
      infraestructureStack={{
        icons: [
          "/techIcons/icHeroku.svg",
          "/techIcons/icAmazonWebServices.svg",
        ],
        title: "Infraestructure",
        content:
          "Heroku for MVP testing and validating process due to its easy deploying and manageability mechanisms. Later on migrated API hosting to AWS ECS as requested by client.",
      }}
    />
  );
}
MaxikashProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
