import ArrowLink from "./arrow-link";

export default function ProjectBox({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: string;
}) {
  return (
    <div className="flex-1">
      <p className="font-highlight text-2xl mb-1 -space-x-[4%] leading-[28.6px]">
        {title}
      </p>
      <p className="mb-5 text-sm">{body}</p>
      <ArrowLink href="/sounds-like-you">{action}</ArrowLink>
    </div>
  );
}
