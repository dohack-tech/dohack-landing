import Image from "next/image";
import { Children, ComponentProps } from "react";
import videoIcon from "../public/videoIcon.png";

export default function VideoWindow({
  className = "",
  preview,
}: {
  className?: string;
  preview?: ComponentProps<typeof Image>["src"];
}) {
  return (
    <div className={`border border-white ${className}`}>
      <div className="flex flex-row p-2 bg-white items-center justify-between">
        <div className="flex flex-row space-x-1">
          <div className="h-2 w-2 rounded-full border border-black "></div>
          <div className="h-2 w-2 rounded-full border border-black "></div>
          <div className="h-2 w-2 rounded-full border border-black "></div>
        </div>
        <Image src={videoIcon} alt="" />
      </div>
      <div className="w-full h-full p-2">
        <Image objectFit="fill" layout="responsive" src={preview} alt="" />
      </div>
    </div>
  );
}
