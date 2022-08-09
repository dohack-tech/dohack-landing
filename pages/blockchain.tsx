import Layout from "../components/layout";
import React from "react";
import BlockchainAndCrypto from "../components/sections/blockchain/blockchain-crypto";
import ShiftBlockchainRevolution from "../components/sections/blockchain/shift-blockchain-revolution";

export default function Blockchain() {
  return (
    <>
      <BlockchainAndCrypto />
      <ShiftBlockchainRevolution />
    </>
  );
}

Blockchain.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
