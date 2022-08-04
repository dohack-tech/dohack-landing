import Image from "next/image";
import { ComponentProps } from "react";
import WindowContainer from "./window-container";

export default function CrewComment({
  message,
  photo,
  name,
  role,
}: {
  message: string;
  photo: ComponentProps<typeof Image>["src"];
  name: string;
  role: string;
}) {
  return (
    <WindowContainer className="mr-5" containerClassName="p-6">
      <p className="md:text-sm lg:text-base">{message}</p>
      <div className="flex flex-col lg:flex-row lg:space-x-4 items-center">
        <div className="my-6 lg:mb-0">
          <Image width={90} height={90} className="" alt="" src={photo} />
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-highlight md:text-xl w-40">{name}</p>
          <p className="text-[#A0A0A0] md:text-lg lg:text-xl">{role}</p>
        </div>
      </div>
    </WindowContainer>
  );
}
