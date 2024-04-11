import React from "react";
import Image from "next/image";

import hero from "../../public/projects/ccoins/ccoinsTitleImage.png";
import Layout from "../../components/layout";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import Appear from "../../components/appear";
import useMediaQuery from "../../components/useMediaQuery";

export default function CcoinsProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");
  return (
    <ProyectDetailsTemplate
      nextProject="/projects/pzo"
      backgroundColor="#4F9600"
      projectTitle="CCoins Is All-in-One Cryptocurrency Market"
      heroImage={hero}
      heroImageClass="w-[260px] lg:w-[450px] mb-8 lg:ml-20"
      webLink="https://ccoins.io/es/"
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Designing user interfaces that are intuitive and user experiences that flow seamlessly, prioritizing usability, accessibility, and user satisfaction.",
        },
        {
          serviceIcon: "/icons/icGlobalWhite.svg",
          serviceTitle: "Developement",
          serviceContent:
            "Tailoring software for mobile and web, meeting specific business needs with top-tier development standards.",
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
            "Directing product strategy and vision to synchronize with market demands and business objectives, delivering successful outcomes that exceeds expectations.",
        },
      ]}
      showcase="/projects/ccoins/ccoinsShowcase.png"
      projectContent={
        <>
          <p className="mt-4">
            {
              "Your Gateway to the Future of Finance! With a focus on security, simplicity, and innovation, CCoins offers users a seamless experience in navigating the world of cryptocurrency. Its state-of-the-art encryption ensures your investments are safe, while its user-friendly interface makes trading effortless for everyone, from beginners to experts."
            }
          </p>
          <p className="mt-4">
            {
              "With cutting-edge features and a commitment to pushing the boundaries of what's possible in the crypto sphere, CCoins is the platform of choice for those looking to unlock the full potential of digital currency. Don't miss out on the opportunity to be part of something truly revolutionary. Join CCoins today and embark on a journey into the future of finance. Welcome to CCoins, where the future is now."
            }
          </p>
        </>
      }
      outstandingFunctionalityTitle="Top-notch Services
integrations"
      outstandingFunctionalityContent="Our team adeptly integrated top-notch technologies and services to fortify the security of the crypto platform while prioritizing user experience. This meticulous integration guarantees robust protection against potential threats and vulnerabilities, ensuring seamless user interactions and maintaining trust within the crypto community."
      outstandingFunctionalityImage={
        <Appear>
          <div className="relative">
            <Image
              height={470}
              width={749}
              src="/projects/ccoins/outstandingFunctionalityImage.png"
              alt=""
              style={{ borderRadius: isMD ? 0 : 30 }}
            />
            <div className="flex justify-center items-center">
              <div className="flex justify-center items-center p-4 bg-white/80 absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
                <div className="flex items-center justify-center">
                  <Image
                    src="/projects/ccoins/ccoinsNotificationLogo.svg"
                    width={71}
                    height={71}
                    alt=""
                    style={{ borderRadius: 20 }}
                  />
                  <div className="pl-4">
                    <div className="flex justify-between">
                      <p className="font-inter text-sm font-semibold">
                        !Bienvenido a Ccoins! 📈​
                      </p>
                      <p className="font-inter text-xs text-gray-400">ahora</p>
                    </div>
                    <p className="font-inter text-xs">
                      Ya podés comenzar a realizar operaciones de compra y venta
                      con las criptomonedas más populares. ​💰​​
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Appear>
      }
      backendStack={{
        icons: [
          "/techIcons/icRails.svg",
          "/techIcons/icNode.svg",
          "/techIcons/icJavascript.svg",
        ],
        title: "Backend Tecnologies",
        content:
          "The platform is build over an architecture of micro-services implemented with Ruby on Rails and NodeJS",
      }}
      frontendStack={{
        icons: ["/techIcons/icReact.svg"],
        title: "Frontend Tecnologies",
        content:
          "Because their fast development, cross-platform compatibility, and a large community, React and React Native were the best choice of technologies for this project",
      }}
      infraestructureStack={{
        icons: ["/techIcons/icHeroku.svg"],
        title: "Infraestructure",
        content:
          "Heroku provides seamless deployment, scalability, and a rich ecosystem, making it a competitive choice for hosting and managing web applications.",
      }}
    />
  );
}
CcoinsProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
