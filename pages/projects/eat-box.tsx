import React from "react";
import Image from "next/image";

import hero from "../../public/projects/eatbox/eatboxTitleImage.png";
import eatboxLogo from "../../public/projects/eatbox/eatboxLogo.png";
import Layout from "../../components/layout";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import Appear from "../../components/appear";
import useMediaQuery from "../../components/useMediaQuery";

export default function EatBoxProjectDetails() {
  const isSM = useMediaQuery("(max-width: 768px)");
  return (
    <ProyectDetailsTemplate
      backgroundColor="#2338D9"
      projectTitle="Eat Box"
      whiteTitle
      heroImage={hero}
      heroImageClass="w-[160px] lg:w-[300px] mb-8 lg:ml-20"
      //TODO: agregar Links
      // webLink="a"
      // playStoreLink="a"
      // appStoreLink="a"
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Our solutions are also user-centered and we carry visual design as part of our essence, developing world-class interfaces.",
        },
        {
          serviceIcon: "/icons/icMobileWhite.svg",
          serviceTitle: "App",
          serviceContent:
            "We design beautifull apps, with strong home pages and simple onboardings. We manage all diferents states from develop to launch.",
        },
        {
          serviceIcon: "/icons/icBuild.svg",
          serviceTitle: "QA Testing",
          serviceContent:
            "Ensuring software quality through deep testing, bug detection, and performance enhancement for reliable, and competitive solutions.",
        },
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "Directed product strategies to ensure they align with market needs and technological advancements, paving the way for groundbreaking software solutions.",
        },
      ]}
      showcase={"/projects/eatbox/eatboxShowcase.png"}
      projectContent={
        <div className="text-white">
          <p className="mt-4">
            {
              "Introducing the Eatbox mobile app, your gateway to an exceptional culinary experience delivered straight to your doorstep. The team behind Eatbox has dedicated years to perfecting their craft, now bringing the same delightful flavors enjoyed at events directly to your home."
            }
          </p>
          <p className="mt-4">
            {
              "Whether it's a festive gathering or a momentous occasion, they specialize in crafting unforgettable experiences. Their commitment to culinary excellence drives them to constantly explore new ingredients, cooking techniques, and innovative ideas to ensure each box is a unique culinary masterpiece."
            }
          </p>
          <p className="mt-4">
            {
              "Discover the app today and embark on an extraordinary gastronomic journey – a banquet in a box, ready to be savored!"
            }
          </p>
        </div>
      }
      outstandingFunctionalityTitle="Custom Integration"
      outstandingFunctionalityContent="We excel in seamlessly integrating our solutions with clients' custom systems, ensuring a cohesive and integrated app experience. Through great planning and collaboration, we synchronize our technology with existing frameworks, enabling smooth data exchange and functionality alignment. "
      outstandingFunctionalityImage={
        <Appear>
          <div className="relative">
            <Image
              height={470}
              width={749}
              src="/projects/eatbox/eatboxFunctionalityImage.png"
              alt=""
              style={{ borderRadius: isSM ? 0 : 30 }}
            />
            <div className="flex justify-center items-center">
              <div className="flex  p-4 bg-[#2236D7] absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
                <div className="flex items-center justify-center">
                  <Image
                    src={eatboxLogo}
                    alt="YuhuLogo"
                    style={{ borderRadius: 20 }}
                  />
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
          "Because their fast development, cross-platform compatibility, and a large community, React and React Native were the best choice of technologies for this project",
      }}
      infraestructureStack={{
        icons: [
          "/techIcons/icHeroku.svg",
          "/techIcons/icAmazonWebServices.svg",
        ],
        title: "Infraestructure",
        content:
          "Heroku provides seamless deployment, scalability, and a rich ecosystem, making it a competitive choice for hosting and managing web applications.",
      }}
    />
  );
}
EatBoxProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
