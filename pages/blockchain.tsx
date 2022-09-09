import Layout from "../components/layout";
import React from "react";
import BlockchainAndCrypto from "../components/sections/blockchain/blockchain-crypto";
import ShiftBlockchainRevolution from "../components/sections/blockchain/shift-blockchain-revolution";
import StatueApollo from "../components/sections/blockchain/statua-apollo";
import TechnologicalStack from "../components/sections/blockchain/technological-stack";
import BlockchainAcademy from "../components/sections/blockchain/blockchain-academy";

export default function Blockchain() {
  return (
    <>
      <BlockchainAndCrypto />
      <ShiftBlockchainRevolution />
      <StatueApollo />
      <TechnologicalStack />
      <BlockchainAcademy />
    </>
  );
}

Blockchain.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
