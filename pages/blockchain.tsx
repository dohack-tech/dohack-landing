import Section from "../components/section";
import Layout from "../components/layout";
import React from "react";

export default function Blockchain() {
  return (
    <Section>
      <div className="w-[45%]">
        <h2 className="w-full text-7xl font-highlight">
          Blockchain
          <span className="text-8xl text-highlight"> & </span>
          Crypto
        </h2>
        <p className="text-text-2xl w-[50%] mt-[20px]">
          <span className="text-highlight font-highlight">
            Blockchain Offerings
          </span>
          <br />
          Enterprise blockchain services to build a better
          <span className="text-highlight font-highlight"> future</span>
        </p>
        <p className="mt-[23px] text-base">
          Blockchain is changing the way the world lives and works &apos; but
          it&apos;s only a means to an end, not the end itself. We can help you
          apply this technology to drive your transformation into the future.
        </p>
      </div>
      <div></div>
    </Section>
  );
}

Blockchain.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
