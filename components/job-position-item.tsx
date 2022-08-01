import ArrowPlaceholder from "./arrow-placeholder";

export default function JobPositionItem({
  title,
  area,
}: {
  title: string;
  area: string;
}) {
  return (
    <div className="border border-white p-5">
      <p className="font-highlight text-xl">{title}</p>
      <div className="flex flex-row flex-1 items-end justify-between">
        <p className="text-[#A0A0A0]">#{area}</p>
        <ArrowPlaceholder className="text-highlight">
          More Details Soon
        </ArrowPlaceholder>
      </div>
    </div>
  );
}
