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
    <WindowContainer
      className="mr-5"
      containerClassName="p-8 flex flex-col space-y-6"
    >
      <p className="flex-1 min-w-[200px] md:text-sm lg:text-base md:min-w-[400px]">{`"${message}"`}</p>
      <div className="flex flex-col md:flex-row space-y-5 space-x-4 items-center">
        <Image width={90} height={90} alt="" src={photo} />
        <div className="flex flex-col justify-center">
          <p className="font-highlight md:text-xl w-40">{name}</p>
          <p className="text-[#A0A0A0] md:text-lg lg:text-xl">{role}</p>
        </div>
      </div>
    </WindowContainer>
  );
}
