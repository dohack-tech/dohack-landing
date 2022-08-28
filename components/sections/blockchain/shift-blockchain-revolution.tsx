import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import ProjectBox from "../../project-box";
import { useTranslation } from "react-i18next";
import apolloStatueHeadClose2 from "../../../public/apolloStatueHeadClose2.png";
import orbit from "../../../public/orbit.svg";
import Image from "next/image";

export default function ShiftBlockchainRevolution() {
  const { t } = useTranslation("shift-blockchain-revolution");

  const items = [
    {
      title: "White Label Exchange Development",
      body: "Provide your users with a smart trading platform with our scalable and customized white label exchange underpinned by powerful trading engine, multi-layer security, high TPS (transactions per second) and liquidity, and self-explanatory admin panel and client dashboard. Our strategically designed services cater the need for centralized, decentralized and P2P exchange development.",
      action: "LET'S GO!",
      index: 1,
    },
    {
      title: "White Label Wallet Development",
      body: "Our multi-currency, semi-HD wallet serves as a secure storage for a spectrum of crypto assets. Available as a turnkey solution, it adds an extra layer of security to any exchange that it is linked to, or can be leveraged as a standalone app. The industry-approved security features like two-factor authentication, multisig support and biometric authentication enhance the overall security of the wallet.",
      action: "ROCK THIS!",
      index: 2,
    },
    {
      title: "White Label Wallet Development",
      body: "Our P2P cryptocurrency exchange provides secure, interactive and flexible trading environment, and intuitive interface for end users. The transactions are processed after the seller confirms of receiving the money equivalent to the value of crypto assets to be sold. The Escrow system then releases the crypto assets to the buyer, ensuring secure trading experience.",
      action: "I'M READY!",
      index: 3,
    },
    {
      title: "Smart Contract Development",
      body: "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. Our comprehensive services span smart contract design, development, auditing and optimization. Industry-leading platforms such as Ethereum, Hyperledger and EOS are leveraged to drive the smart contract development process.",
      action: "GO AHEAD!",
      index: 4,
    },
    {
      title: "Security Token Offering",
      body: "Link your tokens to business fundamentals and established legal frameworks to raise funds quickly and securely. Our blockchain solutions development company leads the way in creating a variety of tokens like equity token, debt token and reserve assets token using market leading platforms such as Stellar, Neo and Hyperledger. Our experts take care of SEC laws based on different geographical areas.",
      action: "LET'S DO THIS!",
      index: 5,
    },
    {
      title: "P2P lending platform development",
      body: "Tap into 3 billion unbanked people worldwide with your P2P crypto lending platform. Our blockchain development company in India offers a white label P2P lending platform, enriched with market-leading features, which expedites deployment and can be quickly launched into the market under your brand name. Whether you need an automated platform with a robust matching engine or simply a lending marketplace, we have got you covered.",
      action: "OMG GO GO GO!",
      index: 6,
    },
  ];

  return (
    <Section>
      <div className="w-full flex flex-col lg:flex-row">
        <div className="w-full lg:w-[70%] 2xl:w-[868px] z-10">
          <h2 className="w-full font-highlight leading-[40px] text-[45px] lg:leading-[50px] lg:text-[60px] xl:leading-[60px] xl:text-[70px] 2xl:leading-[80px] 2xl:text-[90px]">
            {t("Shift to")} <br />
            {t("Blockchain")} <br />
            <span className="text-highlight leading-[75px] text-[65px] lg:leading-[85px] lg:text-[90px] 2xl:leading-[100px] 2xl:text-[115px]">
              {t("Revolution")}
            </span>
          </h2>
          <p className="w-full mt-[23px] text-base lg:w-[60%]">
            {t(
              "Many organizations want to share data in a distributed database, but no single owner will be trusted by every user. Blockchain technologies enable direct transactions in a secure, transparent way, baking trust into systems that operate with the efficiency of apeer-to-peer network."
            )}
          </p>
        </div>
        <div className="relative h-full w-full mt-6 lg:w-[621px] lg:-ml-[25%] 2xl:-ml-[20%] lg:mt-0">
          <div className="w-full lg:max-w-[450px]">
            <Image
              src={apolloStatueHeadClose2}
              className="w-full"
              alt={t("Statue Apollo")}
            />
          </div>
          <div className="w-full absolute z-10 top-0 left-0 lg:top-[-80px] lg:left-[-10%] lg:max-w-[621px]">
            <Image className="w-full" src={orbit} alt={t("Orbit Apollo")} />
          </div>
        </div>
      </div>
      <div className="grid grid-col-1 lg:grid-cols-3 gap-20 mt-10 lg:mt-[140px]">
        {items.map((item) => (
          <ProjectBox
            title={t(item.title)}
            body={t(item.body)}
            action={t(item.action)}
            key={item.index}
          />
        ))}
      </div>
    </Section>
  );
}

ShiftBlockchainRevolution.getLayout = function getLayout(
  page: React.ReactNode
) {
  return <Layout>{page}</Layout>;
};
