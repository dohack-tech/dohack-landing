import React from "react";
import Section from "../../section";
import { useTranslation } from "react-i18next";
import Image from "next/image";

interface SpecializationsDataType {
  title: string;
  contentFirstLine: string;
  contentSecondLine: string;
  image: string;
}

const specializationsData: SpecializationsDataType[] = [
  {
    title: "Fintech",
    contentFirstLine: "Specializing in payment processing,",
    contentSecondLine: "integrations, and virtual wallets.",
    image: "/specializationsImages/specializations-fintech.png",
  },
  {
    title: "Ecommerce",
    contentFirstLine: "Logistics, M-Commerce, platform",
    contentSecondLine: "development, and marketplace integrations.",
    image: "/specializationsImages/specializations-ecommerce.png",
  },
  {
    title: "Lendtech",
    contentFirstLine: "We design the loan experience and",
    contentSecondLine: "payment delivery tailored to your business.",
    image: "/specializationsImages/specializations-lendtech.png",
  },
  {
    title: "Digitalization",
    contentFirstLine: "We support clients in achieving digital",
    contentSecondLine: "transformation for their businesses.",
    image: "/specializationsImages/specializations-digitalization.png",
  },
];

export default function SpecializationSection() {
  const { t } = useTranslation("specializations-section");

  function SpecializationCard({ data }: { data: SpecializationsDataType }) {
    return (
      <div className="flex-col mx-2 w-full">
        <Image
          src={data.image}
          width={240}
          height={230}
          quality={100}
          alt={`${data.title}-image`}
          style={{
            borderRadius: 35,
          }}
        />
        <p className="font-firaSansCondensed text-2xl md:text-xl font-extrabold mt-4 mb-1">
          {data.title}
        </p>
        <p className="font-inter font-light text-xl md:text-sm">
          {data.contentFirstLine}
        </p>
        <p className="font-inter font-light text-xl md:text-sm">
          {data.contentSecondLine}
        </p>
      </div>
    );
  }

  return (
    <Section className="flex bg-pink h-screen w-screen py-36 md:py-24 px-10 md:px-0">
      <div className="flex flex-1 flex-col justify-center items-center">
        <h4 className="font-firaSansCondensed font-bold text-4xl md:text-6xl mb-12 uppercase">
          {t("Specializations")}
        </h4>
        <div className="flex flex-1 flex-col md:grid md:grid-cols-4 md:w-full justify-center">
          {specializationsData.map((item, index) => (
            <SpecializationCard
              data={item}
              key={`specialization-card-${index}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
