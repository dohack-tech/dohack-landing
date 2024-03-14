import StartSection from "../components/sections/home/start-section";
import Layout from "../components/layout";
import React from "react";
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
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
