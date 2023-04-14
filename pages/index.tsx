import StartSection from "../components/sections/home/start-section";
import PortfolioSection from "../components/sections/home/portfolio-section";
import ProcessSection from "../components/sections/home/process-section";
import HelpingSection from "../components/sections/home/helping-section";
import Layout from "../components/layout";
import React from "react";
import OutcomesSection from "../components/sections/home/outcomes-section";
import WaitingForYouSection from "../components/sections/home/wating-for-you-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <OutcomesSection />
      <HelpingSection />
      <PortfolioSection />
      <ProcessSection />
      <WaitingForYouSection />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
