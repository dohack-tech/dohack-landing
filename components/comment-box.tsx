import Image from "next/image";
import { ComponentProps } from "react";
import WindowContainer from "./window-container";

export default function CommentBox({
  message,
  photo,
  alt = "",
  logo,
  logoAlt = "",
  name,
  subtitle,
}: {
  message: string;
  photo?: ComponentProps<typeof Image>["src"];
  alt?: string;
  logo?: ComponentProps<typeof Image>["src"];
  logoAlt?: string;
  name: string;
  subtitle?: string;
}) {
  return (
    <WindowContainer
      className="mr-5"
      containerClassName="w-[80vw] sm:w-[32vw] p-[20px] flex flex-col space-y-6"
    >
      <p className="flex-1 min-w-[200px] md:text-sm lg:text-base md:min-w-[350px] font-inter">{`"${message}"`}</p>
      <div className="flex flex-col flex-1 md:flex-row md:space-x-4 items-center justify-end md:justify-start">
        {photo && <Image alt={alt} width={90} height={90} src={photo} />}
        <div className="flex flex-col justify-center text-center md:text-start">
          <p className="font-firaSansCondensed font-semibold md:text-2xl w-40 md:whitespace-pre-line">
            {name}
          </p>
          {subtitle && (
            <p className="text-[#A0A0A0] md:text-lg lg:text-xl font-inter">
              {subtitle}
            </p>
          )}
        </div>
        {logo && <Image alt={logoAlt} width={90} height={90} src={logo} />}
      </div>
    </WindowContainer>
  );
}
