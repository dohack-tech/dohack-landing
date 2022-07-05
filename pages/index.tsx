import Head from "next/head";
import NavBar from "../components/navbar";
import Section from "../components/section";

export default function Home() {
  return (
    <div className="px-2 min-h-screen">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar />
      <main>
        <Section main>
          <h2 className="font-highlight">
            <span className="block text-7xl">Your Journey to the future</span>
            <span className="block text-highlight text-8xl -mt-8">
              starts here
            </span>
            º
          </h2>
          <p>
            We design software solutions to grow your business{" "}
            <span className="text-highlight">robust</span>
          </p>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <span className="block text-7xl">Take a look at</span>
            <span className="block text-highlight text-8xl -mt-8">
              our work
            </span>
          </h2>
          <p>
            The best way to tell what we do is through our{" "}
            <span className="text-highlight">projects</span>
          </p>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <span className="block text-7xl -mb-8">Blockchain</span>
            <span className="text-highlight text-8xl">{"&"}</span>
            <span className="text-7xl">Crypto</span>
          </h2>
          <p>
            <span className="block font-highlight text-highlight">
              Blockchain offerings
            </span>
            Enterprise blockchain services to build a better{" "}
            <span className="font-highlight text-highlight">future</span>
          </p>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <span className="block text-7xl">We enjoy</span>
            <span className="block text-highlight text-8xl -mt-7">Helping</span>
            <span className="text-6xl">startups and industry leaders</span>
          </h2>
          <p>
            The best way to tell what we do is through our{" "}
            <span className="text-highlight">projects</span>
          </p>
        </Section>
      </main>
      <footer></footer>
    </div>
  );
}
