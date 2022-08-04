import Image from "next/image";
import { ComponentProps } from "react";
import Appear from "./appear";

export default function GlitchedImage({
  src,
  containerClassName = "",
  imageAClassName = "",
  imageBClassName = "",
}: {
  src: ComponentProps<typeof Image>["src"];
  containerClassName?: string;
  imageAClassName?: string;
  imageBClassName?: string;
}) {
  return (
    <Appear
      margin="-40%"
      className={`relative opacity-50 mix-blend-hard-light overflow-hidden ${containerClassName}`}
    >
      <Image
        objectFit="cover"
        alt=""
        className={`opacity-90 scale-110 saturate-0 animate-flicker-a ${imageAClassName}`}
        src={src}
        placeholder="blur"
      />
      <div className={`absolute -top-16 left-[-4.5rem]`}>
        <Image
          objectFit="cover"
          alt=""
          className={`mix-blend-soft-light saturate-0 animate-flicker-b ${imageBClassName}`}
          src={src}
          placeholder="blur"
        />
      </div>
    </Appear>
  );
}
