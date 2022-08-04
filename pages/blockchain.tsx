import Section from "../components/section";
import Layout from "../components/layout";
import Image from "next/image";
import React, { Fragment } from "react";

export default function Blockchain() {
  return (
    <Fragment>
      <Section className="md:mb-[30vh]">
        <div className="w-[60%]">
          <h2 className="w-full text-7xl font-highlight">
            Blockchain <br />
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
            it&apos;s only a means to an end, not the end itself. We can help
            you apply this technology to drive your transformation into the
            future.
          </p>
        </div>
        <div></div>
      </Section>

      <Section>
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

      {/* <Section></Section> */}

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
        <h2 className="text-[122px] leading-[118px] text-highlight font-highlight tracking-[-4%]">
          Technological
        </h2>
        <div className="flex items-center">
          <span className="font-highlight text-[112px] leading-[100.8px] tracking-[-4%]">
            stack
          </span>
          <p className="w-[335px] leading-[27.6px] text-[23px] ml-[19px]">
            Blockchain Offerings Enterprise blockchain services to build a
            <span className="font-highlight text-highlight">better future</span>
          </p>
        </div>
      </Section>
    </Fragment>
  );
}

Blockchain.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
