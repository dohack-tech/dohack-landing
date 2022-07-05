import Head from "next/head";
import NavBar from "../components/navbar";

export default function Home() {
  return (
    <div className="px-2 bg-black min-h-screen">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <NavBar />
      <main>
        <section className="max-w-xl h-[80vh] p-6">
          <h2 className="font-['Neue_Metana_Next']">
            <span className="block text-white text-7xl">
              Your Journey to the future
            </span>
            <span className="block text-green-200 text-8xl -mt-8">
              starts here
            </span>
          </h2>
          <p className="text-white">
            We design software solutions to grow your business{" "}
            <span className="text-green-200">robust</span>
          </p>
        </section>
        <section className="max-w-xl p-6">
          <h2 className="font-['Neue_Metana_Next']">
            <span className="block text-white text-7xl">Take a look at</span>
            <span className="block text-green-200 text-8xl -mt-8">
              our work
            </span>
          </h2>
          <p className="text-white">
            The best way to tell what we do is through our{" "}
            <span className="text-green-200">projects</span>
          </p>
        </section>
        <section className="max-w-xl p-6">
          <h2 className="font-['Neue_Metana_Next']">
            <span className="block text-white text-7xl -mb-8">Blockchain</span>
            <span className="text-green-200 text-8xl">{"&"}</span>
            <span className="text-white text-7xl">Crypto</span>
          </h2>
          <p className="text-white">
            <span className="font-['Neue_Metana_Next'] text-green-200">
              Blockchain offerings
            </span>
            Enterprise blockchain services to build a better{" "}
            <span className="font-['Neue_Metana_Next'] text-green-200">
              future
            </span>
          </p>
        </section>
        <section className="max-w-xl p-6">
          <h2 className="font-['Neue_Metana_Next']">
            <span className="block text-white text-8xl">We enjoy</span>
            <span className="block text-green-200 text-9xl -mt-8">Helping</span>
            <span className="text-white text-6xl">
              startups and industry leaders
            </span>
          </h2>
          <p className="text-white">
            The best way to tell what we do is through our{" "}
            <span className="text-green-200">projects</span>
          </p>
        </section>
      </main>
      <footer></footer>
    </div>
  );
}
