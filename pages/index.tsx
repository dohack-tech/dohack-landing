import StartSection from "../components/sections/home/start-section";
import Layout from "../components/layout";
import React from "react";
import OutcomesSection from "../components/sections/home/outcomes-section";
import ChangemakersSection from "../components/sections/home/changemakers-section";
import WaitingForYouSection from "../components/sections/home/wating-for-you-section";
import ApolloSection from "../components/sections/home/apollo-section";
import JoinTheTeam from "../components/sections/home/join-the-team";
import SpecializationSection from "../components/sections/home/specializations";
import OutcomeSection from "../components/sections/home/outcome-section";
import ImplementationProcess from "../components/sections/home/implementation-process";
import CompaniesSection from "../components/sections/home/companies-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <OutcomeSection />
      <CompaniesSection />
      <SpecializationSection />
      <ImplementationProcess />
      <ChangemakersSection />
      <JoinTheTeam />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
