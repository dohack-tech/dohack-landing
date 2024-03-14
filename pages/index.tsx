import StartSection from "../components/sections/home/start-section";
import Layout from "../components/layout";
import React from "react";
import CompaniesCarousel from "../components/companies-carousel";
import SpecializationSection from "../components/sections/home/specializations";
import OutcomeSection from "../components/sections/home/outcome-section";

export default function Home() {
  return (
    <>
      <StartSection />
      <CompaniesCarousel />
      <OutcomeSection />
      <SpecializationSection />
    </>
  );
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
