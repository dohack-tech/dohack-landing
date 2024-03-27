import React from "react";
import Image from "next/image";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import useMediaQuery from "../../components/useMediaQuery";
import Layout from "../../components/layout";

export default function PzoProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");

  return (
    <ProyectDetailsTemplate
      backgroundColor="#7B89F0"
      projectTitle="¡Con PZO siempre llegas!"
      showcase={
        isMD
          ? "/projects/pzo/pzoShowcaseSM.png"
          : "/projects/pzo/pzoShowcase.png"
      }
      projectContent={
        <>
          <p className="mt-4">
            {
              "PZO allow employees of companies to access their salary in advance, enabling them to quickly address any needs they may have."
            }
          </p>
          <p className="mt-4">
            {
              "Get your salary advance precisely when you need it the most, all through your mobile device, with just a small fee. With PZO, you're in control of when and how you receive your salary advance, ensuring you have access to your income precisely when it's needed, without accumulating long-term debts."
            }
          </p>
          <p className="mt-4">
            {
              "PZO is revolutionizing the way Latin American people manage their finances by providing accessible credit solutions."
            }
          </p>
        </>
      }
      heroImage={
        <Image
          src="/projects/pzo/pzoTitleImage.png"
          layout="fill"
          quality={100}
          alt=""
        />
      }
      heroImageClass="w-[260px] h-[455px] lg:w-[350px] lg:h-[635px] mb-8 lg:mb-0"
      webLink="https://www.pzo.do/"
      playStoreLink="https://play.google.com/store/apps/details?id=com.pzo.pzo&hl=es_AR&gl=US&pli=1"
      appStoreLink="https://apps.apple.com/do/app/pzo/id6443954835"
      outstandingFunctionalityTitle="PZO is empowering credit solutions"
      outstandingFunctionalityContent="With PZO, you can access your salary advance any day of the week, at any hour, for a minimal fee. Your salary advance will be deposited into your payroll bank account within 24 hours of your request being verified. No paperwork, no debt!"
      outstandingFunctionalityImage={
        <div className="relative">
          <Image
            height={470}
            width={749}
            src="/projects/pzo/outstandingFunctionalityImage.png"
            alt=""
            style={{ borderRadius: 30 }}
          />
          <div className="flex justify-center items-center">
            <div className="flex justify-center items-center p-4 bg-white/80 -mt-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16 z-10">
              <div className="flex items-center justify-center">
                <Image
                  src="/projects/pzo/pzoNotificationLogo.png"
                  width={71}
                  height={71}
                  alt=""
                  style={{ borderRadius: 20 }}
                />
                <div className="pl-4">
                  <div className="flex justify-between">
                    <p className="font-inter text-sm font-semibold">
                      !Cayeron tus PZOS! 💰
                    </p>
                    <p className="font-inter text-xs text-gray-400">ahora</p>
                  </div>
                  <p className="font-inter text-xs">
                    Tu adelanto fué aprobado y esta disponible en tu cuenta
                    asociada a PZO. 🤑
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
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
        ,
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
        },
        ,
        {
          serviceIcon: "/icons/icBuild.svg",
          serviceTitle: "Development",
          serviceContent:
            "Our software development process involves agile development cycles, continuous integration, and rigorous testing to ensure high-quality deliverables.",
        },
      ]}
      backendStack={{
        title: "Backend Tecnologies",
        content:
          "Streamline processes, transactions, and security with Ruby on Rails. We enojoy it for Its productivity, developer-friendly syntax, and the vibrant community surrounding",
        icons: ["/techIcons/icRails.svg"],
      }}
      frontendStack={{
        title: "Frontend Tecnologies",
        content:
          "We use React Native, Cross-platform framework for building mobile applications using JavaScript, enabling rapid development with native performance and capabilities",
        icons: ["/techIcons/icReact.svg"],
      }}
      infraestructureStack={{
        title: "Infraestructure",
        content:
          "We enojy Heroku because of its Cloud platform for deploying, managing, and scaling applications effortlessly, offering seamless integration with various programming languages and frameworks.",
        icons: ["/techIcons/icHeroku.svg"],
      }}
    />
  );
}

PzoProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
