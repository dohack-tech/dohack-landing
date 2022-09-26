import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import Image from "next/image";
import apolloVectorWhite from "../../../public/apolloVectorWhite.svg";
import MovingHaloBlockchain from "./moving-halo-blockchain";
import { t } from "i18next";

export default function StatueApollo() {
  return (
    <Section>
      <div className="w-full flex justify-center items-center my-[200px]">
        <div className="relative w-[307px] h-[460px]">
          <Image src={apolloVectorWhite} alt={t("Apollo white")} height={460} />
          <MovingHaloBlockchain className="block absolute z-20 -top-[100px] -left-[100px]" />
        </div>
      </div>
    </Section>
  );
}

StatueApollo.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
