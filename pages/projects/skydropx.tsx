import React from "react";
import Image from "next/image";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import useMediaQuery from "../../components/useMediaQuery";
import Layout from "../../components/layout";

export default function PzoProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");

  return (
    <ProyectDetailsTemplate
      backgroundColor="#DC5063"
      projectTitle="Fullfilment by Skydropx"
      showcase={
        isMD
          ? "/projects/pzo/pzoShowcaseSM.png"
          : "/projects/pzo/pzoShowcase.png"
      }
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
          <p className="mt-4">
            Automation of label creation for logistics and optimizing rate
            calculations for packaging. This backend overhaul facilitated
            smoother integration with major marketplaces, improving
            Skydropx&apos;s service offerings and operational efficiency.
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
      outstandingFunctionalityTitle="PZO is empowering credit solutions"
      outstandingFunctionalityContent="With PZO, you can access your salary advance any day of the week, at any hour, for a minimal fee. Your salary advance will be deposited into your payroll bank account within 24 hours of your request being verified. No paperwork, no debt!"
      outstandingFunctionalityImage={
        <div className="relative">
          <Image
            height={470}
            width={749}
            src="/projects/pzo/outstandingFunctionalityImage.png"
            alt=""
            style={{ borderRadius: isMD ? 0 : 30 }}
          />
          <div className="flex justify-center items-center">
            <div className="flex justify-center items-center p-4 bg-white/80 absolute -bottom-10 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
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
