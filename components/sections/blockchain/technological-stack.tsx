import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import TechnologicalStackBox from "./technological-stackbox";
import { useTranslation } from "react-i18next";

export default function TechnologicalStack() {
  const { t } = useTranslation("shift-blockchain-revolution");

  const items = [
    {
      title: t("Solidity development"),
      text: t(
        "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. "
      ),
    },
    {
      title: t("Hyperledger"),
      text: t(
        "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. "
      ),
    },
    {
      title: t("Etherum smart contracts"),
      text: t(
        "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. "
      ),
    },
  ];

  return (
    <Section className="mb-[263px]">
      <h2 className="flex flex-wrap items-center font-highlight text-4xl md:text-5xl lg:text-[112px] lg:leading-[102px]">
        <span className="flex w-full text-highlight text-4xl md:text-6xl lg:leading-[85px] lg:text-[90px] xl:leading-[126.5px] xl:text-[115px]">
          {t("Technological")}
        </span>
        {t("stack")}
        <p className="mt-3 w-full font-numans inline-block text-xl lg:w-[395px] lg:ml-[19px] lg:mt-0">
          {t(
            "Blockchain offerings for enterprises. Blockchain services to build a "
          )}
          <span className="text-highlight font-highlight">
            {t("better future")}
          </span>
        </p>
      </h2>
      <div className="grid grid-col-1 lg:grid-cols-3 gap-5 mt-10 lg:mt-[120px]">
        {items.map(({ title, text }) => (
          <TechnologicalStackBox
            key={`${title} ${text}`}
            title={title}
            text={text}
          />
        ))}
      </div>
    </Section>
  );
}

TechnologicalStack.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
