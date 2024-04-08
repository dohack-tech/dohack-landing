import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import Appear from "../../appear";

interface StackData {
  title: string;
  content: string;
  icons: string[];
}

export interface TechStackData {
  backendStack?: StackData | false;
  frontendStack?: StackData | false;
  infraestructureStack?: StackData | false;
}

export default function TechStack({
  backendStack = false,
  frontendStack = false,
  infraestructureStack = false,
}: TechStackData) {
  const { t } = useTranslation();

  function Stack({ title, content, icons }: StackData) {
    return (
      <div className="flex flex-col items-start mt-20 basis-1/3">
        <div className="flex">
          {icons.map((icon, index) => (
            <Appear
              key={`tech-stack-logo-${index}`}
              className={`${index > 0 && "-ml-6"}`}
            >
              <Image
                src={icon}
                width={100}
                height={100}
                alt=""
                key={`tech-icon-${index}`}
              />
            </Appear>
          ))}
        </div>
        <p className="font-firaSansCondensed text-2xl font-extrabold mt-4">
          {title}
        </p>
        <p className="font-inter text-lg mt-4">{content}</p>
      </div>
    );
  }

  return (
    <div className="py-44 px-4 md:px-14 lg:px-32">
      <p className="font-firaSansCondensed font-extrabold text-4xl">
        {t("Tech Stack Use For This Project")}
      </p>

      <div className="flex flex-col lg:flex-row lg:justify-between lg:space-x-2  xl:space-x-14 mt-4">
        {backendStack && <Stack {...backendStack} />}
        {frontendStack && <Stack {...frontendStack} />}
        {infraestructureStack && <Stack {...infraestructureStack} />}
      </div>
    </div>
  );
}
