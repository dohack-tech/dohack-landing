import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function CompaniesCard({
  content,
  containerClassname = "",
}: {
  content: string;
  containerClassname?: string;
}) {
  const { t } = useTranslation("companiesCard");
  return (
    <div
      className={`flex flex-col items-start h-[460px] lg:h-[580px] 2xl:h-[600px] mx-4 lg:mx-2 p-8 md:p-14 rounded-3xl ${containerClassname}`}
    >
      <div className="inline-grid p-6 rounded-full">
        {/* <Image src={logo} width={32} height={30} alt="" /> */}
      </div>
      <div className="flex flex-col flex-1 mt-6 items-start justify-start">
        <div className="flex flex-1 items-center">
          <p className="mt-1 text-xl xl:text-2xl 2xl:text-2xl">{content}</p>
        </div>
      </div>
    </div>
  );
}
