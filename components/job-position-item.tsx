import { useTranslation } from "react-i18next";
import { JobPosition } from "../constants/types";
import ArrowLink from "./arrow-link";

export default function JobPositionItem({
  position,
}: {
  position: JobPosition;
}) {
  const { t } = useTranslation();
  return (
    <div className="border border-white p-5">
      <p className="font-highlight text-xl">{position.name}</p>
      <div className="flex flex-col md:flex-row flex-1 items-start md:items-end justify-between">
        <p className="text-[#A0A0A0]">#{position.label}</p>
        <ArrowLink href={`/open-positions/${position.slug}`}>
          {t("See details")}
        </ArrowLink>
      </div>
    </div>
  );
}
