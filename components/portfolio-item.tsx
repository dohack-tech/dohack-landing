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
    <div>
      <div className={`${imageClassName} overflow-hidden`}>{image}</div>
      <div className={`${textClassName} p-7`}>
        <p className="font-highlight text-xl">{name}</p>
        <p>{description}</p>
      </div>
    </div>
  );
}
