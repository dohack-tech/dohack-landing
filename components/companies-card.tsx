import React from "react";
import Image from "next/image";
import { CompaniesData } from "../constants/data";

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
      className={`flex flex-row h-[460px] lg:h-[512px] mx-4 lg:mx-2 p-8 md:p-14 rounded-[44px] text-white ${containerClassname}`}
      style={{
        backgroundColor: company.backgroundColor,
      }}
    >
      <div className="flex flex-col flex-1 md:!overflow-visible">
        <Image src={company.logo} width={150} height={100} alt="" />
        <div className="flex flex-row">
          <div className="flex flex-col">
            <p className="mt-1 text-xl xl:text-2xl 2xl:text-2xl">
              {company.name}
            </p>
            <p className="mt-1 text-xl xl:text-2xl 2xl:text-2xl">
              {company.quote}
            </p>
            <div className="flex flex-row">
              <div
                className="rounded-full overflow-hidden flex items-center justify-center w-[76px] h-[76px]"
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
              <div className="flex flex-col">
                <p className="mt-1 text-xl xl:text-2xl 2xl:text-2xl">
                  {company.authorName}
                </p>
                <p className="mt-1 text-xl xl:text-2xl 2xl:text-2xl">
                  {company.authorRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Image
          src={company.appImage}
          width={300}
          height={600}
          objectFit="contain"
          alt=""
        />
      </div>
    </div>
  );
}
