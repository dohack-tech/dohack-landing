import Image from "next/image";
import { ComponentProps, useRef, useState } from "react";
import videoIcon from "../public/videoIcon.svg";

interface Props extends ComponentProps<"div"> {
  className?: string;
  containerClassName?: string;
  children?: React.ReactNode;
  after?: React.ReactNode;
}

export default function WindowContainer({
  className = "",
  containerClassName = "",
  children,
  after,
  ...props
}: Props) {
  return (
    <div
      className={`flex flex-col border border-black ${className}`}
      {...props}
    >
      <div className="flex flex-row p-2 bg-black items-center justify-between">
        <div className="flex flex-row space-x-1">
          <div className="h-2 w-2 rounded-full border border-white "></div>
          <div className="h-2 w-2 rounded-full border border-white "></div>
          <div className="h-2 w-2 rounded-full border border-white "></div>
        </div>
        <Image src={videoIcon} alt="" />
      </div>
      <div className="flex flex-col flex-1 md:flex-row h-full">
        <div
          className={`m-auto w-full h-full p-2 border-box relative ${containerClassName}`}
        >
          {children}
        </div>
        {after}
      </div>
    </div>
  );
}
