import Head from "next/head";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import GlitchedImage from "../components/glitched-image";
import NavBar from "../components/navbar";
import PortfolioItem from "../components/portfolio-item";
import Section from "../components/section";
import apolloStatueHead from "../public/apolloStatueHead.png";
import apolloStatueFull from "../public/apolloStatueFull.png";
import projectExample from "../public/projectExample.png";
import ProcessStep from "../components/process-step";

export default function Home() {
  return (
    <div className="w-full">
      <Head>
        <title>dohack</title>
        <meta name="description" content="dohack" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <NavBar />
      <main className="max-w-7xl m-auto">
        <Section main>
          <div className="relative z-10">
            <h2 className="font-highlight">
              <p className="text-7xl">Your Journey</p>
              <p className="text-7xl">to the future</p>
              <p className="text-highlight text-9xl -mt-7">starts</p>
              <p className="text-highlight text-9xl -mt-7">here</p>
            </h2>
            <p>We design software solutions</p>
            <p>
              to grow your business{" "}
              <span className="font-highlight text-highlight">robust</span>
            </p>
            <div className="absolute -z-10 bottom-0 left-48">
              <Image
                priority
                alt=""
                layout="fixed"
                objectFit="contain"
                width={349}
                height={349}
                src={apolloStatueHead}
              />
            </div>
          </div>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <p className="text-7xl">Take a look at</p>
            <p className="text-highlight text-[9rem] leading-none -mt-12">
              our work
            </p>
          </h2>
          <p>The best way to tell what we do</p>
          <p className="mb-24">
            is through our{" "}
            <span className="font-highlight text-highlight">projects</span>
          </p>
          <div className="flex flex-col md:flex-row md:space-x-10">
            <div className="flex flex-col space-y-10">
              <Parallax opacity={[0.3, 2]} translateX={["-80px", "20px"]}>
                <PortfolioItem
                  image={
                    <Parallax
                      translateY={["-100px", "100px"]}
                      rotate={[-10, 10]}
                    >
                      <Image alt="" src={projectExample} />
                    </Parallax>
                  }
                  imageClassName="bg-blue-400"
                  textClassName="bg-blue-700"
                  name="Project Name"
                  description="Long description about the project description about the project description about the project"
                />
              </Parallax>
              <Parallax opacity={[0.3, 2]} translateX={["-80px", "20px"]}>
                <PortfolioItem
                  image={
                    <div className="flex flex-row">
                      <Parallax translateX={["-300px", "200px"]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>{" "}
                      <Parallax translateX={["-400px", "300px"]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>
                    </div>
                  }
                  imageClassName="bg-orange-400"
                  textClassName="bg-orange-700"
                  name="Project Name"
                  description="Long description about the project description about the project description about the project"
                />
              </Parallax>
            </div>
            <div className="flex flex-col space-y-10 pt-10 md:pt-40">
              <Parallax opacity={[0.3, 2]} translateX={["80px", "-20px"]}>
                <PortfolioItem
                  image={
                    <div className="flex flex-row overflow-hidden">
                      <Parallax translateY={["-200px", "200px"]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>{" "}
                      <Parallax
                        className="-ml-32"
                        translateY={["-300px", "300px"]}
                      >
                        <Image alt="" src={projectExample} />
                      </Parallax>
                      <Parallax
                        className="-ml-32"
                        translateY={["-400px", "400px"]}
                      >
                        <Image alt="" src={projectExample} />
                      </Parallax>
                    </div>
                  }
                  imageClassName="bg-emerald-400"
                  textClassName="bg-emerald-700"
                  name="Project Name"
                  description="Long description about the project description about the project description about the project"
                />
              </Parallax>
              <Parallax opacity={[0.3, 2]} translateX={["80px", "-20px"]}>
                <PortfolioItem
                  image={
                    <div className="flex flex-row overflow-hidden">
                      <Parallax opacity={[-1, 5]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>{" "}
                      <Parallax className="-ml-32" opacity={[-1.5, 5]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>
                      <Parallax className="-ml-32" opacity={[-2, 5]}>
                        <Image alt="" src={projectExample} />
                      </Parallax>
                    </div>
                  }
                  imageClassName="bg-indigo-400"
                  textClassName="bg-indigo-700"
                  name="Project Name"
                  description="Long description about the project description about the project description about the project"
                />
              </Parallax>
            </div>
          </div>
        </Section>
        <Section className="min-h-screen pt-96 pb-80">
          <div className="relative z-0">
            <div className="absolute -z-10 bg-black -top-28 md:-top-96">
              <GlitchedImage src={apolloStatueFull} />
            </div>
            <h2 className="font-highlight">
              <p className="text-7xl">Product</p>
              <p className="text-highlight text-[7rem] leading-none -mt-8">
                development
              </p>
              <p className="text-[6.2rem] -mt-14">process</p>
            </h2>
            <p>We are an awesome team</p>
            <p>
              for your{" "}
              <span className="font-highlight text-highlight">
                business dream
              </span>
            </p>
            <div className="flex flex-row space-x-8 mt-32">
              <ProcessStep
                number={1}
                title="Product Validation 💡​"
                description="We design the value proposition and validate hypotheses"
              />
              <ProcessStep
                number={2}
                title="Product definition ⚙️​"
                description="Research, strategy design Scope definition and UX analysis"
              />
              <ProcessStep
                number={3}
                title="Product Design ✏️​"
                description="We design the value proposition and validate hypotheses"
              />
              <ProcessStep
                number={4}
                title="MVP Product Building 🛴"
                description="Product development using agile methodologies"
              />
              <ProcessStep
                number={5}
                title="Product Iteration 🚀​​"
                description="Product iteration with real data"
              />
            </div>
          </div>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <p className="text-7xl -mb-8">Blockchain</p>
            <span className="text-highlight text-8xl">{"&"}</span>
            <span className="text-7xl">Crypto</span>
          </h2>
          <p className="font-highlight text-highlight">Blockchain offerings</p>
          <p>Enterprise blockchain services</p>
          <p>
            to build a better{" "}
            <span className="font-highlight text-highlight">future</span>
          </p>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <p className="text-7xl">We enjoy</p>
            <p className="text-highlight text-8xl -mt-7">Helping</p>
            <p className="text-6xl max-w-sm">startups and industry leaders</p>
          </h2>
          <p>to build products that are simple,</p>
          <p>beautiful, and easy to use.</p>
        </Section>
        <Section>
          <h2 className="font-highlight">
            <p className="text-highlight text-6xl">do|hack|</p>
            <p className="text-8xl">Academy</p>
          </h2>
          <p className="font-highlight text-highlight">Blockchain offerings</p>
          <p>Enterprise blockchain services</p>
          <p>
            to build a better{" "}
            <span className="font-highlight text-highlight">future</span>
          </p>
        </Section>
      </main>
      <footer></footer>
    </div>
  );
}
