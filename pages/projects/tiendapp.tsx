import React from "react";
import Image from "next/image";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import useMediaQuery from "../../components/useMediaQuery";
import Layout from "../../components/layout";
import TiendappLogo from "../../public/projects/tiendapp/tiendappLogo.png";
import TiendappHero from "../../public/projects/tiendapp/tiendappTitleImage.png";
import TiendappFunctionality from "../../public/projects/tiendapp/tiendappFunctionality.png";
export default function TiendappProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");

  return (
    <ProyectDetailsTemplate
      nextProject="/projects/skydropx"
      backgroundColor="#FFD700"
      projectTitle="Tiendapp converts any ecommerce into an app"
      //TODO: agregar links
      //webLink="https://www.skydropx.com/"
      showcase="/projects/tiendapp/tiendappShowcase.png"
      projectContent={
        <>
          <p className="mt-4">
            Alleviating the burdens of storage, picking, packing, and shipping
            for businesses. Skydropx handles logistics from end to end, offering
            a seamless shipping experience without increasing operational costs.
          </p>
          <p className="mt-4">
            Our collaboration with Skydropx centered on enhancing their
            technological stack, with a focus on backend development and the
            integration of new marketplaces. We also undertook the redesign of
            their back office system, streamlining operations and making it more
            user-friendly for internal stakeholders.
          </p>
        </>
      }
      heroImageClass="w-[260px] lg:w-[400px] mb-8 lg:mb-0"
      heroImage={TiendappHero}
      outstandingFunctionalityTitle="Tiendapp rockets engagement"
      outstandingFunctionalityContent={`The platform offers significant improvements in engagement compared to web ecommerce. With the solution always accessible in users' pockets, you can send them notifications, launch engagement campaigns, and provide a better purchasing experience for your products or services.`}
      outstandingFunctionalityImage={
        <div>
          <Image
            src={TiendappFunctionality}
            alt=""
            style={{ borderRadius: 30 }}
          />
          <div className="flex justify-center items-center">
            <div className="-mt-8 z-20 flex justify-center items-center p-4 bg-white/80 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
              <div className="flex items-center justify-center">
                <Image
                  src={TiendappLogo}
                  alt="TiendappLogo"
                  style={{ borderRadius: 20 }}
                />
              </div>
            </div>
          </div>
        </div>
      }
      implementedServices={[
        {
          serviceIcon: "/icons/icDesignBlack.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Our solutions are also user-centered and we carry visual design as part of our essence, developing world-class interfaces.",
        },
        {
          serviceIcon: "/icons/icMobile.svg",
          serviceTitle: "App",
          serviceContent:
            "Developed comprehensive backoffice administrator web interfaces for efficient order tracking and management, enhancing operational efficiency and employee productivity.",
        },
        ,
        {
          serviceIcon: "/icons/icBuildBlack.svg",
          serviceTitle: "Development",
          serviceContent:
            "Our software development process involves agile development cycles, continuous integration, and rigorous testing to ensure high-quality deliverables.",
        },
        ,
        {
          serviceIcon: "/icons/icRocketBlack.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
        },
      ]}
      backendStack={{
        title: "Backend Tecnologies",
        content:
          "API built in Ruby on Rails. Time and cost effective framework great for MVP development, quick iterations and product scaling. ",
        icons: ["/techIcons/icRails.svg"],
      }}
      frontendStack={{
        title: "Frontend Tecnologies",
        content:
          "Because their fast development, cross-platform compatibility, and a large community, React and React Native were the best choice of technologies for this project",
        icons: ["/techIcons/icReact.svg"],
      }}
      infraestructureStack={{
        title: "Infraestructure",
        content:
          "Heroku provides seamless deployment, scalability, and a rich ecosystem, making it a competitive choice for hosting and managing web applications.",
        icons: ["/techIcons/icHeroku.svg"],
      }}
    />
  );
}

TiendappProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
