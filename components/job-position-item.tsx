import { useTranslation } from "react-i18next";
import ArrowLink from "./arrow-link";

export default function JobPositionItem({
  title,
  area,
  text,
}: {
  title: string;
  text?: string;
  area?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="border-2 border-white p-5">
      <p className="font-highlight text-xl">{title}</p>
      <div className="flex-wrap flex flex-col md:flex-row flex-1 items-start md:items-end justify-between">
        {!!text && <p className="my-3">{text}</p>}
        {!!area && <p className="my-3 text-[#A0A0A0]">#{area}</p>}
        <ArrowLink href="/sounds-like-you">{t("Sounds like me!")}</ArrowLink>
      </div>
    </div>
  );
}
