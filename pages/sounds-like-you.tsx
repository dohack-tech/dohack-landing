import React from "react";
import Section from "../components/section";
import Layout from "../components/layout";
import FormProviderContext from "../components/forms/form-provider-context";
import ContactForm from "../components/forms/contact-form";
import { useTranslation } from "react-i18next";
import NavBarSimple from "../components/navbar-simple";
import { useRouter } from "next/router";

export default function SoundsLikeYou() {
  const { t } = useTranslation("soundsLikeYou");
  return (
    <Section className="py-5 min-h-[100vh] lg:py-0">
      <div className="w-full mb-4 flex flex-col lg:items-end lg:flex-row lg:max-w-[804px] lg:mb-[45px]">
        <h2 className="font-highlight font-[600] mr-[20px] text-2xl md:text-5xl lg:text-7xl lg:w-[479px]">
          {t("Sounds like you?")}
        </h2>
        <div className="mt-3 w-full text-lg lg:text-2xl lg:w-[432px] lg:mt-0">
          <p className="font-highlight text-highlight lg:w-[235px]">
            {t("Write us")}
          </p>
          <p className="font-highlight mt-[5px] lg:w-[235px]">
            {t("to tell you a little more")}
          </p>
        </div>
      </div>
      <FormProviderContext>
        <ContactForm />
      </FormProviderContext>
    </Section>
  );
}

SoundsLikeYou.getLayout = function getLayout(page: React.ReactNode) {
  const router = useRouter();
  const backURL = router.query["backURL"];
  if (backURL) {
    return (
      <Layout navBar={<NavBarSimple href={`${backURL}`} />}>{page}</Layout>
    );
  } else {
    return <Layout navBar={<NavBarSimple />}>{page}</Layout>;
  }
};
