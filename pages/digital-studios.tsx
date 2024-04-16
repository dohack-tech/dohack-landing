import React from "react";
import Layout from "../components/layout";
import BakingYourProducts from "../components/sections/digital-studios/baking-your-products";
import FintechStudios from "../components/sections/digital-studios/fintech-studios";
import EcommerceStudios from "../components/sections/digital-studios/ecommerce-studios";
import StartupStudios from "../components/sections/digital-studios/startups-studios";
import Projects from "./projects";

export default function DigitalStudios() {
  return (
    <>
      <BakingYourProducts />
      <div className="-mt-16">
        <FintechStudios />
      </div>
      <EcommerceStudios />
      <StartupStudios />
      <div className="mb-32">
        <Projects isFullComponent={false} />
      </div>
    </>
  );
}

DigitalStudios.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
