import { ComponentProps } from "react";
import Image from "next/image";

export default function PortfolioItem({
  name,
  description,
  imageClassName,
  textClassName,
  image,
}: {
  name: string;
  description: string;
  imageClassName: string;
  textClassName: string;
  image: ComponentProps<typeof Image>["src"];
}) {
  return (
    <div>
      <div className={imageClassName}>
        <Image alt="" src={image} />
      </div>
      <div className={`${textClassName} p-7`}>
        <p className="font-highlight text-xl">{name}</p>
        <p>{description}</p>
      </div>
    </div>
  );
}
