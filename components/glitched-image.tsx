import Image from "next/image";
import { ComponentProps } from "react";
import { Parallax } from "react-scroll-parallax";

// Ajustar parallax, probar con una imagen más
export default function GlitchedImage({
  src,
  thirdImage,
}: {
  src: ComponentProps<typeof Image>["src"];
  thirdImage?: boolean;
}) {
  return (
    <div className="relative opacity-50 mix-blend-hard-light overflow-hidden">
      <Parallax rotateY={[-4, 4]} translateX={["-20px", "80px"]}>
        <Image
          objectFit="cover"
          alt=""
          className="opacity-90 scale-110 saturate-0 animate-flicker-a"
          src={src}
        />
      </Parallax>
      <div className="absolute -top-16 -left-24">
        <Image
          objectFit="cover"
          alt=""
          className="mix-blend-soft-light saturate-0 animate-flicker-b"
          src={src}
        />
      </div>
      {thirdImage && (
        <div className="absolute -top-1 -left-10">
          <Image
            objectFit="cover"
            alt=""
            className="mix-blend-soft-light saturate-0 animate-flicker-b-off"
            src={src}
          />
        </div>
      )}
    </div>
  );
}
