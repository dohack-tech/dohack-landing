import React from "react";
import Image from "next/image";
import ProyectDetailsTemplate from "../../components/proyect-details-template";
import useMediaQuery from "../../components/useMediaQuery";
import Layout from "../../components/layout";
import SkydropxLogo from "../../public/projects/skydropx/skydropxLogo.png";
export default function PzoProjectDetails() {
  const isMD = useMediaQuery("(max-width: 768px)");

  return (
    <ProyectDetailsTemplate
      backgroundColor="#DC5063"
      projectTitle="Fullfilment by Skydropx"
      webLink="https://www.skydropx.com/"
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
      outstandingFunctionalityTitle="Amazon, Shopify And Hooks"
      outstandingFunctionalityContent={`By centralizing order information from diverse marketplaces into a single platform, businesses can significantly enhance their operational workflows. This transformation of data not only improves the management of orders but also provides a comprehensive view of sales performance across multiple channels.

      Setting up hooks for real-time order status updates further amplifies this efficiency. It enables businesses to respond swiftly to changes in order status, ensuring that customers receive timely updates and that any necessary post-purchase processes are triggered automatically. Additionally, the implementation of asynchronous jobs for handling after-purchase tasks—such as inventory management, customer communication, and logistics—reduces the load on the main application, improving overall system performance and user experience.`}
      outstandingFunctionalityImage={
        <div>
          <Image
            height={470}
            width={749}
            src="/projects/pzo/outstandingFunctionalityImage.png"
            alt=""
            style={{ borderRadius: isMD ? 0 : 30 }}
          />
          <div className="flex justify-center items-center">
            <div className="-mt-8 z-20 flex justify-center items-center p-4 bg-white/80 rounded-3xl shadow-xl mx-1 md:mx-14 lg:mx-16">
              <div className="flex items-center justify-center">
                <Image
                  src={SkydropxLogo}
                  alt="Skydropx"
                  style={{ borderRadius: 20 }}
                />
              </div>
            </div>
          </div>
        </div>
      }
      implementedServices={[
        {
          serviceIcon: "/icons/icDesign.svg",
          serviceTitle: "Marketplace Integrations",
          serviceContent:
            "Seamless connections between Fullfilment and major platforms like Amazon, MercadoLibre, and Shopify, optimizing order tracking and information aggregation.",
        },
        {
          serviceIcon: "/icons/icGlobalWhite.svg",
          serviceTitle: "Web Development",
          serviceContent:
            "Developed comprehensive backoffice administrator web interfaces for efficient order tracking and management, enhancing operational efficiency and employee productivity.",
        },
        ,
        {
          serviceIcon: "/icons/icMobileWhite.svg",
          serviceTitle: "Backend Development",
          serviceContent:
            "Engineered robust systems in Ruby on Rails, communicating company's products for seamless operations and data management.",
        },
        ,
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "Guided product strategies, ensuring alignment with market demands and technological trends for innovative software solutions.",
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
