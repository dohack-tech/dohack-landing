import Section from "../components/section";
import Layout from "../components/layout";
import Image from "next/image";
import ArrowLink from "../components/arrow-link";
import { useTranslation } from "react-i18next";
import React from "react";
import BlockchainAndCrypto from "../components/sections/blockchain/blockchain-crypto";

export default function Blockchain() {
  const { t } = useTranslation("blockchain");
  return (
    <>
      <BlockchainAndCrypto />

      {/* <Section>
        <div className="w-[60%]">
          <h2 className="w-full text-7xl font-highlight">
            Shift to <br />
            Blockchain <br />
            <span className="text-8xl text-highlight">Revolution</span>
          </h2>
          <p className="mt-[23px] text-base">
            Many organizations want to share data in a distributed database, but
            no single owner will be trusted by every user. Blockchain
            technologies enable direct transactions in a secure, transparent
            way, baking trust into systems that operate with the efficiency of a
            peer-to-peer network.
          </p>
        </div>
        <div></div>
      </Section>

      <Section>
        <div className="w-full flex justify-center min-h-[90vh]">
          <Image
            alt="Apollo"
            src="/apolloVectorWhite.svg"
            objectFit="contain"
            width={307}
            height={460}
          />
        </div>
      </Section>

      <Section>
        <div className="w-full mb-[120px]">
          <h2 className="text-[122px] leading-[118px] text-highlight font-highlight tracking-[-4%]">
            Technological
          </h2>
          <div className="flex items-center">
            <span className="font-highlight text-[112px] leading-[100.8px] tracking-[-4%]">
              stack
            </span>
            <p className="w-[355px] leading-[27.6px] text-[23px] ml-[19px]">
              Blockchain Offerings Enterprise blockchain services to build a
              <span className="ml-1 font-highlight text-highlight">
                better future
              </span>
            </p>
          </div>
        </div>
        <div className="w-full grid grid-cols-3 gap-3">
          <div className="border-white border-2 p-[26px]">
            <h3 className="font-highlight text-[22px] leading-[24.2px] mb-[12px]">
              Solidity development
            </h3>
            <p className="text-base leading-[24px] font-normal">
              Automate your processes, transactions and agreements while
              improving security and reducing costs with a smart contract.{" "}
            </p>
            <a href="">
              <ArrowLink className="mt-[19px]" href="/lets-work-together">
                {t("CONTACT US")}
              </ArrowLink>
            </a>
          </div>
          <div className="border-white border-2 p-[26px]">
            <h3 className="font-highlight text-[22px] leading-[24.2px] mb-[12px]">
              Hyperledger
            </h3>
            <p className="text-base leading-[24px] font-normal">
              Automate your processes, transactions and agreements while
              improving security and reducing costs with a smart contract.{" "}
            </p>
            <a href="">
              <ArrowLink className="mt-[19px]" href="/lets-work-together">
                {t("CONTACT US")}
              </ArrowLink>
            </a>
          </div>
          <div className="border-white border-2 p-[26px]">
            <h3 className="font-highlight text-[22px] leading-[24.2px] mb-[12px]">
              Etherum semart contracts
            </h3>
            <p className="text-base leading-[24px] font-normal">
              Automate your processes, transactions and agreements while
              improving security and reducing costs with a smart contract.{" "}
            </p>
            <a href="">
              <ArrowLink className="mt-[19px]" href="/lets-work-together">
                {t("CONTACT US")}
              </ArrowLink>
            </a>
          </div>
        </div>
      </Section> */}
    </>
  );
}

Blockchain.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
