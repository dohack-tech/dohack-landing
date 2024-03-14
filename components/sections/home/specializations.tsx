import React from "react";
import Section from "../../section";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import useMediaQuery from "../../useMediaQuery";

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
  const isSM = useMediaQuery("(max-width: 768px)");

  function SpecializationCard({ data }: { data: SpecializationsDataType }) {
    return (
      <div className="flex-col mb-8 md:mx-4">
        <div className="flex md:flex-none justify-center md:justify-start">
          <Image
            src={data.image}
            width={isSM ? 310 : 240}
            height={isSM ? 300 : 230}
            quality={100}
            alt={`${data.title}-image`}
            style={{
              borderRadius: 35,
              objectFit: "cover",
            }}
          />
        </div>
        <p className="font-firaSansCondensed text-2xl md:text-xl font-extrabold mt-4 mb-1">
          {data.title}
        </p>
        <p className="font-inter font-light text-lg md:text-sm">
          {data.contentFirstLine}
        </p>
        <p className="font-inter font-light text-lg md:text-sm">
          {data.contentSecondLine}
        </p>
      </div>
    );
  }

  return (
    <Section
      fullWidth
      className="flex bg-pink py-36 md:py-44 lg:py-56 xl:py-64 px-8 "
    >
      <div className="flex flex-1 flex-col justify-center items-center">
        <h4 className="font-firaSansCondensed font-bold text-4xl md:text-6xl mb-12 md:uppercase">
          {t("Specializations")}
        </h4>
        <div className="flex flex-1 flex-col md:grid md:grid-cols-2 xl:grid-cols-4">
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
