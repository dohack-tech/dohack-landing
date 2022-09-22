import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import ButtonLink from "../../../components/button-link";
import Layout from "../../../components/layout";
import Section from "../../../components/section";
import { JobPosition } from "../../../constants/types";

export default function OpenPosition({ position }: { position: JobPosition }) {
  const { t } = useTranslation("openPosition");
  return (
    <Section>
      <p className="text-2xl text-[#A0A0A0]">#{position.label}</p>
      <h1 className="text-[80px] font-highlight">{position.name}</h1>
      {position.remote && t("100% Remote 🌎")}
      <ButtonLink href="#">{t("Apply now 🚀")}</ButtonLink>
      {position.content && (
        <ReactMarkdown className="md-content py-28">
          {position.content}
        </ReactMarkdown>
      )}
    </Section>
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
  return <Layout simpleNavigation>{page}</Layout>;
};
