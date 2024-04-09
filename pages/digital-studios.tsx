import React from "react";
import Layout from "../components/layout";
import BakingYourProducts from "../components/sections/digital-studios/baking-your-products";

export default function DigitalStudios() {
  return (
    <>
      <BakingYourProducts />
    </>
  );
}

DigitalStudios.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
