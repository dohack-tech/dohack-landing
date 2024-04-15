import React from "react";
import Image from "next/image";

import hero from "../../public/projects/increase/increaseTitleImage.png";

import ProyectDetailsTemplate from "../../components/proyect-details-template";
import useMediaQuery from "../../components/useMediaQuery";
import Layout from "../../components/layout";
import Appear from "../../components/appear";

export default function IncreaseProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");
  return (
    <ProyectDetailsTemplate
      nextProject="/projects/tiendapp"
      backgroundColor="#FB8014"
      projectTitle="Increase Level makes fintech accessible for remote communities."
      heroImage={hero}
      heroImageClass="w-[260px] lg:w-[450px] mb-8 lg:ml-20"
      webLink="https://increase.app/"
      playStoreLink="https://play.google.com/store/apps/details?id=com.increase.level"
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Crafting intuitive user interfaces and seamless user experiences, focusing on usability, accessibility, and user satisfaction.",
        },
        {
          serviceIcon: "/icons/icMobileWhite.svg",
          serviceTitle: "App Development",
          serviceContent:
            "Building custom, scalable software applications for mobile and web platforms, tailored to meet specific business needs.",
        },
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "Guiding product strategy and vision, ensuring alignment with market needs and business goals for successful outcomes.",
        },
        {
          serviceIcon: "/icons/icBuild.svg",
          serviceTitle: "QA Testing",
          serviceContent:
            "Ensuring software quality through rigorous testing methods, identifying bugs, and enhancing performance for reliable, user-friendly solutions.",
        },
      ]}
      showcase="/projects/increase/increaseShowcase.png"
      projectContent={
        <>
          <p className="mt-4">
            {
              "Discover the next level for your business with Increase Level. Explore 30 training modules for a simple, guided transition to the digital world in key areas such as education, finance and mobile payments. Earn up to 50% commissions by offering services such as virtual recharges, public transport card recharges and payment of services and taxes."
            }
          </p>
          <p className="mt-4">
            {
              "Digitize your business from your cell phone, diversify your income and learn in a simple and secure way in the education, finance and mobile payment sectors. Maximize your growth opportunities today with Increase Level."
            }
          </p>
        </>
      }
      outstandingFunctionalityTitle="Third Party Integrations"
      outstandingFunctionalityContent="Successfully integrated Increase Level with a third-party platform in charge of processing service and tax payments, enabling streamlined operations, improved data exchange, and expanded functionality. Error capturing and intuitive feedback mechanisms ensuring users receive clear and actionable information when invalid data is requested."
      outstandingFunctionalityImage={
        <Appear>
          <div className="relative">
            <Image
              height={470}
              width={749}
              src="/projects/increase/outstandingFunctionalityImage.png"
              alt=""
              style={{ borderRadius: isMD ? 0 : 30 }}
            />
            <div className="flex justify-center items-center">
              <div className="flex justify-center items-center p-4 bg-white/80 absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
                <div className="flex items-center justify-center">
                  <Image
                    src="/projects/increase/increaseNotificationLogo.svg"
                    width={71}
                    height={71}
                    alt=""
                    style={{ borderRadius: 20 }}
                  />
                  <div className="pl-4">
                    <div className="flex justify-between">
                      <p className="font-inter text-sm font-semibold">
                        You paid an electricity bill.💡
                      </p>
                      <p className="font-inter text-xs text-gray-400">now</p>
                    </div>
                    <p className="font-inter text-xs">
                      The payment to Edesur was successfully registered. You
                      will receive $500.00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Appear>
      }
      backendStack={{
        icons: ["/techIcons/icRails.svg"],
        title: "Backend Tecnologies",
        content:
          "API built in Ruby on Rails. Time and cost effective framework great for MVP development, quick iterations and product scaling.",
      }}
      frontendStack={{
        icons: ["/techIcons/icReact.svg"],
        title: "Frontend Tecnologies",
        content:
          "React Native was the chosen language for developing mobile apps as it allows Engineers to code both Android and iOS apps using the same code.",
      }}
      infraestructureStack={{
        icons: [
          "/techIcons/icHeroku.svg",
          "/techIcons/icAmazonWebServices.svg",
        ],
        title: "Infraestructure",
        content:
          "Heroku for MVP testing and validating process due to its easy deploying and manageability mechanisms. Later on migrated API hosting to AWS EC2 as requested by client.",
      }}
    />
  );
}

IncreaseProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
