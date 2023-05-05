import { useTranslation } from "react-i18next";
import { useParallax } from "react-scroll-parallax";
import Image from "next/image";

import Section from "../../section";
import apolloStatueHeadClose from "../../../public/apolloStatueHeadClose.png";
import dohackStickerGreen from "../../../public/dohackStickerGreen.png";
import Slider from "../../slider";
import CommentBox from "../../comment-box";

const ITEMS = [
  {
    src: "/clientCCoins.svg",
    alt: "ccoins",
    width: 183,
    height: 58,
  },
  {
    src: "/clientSkydropx.svg",
    alt: "Skydropx",
    width: 230,
    height: 46,
  },
  {
    src: "/clientIncrease.svg",
    alt: "Increase",
    width: 197,
    height: 45,
  },
  {
    src: "/clientATM.svg",
    alt: "ATM",
    width: 107,
    height: 39,
  },
  {
    src: "/clientSUBE.svg",
    alt: "SUBE",
    width: 100,
    height: 40,
  },
  {
    src: "/clientMercadoPago.svg",
    alt: "MercadoPago",
    width: 170,
    height: 44,
  },
];

const CLIENT_COMENTS = [
  {
    logo: "/clientIncrease.svg",
    alt: "Increase",
    name: "Sebastian Cadenas",
    message:
      "La dinámica de trabajo con el equipo de DoHack y su conocimiento sobre producto y tecnología brindaron la agilidad que necesitábamos. Otros dos puntos a resaltar son la facilidad con que entendieron nuestro negocio y su capacidad de planificar las tareas para cumplir con los tiempos de entrega comprometidos.",
  },
  {
    logo: "/clientPZO.svg",
    alt: "PZO",
    name: "Jose Gonzalez",
    message:
      "Haber elegido a Do Hack para el desarrollo de proyecto fue la mejor decision para nuestra empresa. En cada etapa, el equipo mostró creatividad, conocimiento y soporte para cumplir con los objetivos planteados. Ha sido una experiencia positiva y que continuaré confiando en Do Hack para mis futuros emprendimientos.",
  },
  {
    logo: "/clientPZO.svg",
    alt: "PZO",
    name: "Pedro Cabrera",
    message:
      "El equipo de dohack siempre estuvo atento a nuestras preocupaciones y trabajaron en desarrollar nuestro producto lo mas efectivo posible. Es bueno siempre escuchar sus propuestas e ideas para mejorar los productos con el conocimientos que ellos traen.",
  },
];

export default function HelpingSection() {
  const { t } = useTranslation("helpingSection");
  const parallaxFirst = useParallax({
    translateY: [-8, 25],
  });
  const parallaxSecond = useParallax({
    translateY: [8, -10],
  });

  return (
    <Section
      id="about"
      //className="py-20 md:py-28 md:pt-96"
      after={
        <Slider containerClassName="min-w-fit">
          {CLIENT_COMENTS.map(({ logo, name, alt, message }) => (
            <CommentBox
              key={name}
              logo={logo}
              name={name}
              alt={alt}
              message={message}
            />
          ))}
        </Slider>
      }
    >
      <h2 className="font-highlight">
        <span ref={parallaxFirst.ref} className="block text-[9vw] md:text-7xl">
          {t("We enjoy")}
        </span>
        <span ref={parallaxSecond.ref} className="block">
          <span className="block text-highlight text-[10vw] md:text-8xl">
            {t("Empowering")}
          </span>
          <div className="flex row relative -z-10 -mt-2">
            <span className="block text-[9vw] md:text-[55px] leading-none max-w-sm">
              {t("startups and industry leaders")}
            </span>
            <div className="relative">
              <Image
                className="rounded-3xl"
                alt=""
                src={apolloStatueHeadClose}
              />
              <div className="absolute -right-10 top-20">
                <Image alt="" src={dohackStickerGreen} />
              </div>
            </div>
          </div>
        </span>
      </h2>
      <p>
        {t(
          "to build digital products that are simple, beautiful, and easy to use."
        )}
      </p>
    </Section>
  );
}
