import Image from "next/image";
import { ComponentProps } from "react";
import { Parallax } from "react-scroll-parallax";

// Ajustar parallax, probar con una imagen más
export default function GlitchedImage({
  src,
}: Pick<ComponentProps<typeof Image>, "src">) {
  return (
    <div className="relative opacity-50 mix-blend-hard-light overflow-hidden">
      <Parallax translateX={[5, -5]} translateY={[-8, 8]} rotateY={[-5, 5]}>
        <Image
          objectFit="cover"
          alt=""
          className="opacity-70 saturate-0 animate-flicker-a"
          src={src}
        />
      </Parallax>
      <div className="absolute -top-1 -left-10">
        <Parallax translateX={[-5, 5]} translateY={[-8, 8]} rotateY={[5, -5]}>
          <Image
            objectFit="cover"
            alt=""
            className="mix-blend-soft-light saturate-0 animate-flicker-b"
            src={src}
          />
        </Parallax>
      </div>
    </div>
  );
}
