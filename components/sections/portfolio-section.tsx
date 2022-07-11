import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Parallax } from "react-scroll-parallax";
import PortfolioItem from "../../components/portfolio-item";
import Section from "../../components/section";
import projectExample from "../../public/projectExample.png";
import Appear from "../appear";

export default function PortfolioSection() {
  const { t } = useTranslation("portfolioSection");

  return (
    <Section>
      <h2 className="font-highlight">
        <Parallax translateY={[-20, 30]}>
          <p className="text-7xl">{t("Take a look at")}</p>
        </Parallax>
        <Parallax translateY={[20, -30]}>
          <p className="text-highlight text-[9rem] leading-none">
            {t("our work")}
          </p>
        </Parallax>
      </h2>
      <p>{t("The best way to tell what we do")}</p>
      <p className="mb-24">
        {t("is through our ")}
        <span className="font-highlight text-highlight">{t("projects")}</span>
      </p>
      <div className="flex flex-col md:flex-row md:space-x-10">
        <div className="flex flex-col space-y-10">
          <Parallax opacity={[0.3, 2]} translateX={["-80px", "20px"]}>
            <PortfolioItem
              image={
                <Parallax translateY={["-100px", "100px"]} rotate={[-10, 10]}>
                  <Image alt="" src={projectExample} />
                </Parallax>
              }
              imageClassName="bg-blue-400"
              textClassName="bg-blue-700"
              name="Project Name"
              description="Long description about the project description about the project description about the project"
            />
          </Parallax>
          <Parallax opacity={[0.3, 2]} translateX={["-80px", "20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row">
                  <Parallax translateX={["-300px", "200px"]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                  <Parallax translateX={["-400px", "300px"]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-orange-400"
              textClassName="bg-orange-700"
              name="Project Name"
              description="Long description about the project description about the project description about the project"
            />
          </Parallax>
        </div>
        <div className="flex flex-col space-y-10 pt-10 md:pt-40">
          <Parallax opacity={[0.3, 2]} translateX={["80px", "-20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row overflow-hidden">
                  <Parallax translateY={["-200px", "200px"]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                  <Parallax className="-ml-32" translateY={["-300px", "300px"]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                  <Parallax className="-ml-32" translateY={["-400px", "400px"]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-emerald-400"
              textClassName="bg-emerald-700"
              name="Project Name"
              description="Long description about the project description about the project description about the project"
            />
          </Parallax>
          <Parallax opacity={[0.3, 2]} translateX={["80px", "-20px"]}>
            <PortfolioItem
              image={
                <div className="flex flex-row overflow-hidden">
                  <Parallax opacity={[-1, 5]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                  <Parallax className="-ml-32" opacity={[-1.5, 5]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                  <Parallax className="-ml-32" opacity={[-2, 5]}>
                    <Image alt="" src={projectExample} />
                  </Parallax>
                </div>
              }
              imageClassName="bg-indigo-400"
              textClassName="bg-indigo-700"
              name="Project Name"
              description="Long description about the project description about the project description about the project"
            />
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
