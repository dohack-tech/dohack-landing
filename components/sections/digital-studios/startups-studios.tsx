import React from "react";
import Image from "next/image";

import Section from "../../section";
import SectionImage from "../../../public/digitalStudios/startupStudioSectionImage.png";
import Appear from "../../appear";
import ButtonLink from "../../button-link";
import { Element } from "react-scroll";

const LIST_DATA = [
  {
    icon: "/icons/icSetting.svg",
    title: "Validating MVP",
    content:
      "We have helped different founders to have an MVP based on validating the needs of a market from its conception, complementing their ideas with our knowledge in digital products validation.",
  },
  {
    icon: "/icons/icLike.svg",
    title: "Technical Partner",
    content:
      "Complementing founders as your partner with specialization in technology so that you have someone you trust in your decisions and solve your doubts throughout the entire project.",
  },
  {
    icon: "/icons/icSmileGreen.svg",
    title: "Team Management & Roadmap",
    content:
      "Together we manage roadmaps based on a go-to-market strategy that meets the needs and objectives set by you, and achieve the expected production and launch times.",
  },
];

export default function StartupStudios() {
  function ListItem({
    title,
    content,
    icon,
  }: {
    title: string;
    content: string;
    icon: string;
  }) {
    return (
      <Appear className="flex flex-col lg:flex-row mb-8">
        <div className="flex self-start items-center justify-center bg-green-darker p-4 rounded-full mb-4 lg:mb-0 lg:mr-4">
          <Image src={icon} width={41} height={41} alt="" />
        </div>
        <div>
          <p className="font-firaSansCondensed font-extrabold text-2xl mb-4 lg:mb-0">
            {title}
          </p>
          <p className="font-inter text-sm">{content}</p>
        </div>
      </Appear>
    );
  }

  return (
    <Element name="startup-studios">
      <Section
        fullWidth
        className="bg-green-dark"
        containerClassName="xl:flex-row h-full text-white py-32 lg:py-52 2x:h-screen mx-4 md:mx-14 lg:mx-32"
      >
        <div className="flex flex-col justify-between w-full">
          <p className="font-firaSansCondensed font-extrabold text-4xl mb-4">
            Startups Studios
          </p>
          <p className="font-inter text-sm xl:text-lg mb-4">
            {
              "Are you looking for a reliable partner to help you bring your startup idea to life? With strong experience and knowledge helping founders create outstanding, top-rated digital products, we'd be happy to accompany you on your journey. Scaling from the conception of a product idea to a Go-To-Market strategy."
            }
          </p>
          <div className="xl:hidden">
            <Image
              src={SectionImage}
              alt="fintechStudioImage"
              style={{ borderRadius: 30 }}
            />
          </div>

          <div className="mt-4">
            {LIST_DATA.map((item, index) => (
              <ListItem {...item} key={`fintech-studio-list-item-${index}`} />
            ))}
          </div>
          <ButtonLink
            href="/projects"
            className="bg-black transition-all hover:bg-green-dohack hover:text-black duration-200 self-start"
          >
            <p className="px-2 py-1">View Projects</p>
          </ButtonLink>
        </div>
        <div className="hidden xl:block xl:ml-32">
          <Image
            src={SectionImage}
            alt="fintechStudioImage"
            width={810}
            height={910}
            style={{ borderRadius: 30 }}
          />
        </div>
      </Section>
    </Element>
  );
}
