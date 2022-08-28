import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import JobPositionItem from "../../job-position-item";
import { useTranslation } from "react-i18next";

export default function TechnologicalStack() {
  const { t } = useTranslation("shift-blockchain-revolution");

  const items = [
    {
      title: "Solidity development",
      area: "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      action: "LET'S GO!",
    },
    {
      title: "Hyperledger",
      area: "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      action: "ROCK THIS!",
    },
    {
      title: "Etherum semart contracts",
      area: "Automate your processes, transactions and agreements while improving security and reducing costs with a smart contract. ",
      action: "I'M READY!",
    },
  ];

  return (
    <Section>
      <h2 className="flex flex-wrap items-center font-highlight leading-[30px] text-[35px]  sm:leading-[50px] sm:text-[55px] lg:text-[112px] lg:leading-[102px]">
        <span className="text-highlight leading-[30px] text-[35px]  sm:leading-[50px] sm:text-[55px] md:leading-[70px] md:text-[75px] lg:leading-[115px] lg:text-[125px] 2xl:text-[160px]">
          Technological
        </span>
        stack
        <p className="mt-3 w-full font-numans inline-block text-xl lg:w-[355px] lg:ml-[19px] lg:mt-0">
          Blockchain Offerings Enterprise blockchain services to build a{" "}
          <span className="text-highlight font-highlight">better future</span>
        </p>
      </h2>
      <div className="grid grid-col-1 lg:grid-cols-3 gap-5 mt-10 lg:mt-[140px]">
        {items.map(({ title, area }) => (
          <JobPositionItem key={`${title} ${area}`} title={title} area={area} />
        ))}
      </div>
    </Section>
  );
}

TechnologicalStack.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
