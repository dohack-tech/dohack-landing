import ArrowLink from "./arrow-link";

export default function ProjectBox({
  title,
  body,
  action,
  href = "/sounds-like-you",
}: {
  title: string;
  body: string;
  action: string;
  href?: string;
}) {
  return (
    <div className="flex-1">
      <p className="font-highlight text-2xl mb-1 -space-x-[4%] leading-[28.6px]">
        {title}
      </p>
      <p className="mb-5 text-sm">{body}</p>
      <ArrowLink href={href}>{action}</ArrowLink>
    </div>
  );
}
