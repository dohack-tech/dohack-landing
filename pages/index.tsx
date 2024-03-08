import StartSection from "../components/sections/home/start-section";
import PortfolioSection from "../components/sections/home/portfolio-section";
import ServicesSection from "../components/sections/home/services-section";
import HelpingSection from "../components/sections/home/helping-section";
import Layout from "../components/layout";
import React from "react";
import OutcomesSection from "../components/sections/home/outcomes-section";
import WaitingForYouSection from "../components/sections/home/wating-for-you-section";
import ApolloSection from "../components/sections/home/apollo-section";
import OutcomeSection from "../components/sections/home/outcome-section";
import SpecializationSection from "../components/sections/home/specializations-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <OutcomeSection />
      <SpecializationSection />
      {/* <OutcomesSection />
      <HelpingSection />
      <ApolloSection />
      <PortfolioSection />
      <ServicesSection />
      <WaitingForYouSection /> */}
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
