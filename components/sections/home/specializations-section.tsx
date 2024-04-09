import React from "react";
import { useTranslation } from "react-i18next";
import Image, { StaticImageData } from "next/image";

import specializationsfintech from "../../../public/specializationsImages/specializations-fintech.png";
import specializationsecommerce from "../../../public/specializationsImages/specializations-ecommerce.png";
import specializationslendtech from "../../../public/specializationsImages/specializations-lendtech.png";
import specializationsdigitalization from "../../../public/specializationsImages/specializations-digitalization.png";
import Section from "../../section";
import Appear from "../../appear";

interface SpecializationsDataType {
  title: string;
  content: string;
  image: StaticImageData;
}

const specializationsData: SpecializationsDataType[] = [
  {
    title: "Fintech",
    content:
      "Specializing in payment processing, integrations, and virtual wallets.",
    image: specializationsfintech,
  },
  {
    title: "Ecommerce",
    content:
      "Logistics, M-Commerce, platform development, and marketplace integrations.",
    image: specializationsecommerce,
  },
  {
    title: "Lendtech",
    content:
      "We design the loan experience and payment delivery tailored to your business.",
    image: specializationslendtech,
  },
  {
    title: "Digitalization",
    content:
      "We support clients in achieving digital transformation for their businesses.",
    image: specializationsdigitalization,
  },
];

export default function SpecializationSection() {
  const { t } = useTranslation("specializations-section");

  function SpecializationCard({ data }: { data: SpecializationsDataType }) {
    return (
      <Appear className="flex flex-col">
        <div className="flex justify-start">
          <Image
            src={data.image}
            alt=""
            style={{
              borderRadius: 35,
              objectFit: "cover",
            }}
          />
        </div>
        <p className="font-firaSansCondensed text-2xl md:text-xl font-extrabold mt-4 mb-1">
          {data.title}
        </p>
        <p className="font-inter font-light text-lg md:text-sm max-w-xs">
          {data.content}
        </p>
      </Appear>
    );
  }

  return (
    <Section
      fullWidth
      className="bg-pink py-36 md:py-44 lg:py-56 xl:py-64"
      containerClassName="flex mx-4 md:mx-14 lg:mx-32"
    >
      <div className="flex flex-col justify-center items-center w-full">
        <h4 className="font-firaSansCondensed font-bold text-4xl md:text-6xl mb-12 md:uppercase">
          {t("Specializations")}
        </h4>
      </div>
      <div className="flex flex-col m-auto items-center justify-between md:flex-row md:items-start md:w-full gap-4">
        {specializationsData.map((data, index) => (
          <SpecializationCard key={`specialization-${index}`} data={data} />
        ))}
      </div>
    </Section>
  );
}
