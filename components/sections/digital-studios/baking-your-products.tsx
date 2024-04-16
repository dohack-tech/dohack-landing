import React from "react";
import Section from "../../section";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import * as Scroll from "react-scroll";

import SectionImage from "../../../public/digitalStudios/bakingProductsImage.png";
import Appear from "../../appear";

export default function BakingYourProducts() {
  const { t } = useTranslation("BakingYourProducts");

  interface CardData {
    imageSrc: string;
    title: string;
    content: string;
    iconBgColor: string;
    href: string;
  }

  function Card({ imageSrc, title, content, iconBgColor, href }: CardData) {
    return (
      <div className="flex flex-col items-start justify-between bg-white px-8 py-14 rounded-3xl xl:basis-1/3 z-10">
        <div className="flex flex-col">
          <div
            className="flex rounded-full p-6 mb-10 self-start"
            style={{ backgroundColor: iconBgColor }}
          >
            <Image
              src={imageSrc}
              height={41}
              width={41}
              alt={`${title}-icon`}
            />
          </div>
          <p className="font-firaSansCondensed font-extrabold text-4xl mb-4">
            {title}
          </p>
          <p className="font-inter text-lg">{content}</p>
        </div>
        <Scroll.Link to={href} spy={true} smooth={true} duration={800}>
          <div className="inline-block font-inter font-medium text-xs rounded-full px-6 py-3 bg-black cursor-pointer hover:bg-green-dark hover:scale-110 mt-6 transition-all duration-300">
            <p className="text-white p-2">{t("View more")}</p>
          </div>
        </Scroll.Link>
      </div>
    );
  }

  const cardsData: CardData[] = [
    {
      title: "Fintech",
      imageSrc: "/icons/icDollar.svg",
      content:
        "We cover knowledge from a broad vision of the fintech industry. From interchange networks, starting with the relationship of cardholders transacting with merchants, to the internal complexity of operations between issuers, acquirers and brand networks.",
      iconBgColor: "#1E4F1E",
      href: "fintech-studios",
    },
    {
      title: "Ecommerce",
      imageSrc: "/icons/icShoppingCart.svg",
      content:
        "We focus on the user experience from the moment they come into contact with the products, subsequent purchase and receipt of their order. We carry out integrations with Marketplaces, logistics solutions and payment acquirers.",
      iconBgColor: "#7A73FF",
      href: "ecommerce-studios",
    },
    {
      title: "Startups",
      imageSrc: "/icons/icRocket.svg",
      content:
        "We have strong experience and expertise that helps founders create exceptional, premium digital products. We understand the main problems of validating an MVP, scaling from the conception of a product idea to a Go-To-Market strategy.",
      iconBgColor: "#FE5E5E",
      href: "startup-studios",
    },
  ];

  return (
    <Section
      fullWidth
      className="pt-32 md:pt-36"
      containerClassName="items-center mx-4 md:mx-14 lg:mx-32"
    >
      <div className="flex flex-col w-full font-firaSansCondensed font-extrabold text-5xl lg:text-6xl xl:text-7xl mb-2 text-center">
        <p>{t("Backing Your")}</p>
        <p>{t("Digital Products With Knowledge")}</p>
        <p>{t("& Expertise In Specific Industries")}</p>
      </div>

      <div className="flex flex-col lg:flex-row space-y-5 lg:space-y-0 lg:space-x-5 2xl:space-x-12 justify-between mt-20">
        {cardsData.map((data, index) => (
          <Card {...data} key={index} />
        ))}
      </div>
      <Appear className="lg:mx-40 xl:mx-48 2xl:mx-64 lg:-mt-16 mt-10 z-0">
        <Image src={SectionImage} alt="" priority />
      </Appear>
    </Section>
  );
}
