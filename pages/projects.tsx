import React from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/layout";
import Section from "../components/section";
import ProjectContainer from "../components/project-container";

export default function Projects() {
  const { t } = useTranslation("projects");
  return (
    <>
      <Section
        className="pt-32 md:pt-52 bg-gray_01"
        containerClassName="items-center overflow-hidden"
      >
        <h1 className="font-firaSansCondensed font-extrabold text-6xl md:text-7xl lg:text-8xl text-center mb-10 capitalize max-w-2xl">
          {t("Take a look at our work")}
        </h1>
        <p className="text-lg text-center mb-10 max-w-lg">
          {t("The best way to tell what we do is through our projects.")}
        </p>
      </Section>
      <Section
        className="bg-gray_01 max-w-screen-xl m-auto"
        containerClassName="items-center overflow-hidden"
      >
        <div className="flex flex-row">
          <div className="flex flex-col">
            <ProjectContainer
              boxClassName="bg-[#2B4005]"
              name="Ccoins"
              description={t(
                "The most mobile App fast and safe for trade crypto assets."
              )}
            />
            <div className="flex flex-row">
              <ProjectContainer
                name="Increase Level"
                boxClassName="bg-[#FB8014]"
                description={t(
                  "Your business will stand out thanks to technology and the use of social networks"
                )}
              />
              <ProjectContainer
                name="Tiendapp"
                boxClassName="bg-black"
                description={t(
                  "Your business will stand out thanks to technology and the use of social networks"
                )}
              />
            </div>
          </div>
          <div className="flex flex-col">
            <ProjectContainer
              name="PZO"
              boxClassName="bg-[#6878EE]"
              description={t(
                "An App to collect your salary advance the moment you need it from your mobile."
              )}
            />
            <ProjectContainer
              name="Skydropx"
              boxClassName="bg-[#E31B0C]"
              description={t(
                "Redesigning e-commerce distribution Systems Made by us."
              )}
            />
          </div>
        </div>
        <div className="flex flex-row">
          <ProjectContainer
            name="Maxikash"
            boxClassName="bg-[#D6DE26]"
            description={t(
              "An App to collect your salary advance the moment you need it from your mobile."
            )}
          />
          <ProjectContainer
            name="Yuhu"
            boxClassName="bg-[#0B773B]"
            description={t(
              "Your business will stand out thanks to technology and the use of social networks"
            )}
          />
        </div>
        <div className="flex flex-row">
          <ProjectContainer
            name="Increase Card"
            boxClassName="bg-[#0070BA]"
            description={t(
              "All-in-one platform for your payments. Improvement of payments and management of each merchant."
            )}
          />
          <ProjectContainer
            name="Let's work together!"
            description={t(
              "Connect with our global team,regarding an upcoming project or transformation need."
            )}
          />
        </div>
      </Section>
    </>
  );
}

Projects.getLayout = function getLayout(page: React.ReactNode) {
  return <Layout>{page}</Layout>;
};
