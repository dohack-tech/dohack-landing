import Image from "next/image";
import Section from "../section";
import clientSkydropx from "../../public/clientSkydropx.png";
import clientBID from "../../public/clientBID.png";
import clientIncrease from "../../public/clientIncrease.png";
import clientATM from "../../public/clientATM.png";
import clientSUBE from "../../public/clientSUBE.png";

const ITEMS = [
  {
    src: clientSkydropx,
    alt: "Skydropx",
  },
  {
    src: clientBID,
    alt: "BID",
  },
  {
    src: clientIncrease,
    alt: "Increase",
  },
  {
    src: clientATM,
    alt: "ATM",
  },
  {
    src: clientSUBE,
    alt: "SUBE",
  },
];

export default function HelpingSection() {
  return (
    <Section>
      <h2 className="font-highlight">
        <p className="text-7xl">We enjoy</p>
        <p className="text-highlight text-8xl -mt-7">Helping</p>
        <p className="text-6xl max-w-sm">startups and industry leaders</p>
      </h2>
      <p>to build products that are simple,</p>
      <p>beautiful, and easy to use.</p>
      <div className="logo-slider">
        <div className="logo-slider-container">
          {ITEMS.map((item) => (
            <Image
              key={item.alt}
              className="logo-slider-img px-20"
              width={200}
              objectFit="contain"
              src={item.src}
              alt={item.alt}
            />
          ))}
        </div>
        <div className="logo-slider-container">
          {ITEMS.map((item) => (
            <Image
              key={item.alt}
              className="logo-slider-img px-20"
              width={200}
              objectFit="contain"
              src={item.src}
              alt={item.alt}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
