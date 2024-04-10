import React from "react";
import Layout from "../components/layout";
import BakingYourProducts from "../components/sections/digital-studios/baking-your-products";
import FintechStudios from "../components/sections/digital-studios/fintech-studios";
import EcommerceStudios from "../components/sections/digital-studios/ecommerce-studios";

export default function DigitalStudios() {
  return (
    <>
      <BakingYourProducts />
      <FintechStudios />
      <EcommerceStudios />
    </>
  );
}

DigitalStudios.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
