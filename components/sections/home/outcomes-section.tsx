import { useTranslation } from "react-i18next";
import Section from "../../section";

const ITEMS = [
  {
    id: "1",
    title: "Delivering your projects on time, every time",
    body: "Supported by effective roadmaps and an expert team.",
  },
  {
    id: "2",
    title: "Backing your digital products with experience",
    body: "Different studios with expertise in specific industries.",
  },
  {
    id: "3",
    title: "Starting now, streamlined onboarding",
    body: "Team is ready to go just few days after discovery.",
  },
  {
    id: "4",
    title: "Optimizing your budget",
    body: "Smart resources usage to soft land on your project as soon as possible",
  },
];

export default function OutcomesSection() {
  const { t } = useTranslation("OutcomesSection");
  return (
    <Section className="pt-10 pb-52">
      <p className="text-highlight font-highlight">
        {t("Focusing on clear outcomes for our clients pains")}
      </p>
      <p className="mb-24">
        {t(
          "Your full-service digital partner, expertise, knowledge and experience at your service."
        )}
      </p>
      <div className="flex flex-col md:flex-row space-y-14 md:space-y-0 md:space-x-14">
        {ITEMS.map((item) => (
          <div
            className="relative flex flex-col flex-1 border-dashed border max-w-sm md:max-w-none border-black p-5 after:content-none md:after:content-[''] md:last:after:content-none after:h-[71px] after:w-[130px] after:bg-contain after:bg-no-repeat after:bg-[url('/highlight-arrow.png')] after:absolute after:-bottom-[80px] after:-right-[110px]"
            key={item.id}
          >
            <p className="font-highlight mb-5">{item.title}</p>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
