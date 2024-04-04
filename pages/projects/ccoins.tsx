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
      backgroundColor="#4F9600"
      //TODO: Revisar el titulo
      projectTitle="CCoins"
      heroImage={hero}
      heroImageClass="w-[260px] lg:w-[450px] mb-8 lg:ml-20"
      //TODO: agregar Links
      webLink="a"
      playStoreLink="a"
      appStoreLink="a"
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
          serviceIcon: "/icons/icMobileWhite.svg",
          serviceTitle: "App",
          serviceContent:
            "We design beautifull apps, with strong home pages and simple onboardings. We manage all diferents states from develop to launch.",
        },
        {
          serviceIcon: "/icons/icRocket.svg",
          serviceTitle: "Product Direction",
          serviceContent:
            "We have seniors product managers, with high experience in develop teams direction. Aligning them to the company vision and strategy.",
        },
      ]}
      showcase="/projects/ccoins/ccoinsShowcase.png"
      //TODO: Cambiar el contenido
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
      //TODO: Cambiar titulo y contenido
      outstandingFunctionalityTitle="Título para destacar
funcionalidad"
      outstandingFunctionalityContent="Your salary advance so that you can receive payment at the moment you need it the most, with a small fee, from the comfort of your mobile device. Choose when and how you want to receive a salary advance in the smartest way, so you have access to your income when you truly need it, without long-term debts."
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
      //TODO: Revisar los contenidos
      backendStack={{
        icons: [
          "/techIcons/icRails.svg",
          "/techIcons/icNode.svg",
          "/techIcons/icJavascript.svg",
        ],
        title: "Backend Tecnologies",
        content:
          "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      }}
      frontendStack={{
        icons: ["/techIcons/icReact.svg"],
        title: "Frontend Tecnologies",
        content:
          "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      }}
      infraestructureStack={{
        icons: [
          "/techIcons/icHeroku.svg",
          "/techIcons/icAmazonWebServices.svg",
        ],
        title: "Infraestructure",
        content:
          "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      }}
    />
  );
}
CcoinsProjectDetails.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
