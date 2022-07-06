import Image from "next/image";
import { ComponentProps } from "react";

export default function GlitchedImage({
  src,
}: Pick<ComponentProps<typeof Image>, "src">) {
  return (
    <div className="relative opacity-50 mix-blend-hard-light">
      <Image
        objectFit="cover"
        alt=""
        className="opacity-70 saturate-0"
        src={src}
      />
      <div className="absolute -top-1 -left-10">
        <Image
          objectFit="cover"
          alt=""
          className="mix-blend-soft-light saturate-0"
          src={src}
        />
      </div>
    </div>
  );
}
