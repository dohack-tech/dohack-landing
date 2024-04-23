import React from "react";
import Image, { StaticImageData } from "next/image";

import team1 from "../../../public/team-1.png";
import team2 from "../../../public/team-2.png";
import team3 from "../../../public/team-3.png";
import teamBg1 from "../../../public/team-bg-1.png";
import teamBg2 from "../../../public/team-bg-2.png";
import teamBg3 from "../../../public/team-bg-3.png";
import teamBg4 from "../../../public/team-bg-4.png";
import teamBg5 from "../../../public/team-bg-5.png";
import Section from "../../section";
import { useTranslation } from "react-i18next";

export default function Collage() {
  const { t } = useTranslation();

  function ImageContainer({
    containerClassName,
    src,
    alt,
  }: {
    src: StaticImageData;
    containerClassName?: string;
    alt?: string;
  }) {
    return (
      <div className={`relative flex flex-1 m-2 ${containerClassName}`}>
        <Image
          src={src}
          alt={alt}
          sizes="100vw"
          style={{ width: "100%", height: "auto", objectFit: "contain" }}
          layout="fill"
        />
      </div>
    );
  }

  return (
    <Section className="font-[600] font-firaSansCondensed relative z-10">
      <div className="flex flex-row lg:max-w-none w-full md:px-20 lg:px-40 xl:px-0">
        <div className="flex flex-1 w-full flex-col">
          <div className="flex flex-row">
            <div className="mr-4 text-center">
              <p className="text-5xl md:text-7xl">{t("We are")}</p>
              <p className="text-4xl md:text-5xl">{t("convinced")}</p>
            </div>
            <ImageContainer src={team1} />
          </div>

          <div className="flex flex-row">
            <ImageContainer src={team2} />
            <div className="flex flex-col lg:mx-4 text-center">
              <p className="text-[100px] md:text-[130px] leading-none">
                {t("that")}
              </p>
              <p className="text-[70px] md:text-[100px] leading-none">
                {t("there")}
              </p>
              <p className="text-[54px] md:text-[84px] leading-none">
                {t("are no")}
              </p>
            </div>
          </div>

          <div className="flex flex-row">
            <div className="flex flex-col mr-6 lg:mr-10">
              <p className="text-5xl md:text-6xl text-green-dohack">
                {t("results")}
              </p>
              <p className="text-5xl md:text-6xl">{t("without")}</p>
            </div>
            <ImageContainer src={team3} />
          </div>

          <div className="flex flex-row -mt-3">
            <p className="text-[83px] md:text-[105px] leading-none text-green-dohack">
              {t("passion")}
            </p>
            <div className="hidden md:flex flex-1 py-3">
              <ImageContainer src={teamBg5} />
            </div>
          </div>
        </div>

        <div className="hidden xl:flex flex-1 flex-col pb-3">
          <div className="flex h-[30%]">
            <ImageContainer src={teamBg2} />
            <div className="flex w-[78%]">
              <ImageContainer src={teamBg1} alt="teamBg1" />
            </div>
          </div>
          <div className="flex flex-1 h-full">
            <div className="flex w-[40%]">
              <ImageContainer src={teamBg2} />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex h-[30%]">
                <ImageContainer src={teamBg3} alt="" />
              </div>
              <ImageContainer src={teamBg4} alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* <div className="flex flex-row items-center space-x-5">
        <div className="flex flex-col basis-1/2">
          <div className="flex flex-row">
            <div>
              <p className="text-7xl">{t("We are")}</p>
              <p className="text-6xl">{t("convinced")}</p>
            </div>
            <ImageContainer src={team1} />
          </div>

          <div className="flex flex-row">
            <ImageContainer src={team2} />
            <div className="flex flex-col">
              <p className="text-[140px] leading-none">{t("that")}</p>
              <p className="text-[110px] leading-none">{t("there")}</p>
              <p className="text-[94px] leading-none">{t("are no")}</p>
            </div>
          </div>

          <div className="flex flex-row">
            <div className="flex flex-col mr-10">
              <p className="text-7xl text-green-dohack">{t("results")}</p>
              <p className="text-7xl">{t("without")}</p>
            </div>
            <ImageContainer src={team3} />
          </div>

          <div className="flex flex-row">
            <p className="text-[110px] leading-none text-green-dohack">
              {t("passion")}
            </p>
            <ImageContainer src={teamBg5} />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-row">
            <ImageContainer
              src={teamBg2}
              width={156}
              height={218}
              containerClassName="flex-none"
            />
            <ImageContainer
              src={teamBg1}
              alt="teamBg1"
              width={586}
              height={218}
            />
          </div>

          <div className="flex flex-row">
            <ImageContainer
              src={teamBg2}
              width={285}
              height={494}
              containerClassName="flex-none"
            />
            <div>
              <ImageContainer
                src={teamBg3}
                alt=""
                width={462}
                height={139}
                containerClassName="flex-none"
              />
              <ImageContainer
                src={teamBg4}
                alt=""
                width={462}
                height={338}
                containerClassName="flex-none"
              />
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="flex flex-row">
        <div className="flex flex-col">
          <div className="flex flex-row">
            <div className="flex flex-col">
              <div className="p-1 flex flex-1 flex-col justify-between">
                <p className="text-[50px] md:text-[93px] leading-[90%]">
                  {t("We are")}
                </p>
                <p className="text-[40px] md:text-[60px] leading-[90%]">
                  {t("convinced")}
                </p>
              </div>
              <div className="p-1 m-auto">
                <Image src={team2} alt="" width={270} height={250} />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="p-1 m-auto">
                <Image src={team1} alt="" width={270} height={87} />
              </div>
              <div className="p-1 flex flex-1 flex-col items-start justify-around">
                <p className="w-full text-[60px] md:text-[130px] leading-[90%] text-center">
                  {t("that")}
                </p>
                <p className="w-full text-[60px] md:text-[100px] leading-[90%] text-center">
                  {t("there")}
                </p>
                <p className="w-full text-[60px] md:text-[85px] leading-[90%] text-center">
                  {t("are no")}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-row">
            <div className="p-1 pr-7 flex flex-col justify-center flex-shrink">
              <p className="text-green-dohack text-[60px] md:text-[60px] leading-[90%]">
                {t("results")}
              </p>
              <p className="text-[40px] md:text-[60px] leading-[90%]">
                {t("without")}
              </p>
            </div>
            <div className="flex-1 p-1 m-auto z-0">
              <Image src={team3} alt="" width={310} height={126} />
            </div>
          </div>
          <div className="flex flex-row">
            <p className="text-green-dohack text-[60px] md:text-[105px] md:-mt-5 z-10 leading-[90%]">
              {t("passion")}
            </p>
            <Image src={teamBg5} alt="" width={200} height={50} />
          </div>
        </div>
        <div className="hidden m-auto md:flex md:flex-col md:flex-1 relative space-y-[18px]">
          <div className="flex flex-row">
            <Image src={teamBg2} alt="" width={156} height={210} />
            <Image src={teamBg1} alt="" width={586} height={210} />
          </div>
          <div className="flex flex-row space-x-[18px]">
            <Image src={teamBg2} alt="" width={285} height={500} />
            <div className="flex flex-col">
              <div className="mb-[16px]">
                <Image src={teamBg3} alt="" width={462} height={149} />
              </div>
              <Image src={teamBg4} alt="" width={462} height={348} />
            </div>
          </div>
        </div>
      </div> */}
    </Section>
  );
}
