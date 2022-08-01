import React from "react";
import Head from "next/head";
import NavBar from "../components/navbar";
import NavBarSimple from "./navbar-simple";
import Footer from "../components/footer";

export default function Layout({
  children,
  simpleNavigation,
}: {
  children?: React.ReactNode;
  simpleNavigation?: boolean;
}) {
  return (
    <div className="w-full">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {simpleNavigation ? <NavBarSimple /> : <NavBar />}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
