import React from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/layout";
import Section from "../components/section";

export default function Projects() {
  const { t } = useTranslation("projects");
  return (
    <>
      <Section className="pt-28">
        <h1 className="font-highlight mb-10 capitalize">
          {t("Take a look at our work")}
        </h1>
      </Section>
    </>
  );
}

Projects.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
