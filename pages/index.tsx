import StartSection from "../components/sections/start-section";
import PortfolioSection from "../components/sections/portfolio-section";
import ProcessSection from "../components/sections/process-section";
import CryptoSection from "../components/sections/crypto-section";
import HelpingSection from "../components/sections/helping-section";
import AcademySection from "../components/sections/academy-section";
import Layout from "../components/layout";
import React from "react";

export default function Home() {
  return (
    <>
      <StartSection />
      <PortfolioSection />
      <ProcessSection />
      <CryptoSection />
      <HelpingSection />
      <AcademySection />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
