import { useTranslation } from "react-i18next";
import ArrowLink from "../../arrow-link";

export default function TechnologicalStackBox({
  title,
  text,
  href = "/lets-work-together",
}: {
  title: string;
  text?: string;
  href?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="border-2 border-white p-4">
      <p className="font-highlight text-lg">{title}</p>
      <div className="flex-wrap flex flex-col md:flex-row flex-1 items-start md:items-end justify-between">
        {!!text && <p className="my-3">{text}</p>}
        <ArrowLink href={href}>{t("CONTACT US")}</ArrowLink>
      </div>
    </div>
  );
}
