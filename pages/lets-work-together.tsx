import React from "react";
import Section from "../components/section";
import Layout from "../components/layout";
import FormProviderContext from "../components/forms/form-provider-context";
import BudgetForm from "../components/forms/budget-form";
import { useTranslation } from "react-i18next";
import NavBarSimple from "../components/navbar-simple";
import { useRouter } from "next/router";

export default function LetsWorkTogether() {
  const { t } = useTranslation("letsWorkTogether");
  return (
    <Section className="py-5 min-h-[100vh] lg:py-0">
      <div className="w-full mb-4 flex flex-col lg:items-end lg:flex-row lg:mb-[45px]">
        <h2 className="font-highlight font-[600] text-2xl	md:text-5xl  lg:text-[80px] lg:w-[532px] lg:mr-[25px]">
          {t("Let's work together!")}
        </h2>
        <div className="mt-3 w-full text-lg lg:text-2xl lg:w-[432px] lg:mt-0">
          <p className="font-highlight text-highlight lg:w-[259px]">
            {t("Connect with our global team")}
          </p>
          <p className="mt-[5px]">
            {t("regarding an upcoming project or transformation need.")}
          </p>
        </div>
      </div>
      <FormProviderContext>
        <BudgetForm />
      </FormProviderContext>
    </Section>
  );
}

LetsWorkTogether.getLayout = function getLayout(page: React.ReactNode) {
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
