import React from "react";
import Image, { ImageProps } from "next/image";

interface Props {
  linkHref: string;
  imageSrc: string | ImageProps["src"];
  imageAlt: string;
}

export default function SocialMediaButton({
  linkHref,
  imageAlt,
  imageSrc,
}: Props) {
  return (
    <a
      href={linkHref}
      target="_blank"
      rel="noreferrer"
      className="flex p-1 rounded-full bg-white"
    >
      <Image src={imageSrc} alt={imageAlt} width={34} height={34} />
    </a>
  );
}
