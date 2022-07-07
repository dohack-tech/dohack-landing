import { ComponentProps } from "react";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";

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
      <div className={`${imageClassName} overflow-hidden`}>
        <Parallax translateY={["-100px", "100px"]} rotate={[-10, 10]}>
          <Image alt="" src={image} />
        </Parallax>
      </div>
      <div className={`${textClassName} p-7`}>
        <p className="font-highlight text-xl">{name}</p>
        <p>{description}</p>
      </div>
    </div>
  );
}
