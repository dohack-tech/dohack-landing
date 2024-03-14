import StartSection from "../components/sections/home/start-section";
import Layout from "../components/layout";
import React from "react";
import SpecializationSection from "../components/sections/home/specializations";
import OutcomeSection from "../components/sections/home/outcome-section";
import CompaniesSection from "../components/sections/home/companies-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <CompaniesSection />
      <OutcomeSection />
      <SpecializationSection />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
