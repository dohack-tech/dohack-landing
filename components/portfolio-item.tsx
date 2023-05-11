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
    <div className="m-5 w-[80vw] sm:w-[25vw] md:w-[30vw] h-[720px] md:h-[520px]">
      <div
        className={`${imageClassName} overflow-hidden h-[300px] md:h-[350px] rounded-t-[45px]`}
      >
        {image}
      </div>
      <div
        className={`${textClassName} text-white px-7 py-4 h-[240px] md:h-[182px] box-content rounded-b-[45px]`}
      >
        <p className="font-highlight text-xl mb-1">{name}</p>
        <p className="text-sm mb-2 whitespace-pre-wrap">{description}</p>
        <ArrowPlaceholder>Case coming soon</ArrowPlaceholder>
      </div>
    </div>
  );
}
