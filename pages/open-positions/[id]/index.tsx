import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import * as Scroll from "react-scroll";

import ApplyForm from "../../../components/forms/apply-form";
import FormProviderContext from "../../../components/forms/form-provider-context";
import Layout from "../../../components/layout";
import NavBarSimple from "../../../components/navbar-simple";
import Section from "../../../components/section";
import { JobPosition } from "../../../constants/types";
import greenHalo from "../../../public/green-halo.png";

export default function OpenPosition({ position }: { position: JobPosition }) {
  const { t } = useTranslation("openPosition");

  return (
    <>
      <Section
        className="z-0 relative"
        after={
          <div className="absolute bottom-0 right-0 top-0 -z-10 w-1/2 md:w-auto">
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
        <p className="sm:text-[4vh] md:text-2xl text-[#A0A0A0]">
          #{position.label}
        </p>
        <h1 className="text-[5vh] md:text-[80px] font-fira font-[600]">
          {position.name}
        </h1>
        {position.remote && (
          <p className="text-2xl mb-10">{t("100% Remoto 🌎")}</p>
        )}
        <Scroll.Link
          to="apply-form"
          spy={true}
          smooth={true}
          offset={-200}
          duration={500}
          className={`inline-block font-highlight text-sm uppercase px-9 py-4
          border border-black shadow-[3px_3px_0px_0px_#FFFFFF] cursor-pointer
          origin-top-left transition-transform hover:scale-110 bg-[#1E4F1E] text-white shadow-white`}
        >
          {t("Apply now 🚀")}
        </Scroll.Link>
        {position.content && (
          <ReactMarkdown className="md-content pt-28 pb-10">
            {position.content}
          </ReactMarkdown>
        )}
        <div className="md-content">
          {position.benefits?.length > 0 && (
            <>
              <h2>{t("Beneficios")}</h2>
              <ul>
                {position.benefits.map((benefit) => (
                  <li key={benefit.id}>{benefit.description}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Section>
      <Section className="py-5 min-h-[100vh] lg:py-0">
        <div className="w-full mb-4 flex flex-col lg:items-end lg:flex-row lg:max-w-[804px] lg:mb-[45px]">
          <h2 className="font-highlight font-[600] mr-[20px] text-2xl md:text-5xl lg:text-7xl lg:w-[479px]">
            {t("Sounds like you?")}
          </h2>
          <div className="mt-3 w-full text-lg lg:text-2xl lg:w-[432px] lg:mt-0">
            <p className="font-highlight mt-[5px] lg:w-[235px]">
              {t("There is no time to lose,")}
            </p>
            <p className="font-highlight text-green-dohack text-5xl">
              {t("apply now")}
            </p>
          </div>
        </div>
        <div id="apply-form">
          <FormProviderContext>
            <ApplyForm positionSlug={position.slug} />
          </FormProviderContext>
        </div>
      </Section>
    </>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.query;
  const res = await fetch(
    `https://dohack-landing-api.herokuapp.com/positions/${id}`
  );

  if (res.status === 404) {
    return {
      notFound: true,
    };
  }

  const data = await res.json();

  return {
    props: {
      position: data.position,
    },
  };
}

OpenPosition.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout navBar={<NavBarSimple href="/about-us" />}>{page}</Layout>;
};
