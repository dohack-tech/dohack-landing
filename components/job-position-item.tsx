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
    <div className="border border-black p-5">
      <p className="font-[700] font-firaSansCondensed text-xl md:text-[32px]">
        {position.name}
      </p>
      <div className="flex flex-col md:flex-row flex-1 items-start md:items-center justify-between mt-[9px]">
        <p className="text-[#A0A0A0]">#{position.label}</p>
        <ArrowLink
          href={`/open-positions/${position.slug}`}
          className="text-[20px]"
        >
          {t("See details")}
        </ArrowLink>
      </div>
    </div>
  );
}
