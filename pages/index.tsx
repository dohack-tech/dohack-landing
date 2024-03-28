import StartSection from "../components/sections/home/start-section";
import Layout from "../components/layout";
import React from "react";
import ChangemakersSection from "../components/sections/home/changemakers-section";
import JoinTheTeamSection from "../components/sections/home/join-the-team-section";
import SpecializationSection from "../components/sections/home/specializations-section";
import OutcomesSection from "../components/sections/home/outcomes-section";
import ImplementationProcessSection from "../components/sections/home/implementation-process-section";
import CompaniesSection from "../components/sections/home/companies-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <OutcomesSection />
      <CompaniesSection />
      <SpecializationSection />
      <ImplementationProcessSection />
      <ChangemakersSection />
      <JoinTheTeamSection />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
