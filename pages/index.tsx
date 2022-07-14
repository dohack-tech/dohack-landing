import Head from "next/head";
import NavBar from "../components/navbar";
import StartSection from "../components/sections/start-section";
import PortfolioSection from "../components/sections/portfolio-section";
import ProcessSection from "../components/sections/process-section";
import CryptoSection from "../components/sections/crypto-section";
import HelpingSection from "../components/sections/helping-section";
import AcademySection from "../components/sections/academy-section";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="w-full">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar />
      <main className="md:max-w-7xl m-auto">
        <StartSection />
        <PortfolioSection />
        <ProcessSection />
        <CryptoSection />
        <HelpingSection />
        <AcademySection />
      </main>
      <Footer />
    </div>
  );
}
