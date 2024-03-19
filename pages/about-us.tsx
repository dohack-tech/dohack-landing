import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Appear from "../components/appear";
import Layout from "../components/layout";
import Section from "../components/section";
import team1 from "../public/team-1.png";
import team2 from "../public/team-2.png";
import team3 from "../public/team-3.png";
import teamBg1 from "../public/team-bg-1.png";
import teamBg2 from "../public/team-bg-2.png";
import teamBg3 from "../public/team-bg-3.png";
import teamBg4 from "../public/team-bg-4.png";

import lucas from "../public/lucas.png";
import bautista from "../public/bautista.png";
import martin from "../public/martin.png";
import victor from "../public/victor.png";

import avatarLucas from "../public/avatarLucas.png";
import avatarBautista from "../public/avatarBautista.png";
import avatarVictor from "../public/avatarVictor.png";
import avatarMartin from "../public/avatarMartin.png";
import avatarOriana from "../public/avatarOriana.png";

import teamSticker from "../public/team-sticker.png";
import greenHalo from "../public/green-halo.png";
import team from "../public/team.png";
import VideoWindow from "../components/video-window";
import ArrowLink from "../components/arrow-link";
import { Parallax } from "react-scroll-parallax";
import CommentBox from "../components/comment-box";
import Slider from "../components/slider";
import BenefitBox from "../components/benefit-box";
import JobPositionItem from "../components/job-position-item";
import WindowContainer from "../components/window-container";
import { JobPosition } from "../constants/types";

const crewComments = [
  {
    photo: avatarLucas,
    name: "Lucas Chiariza",
    role: "Product Leader",
    message:
      "When you work at do hack you are mainly motivated by the challenges your are trying to achieve, but more important by people you have around who motivated you to jump to your next level.",
  },
  {
    photo: avatarBautista,
    name: "Bautista Blacker",
    role: "Technical Leader",
    message:
      "In DoHack you will find the perfect combination between friendship and professionalism. Every project its taken seriously, every step on the way is tried to be done perfectly, but above all, not forgetting to enjoy the ride.",
  },
  {
    photo: avatarVictor,
    name: "Victor Cedeño",
    role: "Technical Leader",
    message:
      "When you work at DoHack, you will find the perfect group to improve your skills, an open group with an incredible human quality and the technical potential to take us to the next level.",
  },
  {
    photo: avatarMartin,
    name: "Martin Craviotto",
    role: "Technical Leader",
    message:
      "As a DoHacker I see in first person how a great culture is built. Being able to work with such talented people from around the world, sharing different cultures, is being reflected in our ability to build great products for the best companies in the industry.",
  },
  {
    photo: avatarOriana,
    name: "Oriana Gumiel",
    role: "Product",
    message:
      "I found the perfect combination: culture, excellent professionals, personal growth and high quality products. We are using the latest techs and we are always learning.",
  },
];
export default function AboutUs({
  openPositions,
}: {
  openPositions: JobPosition[];
}) {
  const { t } = useTranslation("aboutUs");
  return (
    <>
      <Section className="pt-[136px] md:pt-[272px]">
        <h1 className="font-firaSansCondensed font-[700] leading-[100%] mb-10">
          <Appear from="left">
            <p className="text-4xl md:text-[100px] md:mb-8">
              {t("Behind Our Great Work")}
            </p>
          </Appear>
          <Appear from="bottom">
            <p className="text-green-dohack text-5xl md:text-[148px]">
              {t("GREAT TEAM ")}
            </p>
          </Appear>
        </h1>
        <p className="md:text-[23px] font-inter leading-[120%]">
          {t("We believe that full potential can only be")}
        </p>
        <p className="mb-12 md:mb-[134px]  md:text-[23px] font-inter leading-[120%]">
          {t("achieved when we all work ")}
          <span className="font-[700] font-firaSansCondensed text-green-dohack uppercase">
            {t("together")}
          </span>
        </p>
        <VideoWindow
          className="w-full"
          preview={team}
          priority
          videoSrc="team.mp4"
        >
          <div className="flex flex-col items-start justify-center p-9 pr-16">
            <h3 className="font-firaSansCondensed font-[700] text-xl md:text-[40px] leading-[110%] mb-2">
              {t("Our Culture")}
            </h3>
            <p className="w-full md:w-80 mb-4 md:text-[20px] font-inter leading-[24px]">
              {t(
                "There are no good results without a good environment. We encourage ownership of tasks, proactivity in solutions, passion for what we do, and having fun while doing it."
              )}
            </p>
            {openPositions.length > 0 && (
              <ArrowLink
                scrollTo="open-positions"
                className="text-[20px] leading-[120%]"
              >
                {t("Take a look at\nour open positions")}
              </ArrowLink>
            )}
          </div>
        </VideoWindow>
      </Section>
      <Section
        className="py-20 md:py-28 relative z-0"
        after={
          <div className="absolute bottom-0 right-0 -top-1/4 -z-10 w-1/2 md:w-auto">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >
              <Image
                src={greenHalo}
                alt=""
                height={1500}
                width={530}
                objectFit="contain"
              />
            </motion.div>
          </div>
        }
      >
        <div className="relative flex flex-col md:flex-row items-center md:items-end space-y-20 md:space-y-0 md:space-x-[50px]">
          <div>
            <Parallax
              rotate={[-20, -15]}
              translateX={[-15, -10]}
              translateY={[50, 100]}
            >
              <Image
                alt={t("We're hiring")}
                src="/hiring.svg"
                width={522}
                height={91}
              />
            </Parallax>
            <Parallax
              rotate={[30, 25]}
              translateX={[15, 10]}
              translateY={[0, 45]}
            >
              <Image
                className="absolute"
                alt={t("We're hiring")}
                src="/hiring.svg"
                width={522}
                height={91}
              />
            </Parallax>
            <Parallax rotate={[-5, 5]} translateX={[0, 1]} translateY={[-5, 5]}>
              <Image
                alt={t("We're hiring")}
                src="/hiring.svg"
                width={522}
                height={91}
              />
            </Parallax>
          </div>
          {openPositions.length > 0 && (
            <ArrowLink
              scrollTo="open-positions"
              className="text-[30px] md:text-[40px] leading-[120%] after:text-[30px] md:after:text-[40px]"
            >
              {t("Take a look at\nour open positions")}
            </ArrowLink>
          )}
        </div>
      </Section>
      <Section className="font-[700] font-firaSansCondensed relative z-10">
        <div className="flex flex-row">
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
                  <p className="w-full text-[60px] md:text-[140px] leading-[90%] text-center">
                    {t("that")}
                  </p>
                  <p className="w-full text-[60px] md:text-[110px] leading-[90%] text-center">
                    {t("there")}
                  </p>
                  <p className="w-full text-[60px] md:text-[95px] leading-[90%] text-center">
                    {t("are no")}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-row">
              <div className="p-1 flex flex-1 flex-col justify-center">
                <p className="text-green-dohack text-[60px] md:text-[60px] leading-[90%]">
                  {t("results")}
                </p>
                <p className="text-[40px] md:text-[60px] leading-[90%]">
                  {t("without")}
                </p>
              </div>
              <div className="flex-1 p-1 pr-3 m-auto z-0">
                <Image src={team3} alt="" width={265} height={126} />
              </div>
            </div>
            <p className="text-green-dohack text-[60px] md:text-[105px] md:-mt-5 z-10 leading-[90%]">
              {t("passion")}
            </p>
          </div>
          <div className="hidden m-auto md:flex md:flex-col md:flex-1 relative space-y-[18px]">
            <Image src={teamBg1} alt="" width={766} height={197} />
            <div className="flex flex-row space-x-[18px]">
              <Image src={teamBg2} alt="" width={285} height={494} />
              <div className="flex flex-col">
                <div className="mb-[16px]">
                  <Image src={teamBg3} alt="" width={462} height={139} />
                </div>
                <Image src={teamBg4} alt="" width={462} height={338} />
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section
        className="py-20 md:py-28 md:pt-[240px]"
        after={
          <Slider containerClassName="min-w-fit">
            {crewComments.map(({ photo, name, role, message }) => (
              <CommentBox
                key={name}
                photo={photo}
                name={name}
                subtitle={role}
                message={message}
              />
            ))}
          </Slider>
        }
      >
        <div className="w-full flex flex-col gap-x-[30px] md:flex-row md:items-end">
          <div className="mb-5 md:mb-0 flex flex-col w-[257px] sm:w-[357px] md:w-[527px]">
            <h2 className="mb-[15px] md:leading-[90%] font-firaSansCondensed font-[700] whitespace-pre-line text-5xl md:text-[60px] md:text-right">
              {t("What's the\ncrew saying\nabout working at")}
            </h2>

            <Image
              src="/dohackLogoBlack.svg"
              alt="dohack"
              objectFit="contain"
              width={413}
              height={83}
            />
          </div>
          <Image
            src="/apolloStatuePoseRounded.png"
            alt="dohack"
            objectFit="contain"
            width={650}
            height={350}
          />
        </div>
      </Section>
      <Section
        className="pt-20 md:pt-28"
        after={
          <Slider className="pb-10 md:pb-12">
            <div>
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div>
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div>
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div>
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div>
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div className="hidden md:block">
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div className="hidden md:block">
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div className="hidden md:block">
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
            <div className="hidden md:block">
              <Image
                alt={t("")}
                src="/hiring-red.svg"
                width={250}
                height={44}
              />
            </div>
          </Slider>
        }
      >
        <h2 className="font-[700] font-firaSansCondensed text-5xl md:text-[148px] pb-10">
          {t("Why join us?")}
        </h2>
        <p className="hidden md:block md:text-[23px]">
          {t("We love to keep our team happy, thats why, besides an ")}
        </p>
        <p className="hidden md:block mb-12 font-inter md:text-[23px] leading-[120%]">
          {t("amazing environment, ")}
          <span className="font-[700] text-green-dohack">
            {t("we also offer:")}
          </span>
        </p>
        <p className="md:hidden mb-12 font-inter md:text-[23px] leading-[120%]">
          {t(
            "We love to keep our team happy, thats why, besides an amazing environment, "
          )}
          <span className="font-[700] text-green-dohack">
            {t("we also offer:")}
          </span>
        </p>
        <div className="flex flex-col m-auto lg:flex-row space-y-5 md:space-y-0 mb-80">
          <BenefitBox
            title={t("Extra\nweek off 🏖️​")}
            body={t(
              "Resting is as important as achieving successful outcomes, that’s why we offer an extra week for holidays."
            )}
          />
          <BenefitBox
            title={t("Monthly\nworkshops ✍️​​")}
            body={t(
              "Share what you know! We encourage monthly talks given by team members to show us what they are passionate about."
            )}
          />
          {/* <BenefitBox
            title={t("English\nLessons  🇬🇧​")}
            body={t(
              "Weekly English classes to keep a good communication with clients around the world."
            )}
          /> */}
          <BenefitBox
            title={t("Office\nDay 💻​")}
            body={t(
              "Although we fully support remote work, there is nothing like sharing a cup of coffee or maybe a beer between meetings."
            )}
          />
          <BenefitBox
            title={t("Learning\ncourses 📚​​")}
            body={t(
              "We love learning new stuff, that’s why we offer many courses to keep the team up to date with the latests technologies."
            )}
          />
        </div>
      </Section>
      {openPositions?.length > 0 && (
        <Section id="open-positions" className="pb-20 md:pb-28">
          <h2 className="font-[700] font-firaSansCondensed uppercase whitespace-pre-line text-3xl md:text-[70px] leading-[120%] after:font-numans after:text-green-dohack after:text-4xl md:after:text-7xl after:content-['_↘'] after:align-middle after:font-[400] pb-10 md:pb-28">
            {t("Take a look at\nour open positions")}
          </h2>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {openPositions.map((position) => (
              <JobPositionItem key={position.id} position={position} />
            ))}
          </div>
        </Section>
      )}
      <Section className="pb-28">
        <div className="font-firaSansCondensed pb-16 flex flex-col md:flex-row md:space-x-10 items-start">
          <div className="flex flex-col mb-5 md:mb-[0px]">
            <p className="font-[600] text-[25px] md:text-[40px] leading-[90%] mb-[5px] md:mb-[15px]">
              {t("There is no time to lose,")}
            </p>
            <p className="font-[700] text-[35px] md:text-[80px] leading-[90%]">
              {t("we are waiting")}
            </p>
          </div>
          <div className="flex flex-col">
            <p className="font-[700] text-[50px] leading-tight md:text-[70px] md:-mb-4">
              {t("for you")}
            </p>
            <Image alt="" src="/arrow-right.svg" height={25} width={310} />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <WindowContainer>
            <Image alt="Lucas Chiarizia" src={lucas} width={210} height={365} />
          </WindowContainer>
          <WindowContainer>
            <Image
              alt="Bautista Blacker"
              src={bautista}
              width={210}
              height={365}
            />
          </WindowContainer>
          <WindowContainer>
            <Image
              alt="Martin Craviotto"
              src={martin}
              width={210}
              height={365}
            />
          </WindowContainer>
          <WindowContainer>
            <Image alt="Victor Cedeño" src={victor} width={210} height={365} />
          </WindowContainer>
        </div>
      </Section>
    </>
  );
}

AboutUs.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};

export async function getServerSideProps() {
  try {
    const res = await fetch(
      "https://dohack-landing-api.herokuapp.com/positions"
    );
    const data = await res.json();

    return {
      props: {
        openPositions: data.positions || [],
      },
    };
  } catch (e) {
    return {
      props: {
        openPositions: [],
      },
    };
  }
}
