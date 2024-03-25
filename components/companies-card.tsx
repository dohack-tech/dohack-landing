import React from "react";
import Image from "next/image";
import { CompaniesData, companies } from "../constants/data";

export default function CompaniesCard({
  content,
  containerClassname = "",
  ...company
}: {
  content: string;
  containerClassname?: string;
} & CompaniesData) {
  return (
    <div
      className={`flex flex-row h-[650px] lg:h-[380px] mx-4 lg:mx-2 p-8 md:py-12 md:px-12 rounded-[44px] text-white font-inter lg:mb-20 ${containerClassname}`}
      style={{
        backgroundColor: company.backgroundColor,
      }}
    >
      <div className="flex flex-col flex-1 lg:!overflow-visible">
        <div className="hidden lg:flex flex-row space-x-6 items-center">
          {companies.map((comp) => (
            <div key={comp.name}>
              <Image
                style={{
                  opacity: comp.name === company.name ? 1 : 0.5,
                }}
                src={comp.name === company.name ? comp.logoActive : comp.logo}
                width={comp.width * 0.8}
                height={comp.height * 0.8}
                alt={comp.name}
                priority
              />
            </div>
          ))}
        </div>
        <div className="visible lg:hidden">
          <Image
            src={company.logoActive}
            width={company.width * 0.8}
            height={company.height * 0.8}
            alt={company.name}
            priority
          />
        </div>
        <div className="flex flex-1 flex-row">
          <div className="flex flex-1 flex-col justify-between">
            <p className="mt-1 mb-4 text-base md:text-lg pt-5 md:pt-8 max-w-3xl pr-2 font-light">
              {company.quote}
            </p>
            <div className="flex flex-row gap-x-1">
              <div className="flex flex-2 flex-col items-start md:flex-row md:items-center">
                <div
                  className="rounded-full overflow-hidden flex items-center justify-center w-[76px] h-[76px] mr-6"
                  style={{
                    backgroundColor: company.imageBackgroundColor,
                  }}
                >
                  <Image
                    src={company.authorAvatar}
                    width={76}
                    height={76}
                    alt={company.authorName}
                  />
                </div>
                <div className="flex flex-col max-w-[100px] md:max-w-none">
                  <p className="mt-1 font-inter font-semibold text-xs md:text-base whitespace-break-spaces">
                    {company.authorName}
                  </p>
                  <p className="font-inter text-xs md:text-base whitespace-break-spaces">
                    {company.authorRole}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 md:hidden">
                <Image
                  quality={100}
                  src={company.appImage}
                  width={300}
                  height={550}
                  objectFit="contain"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <Image
          src={company.appImage}
          quality={100}
          width={260}
          height={550}
          objectFit="contain"
          alt=""
        />
      </div>
    </div>
  );
}
