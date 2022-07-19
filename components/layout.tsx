import React from "react";
import Head from "next/head";
import NavBar from "../components/navbar";
import Footer from "../components/footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
