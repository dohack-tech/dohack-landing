import Image from "next/image";
import Section from "../section";
import exp from "../../public/exp.png";
import { Parallax } from "react-scroll-parallax";
import ButtonLink from "../button-link";
import ProjectBox from "../project-box";

export default function CryptoSection() {
  return (
    <Section className="items-start z-10">
      <h2 className="font-highlight">
        <p className="text-7xl -mb-8">Blockchain</p>
        <span className="text-highlight text-8xl">{"&"}</span>
        <span className="text-7xl">Crypto</span>
      </h2>
      <p className="font-highlight text-highlight">Blockchain offerings</p>
      <p>Enterprise blockchain services</p>
      <p className="mb-4">
        to build a better{" "}
        <span className="font-highlight text-highlight">future</span>
      </p>
      <Parallax
        className="select-none absolute -z-10 -top-40 left-1/2"
        translateX={[30, -60]}
        translateY={[-20, 20]}
      >
        <Image src={exp} alt="" />
      </Parallax>
      <ButtonLink href="/blockchain">View More</ButtonLink>
      <div className="pt-36 md:pb-10 space-y-8 md:space-y-0 md:space-x-2 flex flex-col md:flex-row">
        <ProjectBox />
        <ProjectBox />
        <ProjectBox />
      </div>
      <div className="md:pb-36 space-y-8 md:space-y-0 md:space-x-2 flex flex-col md:flex-row">
        <ProjectBox />
        <ProjectBox />
        <ProjectBox />
      </div>
    </Section>
  );
}
