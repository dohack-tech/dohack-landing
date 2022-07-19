import React from "react";
import Layout from "../components/layout";

export default function AboutUs() {
  return (
    <>
      <h1>About Us</h1>
    </>
  );
}

AboutUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
