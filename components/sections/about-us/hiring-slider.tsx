import React from "react";
import Image from "next/image";
import Slider from "../../slider";

const SLIDER_DATA = [
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
  { src: "/hiring-red.svg", width: 250, height: 44 },
];

export default function HiringSlider() {
  function SliderItem({
    src,
    width,
    height,
  }: {
    src: string;
    width: number;
    height: number;
  }) {
    return (
      <div>
        <Image alt={""} src={src} width={width} height={height} />
      </div>
    );
  }

  return (
    <Slider className="pb-10 md:pb-12" hideFade>
      {SLIDER_DATA.map((props, index) => (
        <SliderItem {...props} key={index} />
      ))}
    </Slider>
  );
}
