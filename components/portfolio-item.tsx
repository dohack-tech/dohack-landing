import ArrowPlaceholder from "./arrow-placeholder";

export default function PortfolioItem({
  name,
  description,
  imageClassName,
  textClassName,
  image,
}: {
  name: string;
  description: string;
  imageClassName: string;
  textClassName: string;
  image: React.ReactNode;
}) {
  return (
    <div className="max-w-[571px]">
      <div
        className={`${imageClassName} overflow-hidden h-[400px] md:h-[526px]`}
      >
        {image}
      </div>
      <div className={`${textClassName} p-7`}>
        <p className="font-highlight text-xl mb-1">{name}</p>
        <p className="text-sm mb-4">{description}</p>
        <ArrowPlaceholder>Case coming soon</ArrowPlaceholder>
      </div>
    </div>
  );
}
