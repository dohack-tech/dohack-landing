import React from "react";
import Image from "next/image";

import Section from "../../section";
import SectionImage from "../../../public/digitalStudios/fintechStudioSectionImage.png";
import Appear from "../../appear";
import ButtonLink from "../../button-link";
import { Element } from "react-scroll";

const LIST_DATA = [
  {
    icon: "/icons/icInterchangNetworks.svg",
    title: "Interchange Networks",
    content:
      "Starting with the relationship between cardholders transacted with merchants, to the internal complexity of operations between issuers, acquirers and brand networks.",
  },
  {
    icon: "/icons/icDollarGreen.svg",
    title: "Payments Processing",
    content:
      "Convert sales through your platform. Receive payments anywhere in the USA and Latam by integrating your product with the main payment acquisition providers such as Stripe, MercadoPago, DLocal and Decidir.",
  },
  {
    icon: "/icons/icApartment.svg",
    title: "Blockchain Developments",
    content:
      "Automate your processes, transactions and agreements while improving security and reducing costs with diferrent blockhain developments and coins integrations. ",
  },
];

export default function FintechStudios() {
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
    <Element name="fintech-studios">
      <Section
        fullWidth
        className="bg-green-dark"
        containerClassName="xl:flex-row h-full text-white py-32 lg:py-52 2x:h-screen mx-4 md:mx-14 lg:mx-32"
      >
        <div className="flex flex-col justify-between w-full">
          <p className="font-firaSansCondensed font-extrabold text-4xl mb-4">
            Fintech studios
          </p>
          <p className="font-inter text-sm xl:text-lg mb-4">
            We cover knowledge from a broad vision of the fintech industry. From
            interchange networks, to the internal complexity of operations
            between issuers, acquirers and brand networks.
          </p>
          <div className="xl:hidden">
            <Image src={SectionImage} alt="fintechStudioImage" />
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
          />
        </div>
      </Section>
    </Element>
  );
}
