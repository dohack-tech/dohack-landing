export default function BenefitBox({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="w-72 lg:w-auto flex-1 border border-black p-6 aspect-square odd:-translate-x-2 even:translate-x-2 lg:odd:-translate-x-0 lg:even:translate-x-0 lg:even:translate-y-full">
      <h4 className="font-highlight text-2xl whitespace-pre mb-3">{title}</h4>
      <p>{body}</p>
    </div>
  );
}
