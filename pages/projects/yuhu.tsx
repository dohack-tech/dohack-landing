import React from "react";
import Image from "next/image";

import hero from "../../public/projects/yuhu/yuhuTitleImage.png";
import yuhuLogo from "../../public/projects/yuhu/yuhuLogo.png";
import Layout from "../../components/layout";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import Appear from "../../components/appear";
import useMediaQuery from "../../components/useMediaQuery";

export default function YuhuProjectDetails() {
  const isSM = useMediaQuery("(max-width: 768px)");
  return (
    <ProyectDetailsTemplate
      nextProject="/projects/ccoins"
      backgroundColor="#00CE80"
      projectTitle="YUHU is Empowering the
Mexican workers"
      heroImage={hero}
      heroImageClass="w-[260px] lg:w-[450px] mb-8 lg:ml-20"
      webLink="https://yuhu.mx/"
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "UX Design",
          serviceContent:
            "Our solutions are also user-centered and we carry visual design as part of our essence, developing world-class interfaces.",
        },
        {
          serviceIcon: "/icons/icGlobalWhite.svg",
          serviceTitle: "Web",
          serviceContent:
            "We develop simple and cool UI interactions arraund our designs, for every product which needs a web channel for their users. ",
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
            "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
        },
      ]}
      showcase={"/projects/yuhu/yuhuShowcase.png"}
      projectContent={
        <>
          <p className="mt-4">
            {
              "Yuhu helps companies provide more benefits to their employees, which help improve their financial well-being and happiness in the workplace. It does this through various credit products such as YuhuDils, YuhuGift, among others, providing access to capital to every family in an accessible, fast, and above all convenient way."
            }
          </p>
          <p className="mt-4">
            {
              "With the YuhuDils product, employees of companies can access various household appliances and acquire them immediately, but pay for them in installments. It's a solution that can be likened to what is known as Buy Now Pay Later, but adapted to the needs and realities of the Latin American market."
            }
          </p>
        </>
      }
      outstandingFunctionalityTitle="Innovating in micro-credit solutions"
      outstandingFunctionalityContent="Through various products, Yuhu allows its users to access their salary in advance through the purchase of household appliances. The installments for the purchases are deducted directly from the worker's salary, so the user has a transparent experience, being able to access their salary for consumption even before it is credited."
      outstandingFunctionalityImage={
        <Appear>
          <div className="relative">
            <Image
              height={470}
              width={749}
              src="/projects/yuhu/yuhuFunctionalityImage.png"
              alt=""
              style={{ borderRadius: isSM ? 0 : 30 }}
            />
            <div className="flex justify-center items-center">
              <div className="flex  p-4 bg-white/80 absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
                <div className="flex items-center justify-center">
                  <Image
                    src={yuhuLogo}
                    alt="YuhuLogo"
                    style={{ borderRadius: 20 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Appear>
      }
      frontendStack={{
        icons: ["/techIcons/icReact.svg"],
        title: "Frontend Tecnologies",
        content:
          "Because their fast development, cross-platform compatibility, and a large community, React was the best choice of technology for this project.",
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
YuhuProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
