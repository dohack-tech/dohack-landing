import React from "react";
import Layout from "../../layout";
import Section from "../../section";
import Image from "next/image";
import apolloVectorWhite from "../../../public/apolloVectorWhite.svg";
import { t } from "i18next";

export default function StatueApollo() {
  return (
    <Section>
      <div className="w-full flex justify-center items-center h-[600px] 2xl:h-[100vh]">
        <Image src={apolloVectorWhite} alt={t("Apollo white")} height={460} />
      </div>
    </Section>
  );
}

StatueApollo.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
