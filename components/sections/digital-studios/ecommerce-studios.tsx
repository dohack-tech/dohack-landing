import React from "react";
import Image from "next/image";
import { Element } from "react-scroll";

import Section from "../../section";
import SectionImage from "../../../public/digitalStudios/ecommerceStudiosSectionImage.png";
import Appear from "../../appear";
import ButtonLink from "../../button-link";

const LIST_DATA = [
  {
    icon: "/icons/icShoppingCartGreen.svg",
    title: "Marketplace Integrations",
    content:
      "We carry out integrations with different marketplaces unifying the sales channels on a single platform and keeping the orders updated in the different channels.",
  },
  {
    icon: "/icons/icFileSync.svg",
    title: "Inventory Real-Time Updates",
    content:
      "We also manage the inventory so that they are updated in real time cross platform. Avoid the problem of being updating different inventories.",
  },
  {
    icon: "/icons/icSend.svg",
    title: "Shipping Solutions",
    content:
      "We have worked with different logistics solutions throughout Latam to provide users with the best price options and delivery speed.",
  },
];

const FLAGS = [
  "/flag-argentina.svg",
  "/flag-uruguay.svg",
  "/flag-brazil.svg",
  "/flag-colombia.svg",
  "/flag-mexico.svg",
];

export default function EcommerceStudios() {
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
        <div className="flex self-start items-center justify-center bg-gray_03 p-4 rounded-full mb-4 lg:mb-0 lg:mr-4">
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
    <Element name="ecommerce-studios">
      <Section
        fullWidth
        className="bg-gray_01"
        containerClassName="xl:flex-row h-full py-32 lg:py-52 2x:h-screen mx-4 md:mx-14 lg:mx-32"
      >
        <div className="flex flex-col justify-between w-full">
          <p className="font-firaSansCondensed font-extrabold text-4xl mb-4">
            Ecommerce Studios
          </p>
          <p className="font-inter text-lg mb-4">
            Focused on the user experience from the moment they come into
            contact with the products until they receive their order. Unifying
            sales channels on a single platform, allowing the conversion of
            sales traffic through integration with payment acquirers, logistics
            center management and shipping solution options with delivery speed
            in Mexico, Argentina, Colombia, Uruguay and Brazil.
          </p>
          <div className="flex space-x-2 mb-4 xl:mb-0">
            {FLAGS.map((item, index) => (
              <Appear key={`flag-${index}`}>
                <Image src={item} alt="" width={40} height={40} />
              </Appear>
            ))}
          </div>
          <div className="xl:hidden">
            <Image
              src={SectionImage}
              alt="ecommerceStudiosImage"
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
            className="bg-black transition-all text-white hover:bg-green-dohack hover:text-black duration-200 self-start"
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
