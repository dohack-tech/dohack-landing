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
      title: t("White Label Exchange Development"),
      body: t(
        "Provide your users with a smart trading platform with our scalable and customized white label exchange underpinned by powerful trading engine, multi-layer security, high TPS (transactions per second) and liquidity, and self-explanatory admin panel and client dashboard. Our strategically designed services cater the need for centralized, decentralized and P2P exchange development."
      ),
      action: t("LET'S GO!"),
    },
    {
      title: t("White Label Wallet Development"),
      body: t(
        "Our multi-currency, semi-HD wallet serves as a secure storage for a spectrum of crypto assets. Available as a turnkey solution, it adds an extra layer of security to any exchange that it is linked to, or can be leveraged as a standalone app. The industry-approved security features like two-factor authentication, multisig support and biometric authentication enhance the overall security of the wallet."
      ),
      action: t("ROCK THIS!"),
    },
    {
      title: t("White Label Wallet Development"),
      body: t(
        "Our P2P cryptocurrency exchange provides secure, interactive and flexible trading environment, and intuitive interface for end users. The transactions are processed after the seller confirms of receiving the money equivalent to the value of crypto assets to be sold. The Escrow system then releases the crypto assets to the buyer, ensuring secure trading experience."
      ),
      action: t("I'M READY!"),
    },
    {
      title: t("Smart Contract Development"),
      body: t(
        "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. Our comprehensive services span smart contract design, development, auditing and optimization. Industry-leading platforms such as Ethereum, Hyperledger and EOS are leveraged to drive the smart contract development process."
      ),
      action: t("GO AHEAD!"),
    },
    {
      title: t("Security Token Offering"),
      body: t(
        "Link your tokens to business fundamentals and established legal frameworks to raise funds quickly and securely. Our blockchain solutions development company leads the way in creating a variety of tokens like equity token, debt token and reserve assets token using market leading platforms such as Stellar, Neo and Hyperledger. Our experts take care of SEC laws based on different geographical areas."
      ),
      action: t("LET'S DO THIS!"),
    },
    {
      title: t("P2P lending platform development"),
      body: t(
        "Tap into 3 billion unbanked people worldwide with your P2P crypto lending platform. Our blockchain development company in India offers a white label P2P lending platform, enriched with market-leading features, which expedites deployment and can be quickly launched into the market under your brand name. Whether you need an automated platform with a robust matching engine or simply a lending marketplace, we have got you covered."
      ),
      action: t("OMG GO GO GO!"),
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
        {items.map((item, index) => (
          <ProjectBox
            title={t(item.title)}
            body={t(item.body)}
            action={t(item.action)}
            key={index}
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
